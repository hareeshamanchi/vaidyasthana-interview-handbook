# System Architecture & Workflows

## High-Level Architecture
```text
Patients / Doctors / Staff / Hospital Admins / Superadmin
                         │
                         ▼
        React 19 SPA (vaidyasthana-frontend)
     AuthContext • Router 7 • Axios • Socket.IO • SW
                         │  HTTPS (REST) + WSS (Socket.IO)
                         ▼
     Express 5 API (vaidyasthana-node-backend)
   CORS • Parsers • protect (JWT + Live DB) • RBAC • Error Handler
                         │
     ┌───────────────────┼────────────────────┬───────────────────┐
     ▼                   ▼                    ▼                   ▼
MongoDB Atlas      Azure Blob Storage   Azure AI + Ollama   Notifications
(18 Models)        (Private + SAS)      (OCR + GPT-4)       (Gmail/Resend/Push)
```

## Roles & Multi-Tenant Permissions Matrix
| Role | Label | Tenant Scope | Dashboard | Can Do | Cannot Do |
|---|---|---|---|---|---|
| `superadmin` | Platform Owner / Superadmin | Platform-wide (hospitalId = null) | `/admin` | Onboard hospitals, change hospital status & subscriptions, view platform metrics & audit logs, verify doctors, manage global users | Must not be bound to a hospitalId or accept hospital staff invitations |
| `hospital_admin` | Hospital Admin | Single tenant (required hospitalId) | `/hospital-admin` | Manage own hospital staff, send staff invitations, register patients, update own hospital settings, view hospital metrics & notification logs | Access other hospitals, change hospital status/subscription, create superadmin or hospital_admin accounts |
| `admin` | Legacy Admin | Backward-compatible alias | `/admin` | Mapped to hospital_admin capability set in permissions.js; accepted by legacy requireSuperAdmin middleware | Blocked by strict requirePlatformOwner middleware (superadmin only) |
| `doctor` | Doctor | Hospital-affiliated or Independent (hospitalId nullable) | `/doctor-dashboard` | Manage availability & leave, view appointments, view authorized patient vaults (appointment link required), create signed prescriptions, create follow-ups | Manage hospital staff, modify billing, view unrelated patients’ medical vaults |
| `nurse` | Nurse | Single tenant (hospitalId) | `Role-restricted / portal` | View hospital settings, patients, patient records, clinical observations, appointments, schedules, prescriptions, follow-ups | Create prescriptions, manage staff, manage billing |
| `receptionist` | Receptionist | Single tenant (hospitalId) | `Role-restricted / portal` | Register patients, schedule/view/check-in appointments, view doctor schedules & billing | Record clinical observations, create/dispense prescriptions, manage lab results |
| `lab_technician` | Lab Technician | Single tenant (hospitalId) | `Role-restricted / portal` | View lab orders, enter lab results, upload diagnostic reports, view patient basic info | Create/dispense prescriptions, manage appointments or billing |
| `pharmacist` | Pharmacist | Single tenant (hospitalId) | `Role-restricted / portal` | View & dispense prescriptions, view patient basic info | Create prescriptions, enter lab results, manage billing |
| `billing_staff` | Billing Staff | Single tenant (hospitalId) | `Role-restricted / portal` | Manage & view billing records, view patients and appointments | Edit clinical observations, create prescriptions, manage staff |
| `patient` | Patient | Self & own FamilyMembers | `/dashboard` | Book/manage own appointments, upload/view own reports & AI explanations, view prescriptions, create medication reminders, manage family & insurance | Access other patients’ records, hospital admin routes, or doctor-only endpoints |

## Core End-to-End Workflows

### Authentication & JWT Verification — *Implemented*
1. User submits email + password via AuthModal.js → POST /api/auth/login.
2. authController.loginUser checks DB readiness (503 if offline), normalizes email, checks in-memory rate limiter (10 fails / 15 min).
3. Looks up User in MongoDB, checks status !== "suspended", verifies password with bcrypt.compare().
4. If twoFactorEnabled is true, returns a 5-min temporary JWT (type: "2fa_pending") and asks for TOTP/recovery code.
5. Otherwise generates signed JWT embedding { id, role, name, email, tokenVersion, hospitalId } and writes an AuditLog entry.
6. Frontend AuthContext saves token and user to localStorage; Axios interceptor attaches Authorization: Bearer <token>.
7. On every protected request, protect middleware verifies JWT signature, fetches live User status + tokenVersion from DB, and blocks suspended/revoked users.

