# Project Overview — Vaidyasthana

## What is Vaidyasthana?
Vaidyasthana is a **multi-hospital healthcare SaaS platform** built with **React 19**, **Node.js / Express 5**, **MongoDB Atlas / Mongoose 9**, and optional **Azure Cloud & AI services** (Blob Storage, Document Intelligence, OpenAI).

## Problems It Addresses
- Scattered paper medical reports and disconnected prescriptions.
- Small/mid-sized hospitals lacking centralized multi-tenant staff & appointment systems.
- Manual slot scheduling ignoring doctor breaks, leaves, and timezones.
- Patients struggling to understand complex lab report terminology.
- Missed medication doses and disconnected follow-up care plans.
- Cross-tenant data access risks when multiple hospitals share software.

## Elevator Pitches
### 30-Second Pitch
> "Vaidyasthana is a full-stack multi-hospital healthcare SaaS platform connecting patients, doctors, and hospital teams. Built with React, Node/Express, MongoDB Atlas, and Azure AI, it lets a Platform Owner onboard isolated hospital tenants, hospital admins manage staff, patients book real-time slots and upload lab reports for plain-language AI explanations, and doctors issue signed PDF prescriptions that sync directly into medication reminders."

### 1-Minute Pitch
> "In everyday clinics, patient reports are scattered across paper folders and emails, while smaller hospitals struggle with staff coordination and appointment scheduling. Vaidyasthana solves both sides on one cloud architecture. It uses a Pool multi-tenant model where every hospital is isolated by `hospitalId` and governed by a 10-role-key RBAC permission matrix. On the clinical side, patients book dynamic slots computed from doctor working hours, breaks, and leave requests; join time-gated Jitsi WebRTC video calls; upload reports to private Azure Blob Storage for Document Intelligence OCR and GPT-4 educational summaries; and receive signed PDF prescriptions that sync to browser Web Push and spoken medication reminders. It's deployed as a prototype on Render with clear separation of concerns and automated backend/frontend tests."

### 3-Minute Pitch (Structure)
1. **Problem (20s):** Fragmented records, manual scheduling, zero multi-hospital isolation in student HMS apps.
2. **Architecture (40s):** React 19 SPA → Express 5 API → JWT + live DB `tokenVersion` + RBAC matrix → MongoDB Atlas (18 models) + Azure Blob/AI + Socket.IO/Web Push.
3. **Multi-Tenancy & Security (40s):** Superadmin onboards hospitals with SHA-256 single-use admin invites; `hospitalId` strictly derived from server-verified user; audit log redacts secrets.
4. **Core Patient/Doctor Flows (50s):** Dynamic slot booking, partial unique index preventing double-booking, Azure OCR/GPT-4 educational summary with medical disclaimers, PDFKit signed prescriptions → medication reminders.
5. **Honest Status & Next Steps (30s):** Note prototype deployment on Render, optional SMS/WhatsApp providers, and concrete hardening roadmap (strict CORS, Redis rate limiting, removing fallback secrets, self-hosted video).

## Honest Implementation Status Matrix
| Module | Status | Evidence |
|---|---|---|
| Auth (Register, Login, Reset Password, Logout All, `tokenVersion`) | **Implemented** | `src/controllers/authController.js`, `authMiddleware.js` |
| Custom RFC 6238 2FA (TOTP + recovery codes) | **Implemented** | `src/services/twoFactorService.js` |
| Multi-Hospital SaaS Onboarding, Invitations, Soft Deactivate/Reactivate | **Implemented** | `hospitalController.js`, `HospitalInvitation.js` |
| 10-Role-Key Central RBAC Matrix | **Implemented** | `src/config/permissions.js` |
| Dynamic Appointments, Doctor Working Hours & Leave | **Implemented** | `doctorAvailabilityService.js`, `Appointment.js`, `DoctorLeave.js` |
| Video Consultation (time-gated Jitsi Meet) | **Implemented (prototype public `meet.jit.si`)** | `VideoConsultation.js`, `consultationWindow.js` |
| Digital Prescriptions (signed Rx + PDFKit + reminder sync) | **Implemented** | `prescriptionController.js`, `prescriptionPdfGenerator.js` |
| Medication Reminders, Web Push & Spoken Browser Alarms | **Implemented (fallback VAPID keys need rotation/env move)** | `medicationReminderService.js`, `public/sw.js`, `medicationAudio.js` |
| Follow-Up Care Plans | **Implemented** | `followUpController.js`, `followUpReminderService.js` |
| Longitudinal Health Timeline | **Implemented** | `timelineController.js`, `HealthTimeline.js` |
| Azure Blob Storage + Document Intelligence + Azure OpenAI | **Implemented (requires Azure env keys)** | `azureStorage.js`, `documentIntelligenceService.js`, `aiAnalysisService.js` |
| Local Ollama Nutrition Synthesis | **Optional (deterministic BMR fallback)** | `ollamaNutritionService.js`, `DietResultPage.js` |
| Email (Gmail OAuth → Resend → SMTP) | **Implemented (requires credentials)** | `emailService.js`, `gmailOAuthService.js` |
| SMS & WhatsApp Notifications (Feature 4) | **Optional / Unconfigured + uncommitted edits** | `smsService.js`, `whatsAppService.js`, `NotificationPreferencesModal.js` |
| Premium Navbar Redesign (`feat/premium-navbar`) | **Implemented (uncommitted on branch)** | `Navbar.js/.css`, `NotificationDropdown.js/.css` |
| Payments / Razorpay / Live Insurance Claims | **Not Implemented** | `Insurance.js` is policy-record CRUD only |
| HIPAA / GDPR Formal Compliance | **Not Verified / Not Claimed** | Prototype academic/demo deployment |