### Hospital Onboarding & Admin Invitation — *Implemented*
1. Platform Owner (superadmin) logs into /admin (strictly enforced by requirePlatformOwner).
2. Submits hospital name, unique hospitalCode, contact email, subscription plan, and initial admin email/name via POST /api/hospitals.
3. hospitalController.createHospital creates the Hospital tenant and generates a cryptographically random invitation token, storing only its SHA-256 tokenHash in HospitalInvitation.
4. Frontend shows the single-use URL (/accept-invitation?token=...) so the owner can copy it securely even if email isn’t configured.
5. Invited admin opens the link → GET /api/auth/invitation/:token validates status, expiry, and hospital active state.
6. Admin sets their own password → POST /api/auth/accept-invitation hashes password, creates User with role "hospital_admin" and hospitalId = hospital._id, marks invitation "accepted", and logs audit event.

### Appointment Booking & Dynamic Slots — *Implemented*
1. Patient opens /appointment → fetches doctors via GET /api/appointments/doctors (dynamically enriched with Hospital.name or "Independent Practice").
2. Selects doctor & date → GET /api/appointments/slots computes available slots using doctorAvailabilityService (workingDays, workingHours, breaks, DoctorLeave, existing booked slots).
3. Submits booking → POST /api/appointments validates date, time slot, past-time rules, conflicts, and hospitalId scoping.
4. MongoDB unique partial index on { doctorId, appointmentDate, timeSlot } (excluding cancelled) prevents race-condition double booking.
5. Creates notification, emits Socket.IO appointment:update to user:{doctorId} and user:{patientId}, and dispatches optional email confirmation.

### Medical Report Upload, Azure Storage & AI Pipeline — *Implemented (requires Azure credentials in env)*
1. Authenticated patient or authorized doctor uploads file(s) via Home quick upload, PatientDashboard, or DoctorDashboard → POST /api/reports.
2. Multer buffers file in memory (25 MB limit); uploadController validates MIME type (PDF, JPEG, PNG, DOC, DOCX) and verifies doctor-patient authorization if uploading for a patient.
3. File is uploaded to private Azure Blob Storage container ("medical-reports") — no public anonymous access.
4. Report doc is saved with analysisStatus/processingStage; frontend UploadProgressCard polls GET /api/reports/:id/status.
5. Azure AI Document Intelligence ("prebuilt-layout") extracts OCR text, paragraphs, tables, and key-value pairs.
6. Cleaned text goes to Azure OpenAI (deployment default gpt-4) with strict JSON clinical prompt and educational disclaimer.
7. To view the original file, GET /api/reports/:id/view verifies authorization and issues a short-lived SAS URL.

### Digital Prescriptions (Rx) & Reminder Sync — *Implemented*
1. Doctor creates a structured prescription via DoctorPrescriptionModal → POST /api/prescriptions with patient, diagnosis, vitals, and medications array.
2. Backend binds doctorId, hospitalId, hospital snapshot info, and requires explicit clinician sign-off (no AI auto-prescribing).
3. Patient or pharmacist views it via GET /api/prescriptions; downloads branded A4 PDF generated server-side by PDFKit via GET /api/prescriptions/:id/pdf.
4. Patient clicks to sync reminders → POST /api/prescriptions/:id/create-reminders converts prescription medicines into Medication & DoseEvent entries without duplicating the reminder system.

### Notifications, Reminders & Background Workers — *Partially configured (Email/Push implemented; SMS/WhatsApp optional & uncommitted Feature 4 edits in tree)*
1. server.js launches 4 setInterval workers: appointmentExpiry (60s), medicationReminder (30s), missedAppointment (60s), followUpReminder (60s).
2. notificationService creates Notification records with dedupKey to prevent duplicates and tracks per-channel statuses (pending, sent, delivered, failed, retrying).
3. Respects User.notificationPreferences and Hospital.notificationSettings; retries failed channels up to 3 attempts.
4. Email uses 3-tier priority: Gmail OAuth 2.0 HTTPS API → Resend HTTPS API → Nodemailer SMTP.
5. Push uses web-push (VAPID) → public/sw.js; SMS (Twilio/generic fetch) & WhatsApp (Meta Graph API fetch) stay skipped unless credentials exist and patient consents.
