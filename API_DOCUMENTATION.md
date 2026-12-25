# API Documentation (Extracted from Routes)

Total route definitions extracted across `src/routes/`: **146** (plus route prefix aliases `/upload` → `/api/reports` and `/doctor` → `/api/doctor`).

> All examples use **fictional placeholder values** only. Exact middleware & controller handler names come directly from `src/routes/*.js`.

## Module: admin
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **GET** | `/api/admin/overview` | `/overview` | `getAdminDashboardOverview` |
| **GET** | `/api/admin/stats` | `/stats` | `getAdminPlatformStats` |
| **GET** | `/api/admin/users` | `/users` | `getAdminUsers` |
| **GET** | `/api/admin/users/:id` | `/users/:id` | `getAdminUserDetails` |
| **PATCH** | `/api/admin/users/:id/status` | `/users/:id/status` | `updateUserStatus` |
| **GET** | `/api/admin/doctors/pending-verification` | `/doctors/pending-verification` | `getPendingDoctors` |
| **GET** | `/api/admin/doctors` | `/doctors` | `getAllDoctors` |
| **GET** | `/api/admin/doctors/:id/document/:docIndex` | `/doctors/:id/document/:docIndex` | `getDoctorDocumentAccessUrl` |
| **POST** | `/api/admin/doctors/:id/verify` | `/doctors/:id/verify` | `verifyDoctor` |
| **GET** | `/api/admin/appointments` | `/appointments` | `getAdminAppointments` |
| **PATCH** | `/api/admin/appointments/:id` | `/appointments/:id` | `updateAdminAppointment` |
| **GET** | `/api/admin/reports` | `/reports` | `getAdminReports` |
| **GET** | `/api/admin/security/overview` | `/security/overview` | `getAdminSecurityOverview` |
| **GET** | `/api/admin/security/audit-logs` | `/security/audit-logs` | `getAdminAuditLogs` |
| **GET** | `/api/admin/system-health` | `/system-health` | `getAdminSystemHealth` |
| **GET** | `/api/admin/support` | `/support` | `getAdminSupportQueries` |
| **PATCH** | `/api/admin/support/:id` | `/support/:id` | `updateSupportQueryStatus` |
| **GET** | `/api/admin/notifications` | `/notifications` | `getAdminNotifications` |

## Module: appointment
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **GET** | `/api/appointments/doctors` | `/doctors` | `getDoctorsDirectory` |
| **GET** | `/api/appointments/slots` | `/slots` | `getAvailableSlots` |
| **POST** | `/api/appointments` | `/` | `createAppointment` |
| **GET** | `/api/appointments` | `/` | `getAppointments` |
| **GET** | `/api/appointments/:id` | `/:id` | `getAppointmentById` |
| **GET** | `/api/appointments/:id/video-access` | `/:id/video-access` | `getVideoAccess` |
| **PUT** | `/api/appointments/:id` | `/:id` | `updateAppointment` |
| **DELETE** | `/api/appointments/:id` | `/:id` | `deleteAppointment` |

## Module: auth
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **POST** | `/api/auth/register` | `/register` | `registerUser` |
| **POST** | `/api/auth/login` | `/login` | `loginUser` |
| **POST** | `/api/auth/logout` | `/logout` | `logoutUser` |
| **POST** | `/api/auth/logout-all` | `/logout-all` | `protect, logoutAllDevices` |
| **POST** | `/api/auth/otp/send` | `/otp/send` | `requestPhoneOtp` |
| **POST** | `/api/auth/otp/verify` | `/otp/verify` | `verifyPhoneOtpAndLogin` |
| **POST** | `/api/auth/2fa/verify` | `/2fa/verify` | `verifyTwoFactorLogin` |
| **POST** | `/api/auth/2fa/setup` | `/2fa/setup` | `protect, setupTwoFactorAuth` |
| **POST** | `/api/auth/2fa/enable` | `/2fa/enable` | `protect, enableTwoFactorAuth` |
| **POST** | `/api/auth/2fa/disable` | `/2fa/disable` | `protect, disableTwoFactorAuth` |
| **GET** | `/api/auth/profile` | `/profile` | `protect, getProfile` |
| **PUT** | `/api/auth/profile` | `/profile` | `protect, updateProfile` |
| **PUT** | `/api/auth/doctor-profile` | `/doctor-profile` | `protect, authorizeRoles("doctor", "admin", "hospital_admin", "superadmin"), updateDoctorProfile` |
| **GET** | `/api/auth/family` | `/family` | `protect, getFamilyMembers` |
| **POST** | `/api/auth/family` | `/family` | `protect, createFamilyMember` |
| **PUT** | `/api/auth/family/:id` | `/family/:id` | `protect, updateFamilyMember` |
| **DELETE** | `/api/auth/family/:id` | `/family/:id` | `protect, deleteFamilyMember` |
| **POST** | `/api/auth/forgot-password` | `/forgot-password` | `forgotPassword` |
| **GET** | `/api/auth/reset-password/:token` | `/reset-password/:token` | `validateResetToken` |
| **POST** | `/api/auth/reset-password/:token` | `/reset-password/:token` | `resetPassword` |
| **GET** | `/api/auth/invitation/:token` | `/invitation/:token` | `validateInvitationToken` |
| **POST** | `/api/auth/accept-invitation` | `/accept-invitation` | `acceptInvitation` |

## Module: contact
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **POST** | `/api/contact` | `/` | `submitContactForm` |
| **GET** | `/api/contact` | `/` | `protect, authorizeRoles("doctor", "admin"), getInquiries` |

## Module: doctor
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **GET** | `/doctor/availability/:doctorId` | `/availability/:doctorId` | `getPublicDoctorAvailability` |
| **GET** | `/doctor/availability` | `/availability` | `getDoctorAvailability` |
| **PUT** | `/doctor/availability` | `/availability` | `updateDoctorAvailability` |
| **GET** | `/doctor/leaves` | `/leaves` | `getDoctorLeaves` |
| **POST** | `/doctor/leaves` | `/leaves` | `createDoctorLeave` |
| **PUT** | `/doctor/leaves/:id/cancel` | `/leaves/:id/cancel` | `cancelDoctorLeave` |
| **DELETE** | `/doctor/leaves/:id` | `/leaves/:id` | `cancelDoctorLeave` |
| **GET** | `/doctor/patient-reports/:patientId` | `/patient-reports/:patientId` | `getPatientReports` |
| **GET** | `/doctor/patient/:patientId` | `/patient/:patientId` | `getPatientDetails` |
| **GET** | `/doctor/patients` | `/patients` | `getDoctorPatients` |
| **GET** | `/doctor/audit-reports` | `/audit-reports` | `auditDoctorReports` |
| **POST** | `/doctor/reassign-report/:id` | `/reassign-report/:id` | `reassignDoctorReport` |
| **POST** | `/doctor/verification-documents` | `/verification-documents` | `uploadCredentials.any(), uploadVerificationDocuments` |
| **GET** | `/doctor/verification-status` | `/verification-status` | `getVerificationStatus` |

## Module: followUp
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **GET** | `/api/follow-ups/doctor/stats` | `/doctor/stats` | `getDoctorFollowUpStats` |
| **POST** | `/api/follow-ups` | `/` | `createFollowUp` |
| **GET** | `/api/follow-ups` | `/` | `getFollowUps` |
| **GET** | `/api/follow-ups/:id` | `/:id` | `getFollowUpById` |
| **PUT** | `/api/follow-ups/:id` | `/:id` | `updateFollowUp` |
| **PATCH** | `/api/follow-ups/:id/cancel` | `/:id/cancel` | `cancelFollowUp` |

## Module: googleOAuth
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **GET** | `/api/auth/google` | `/` | `initiateOAuthSetup` |
| **GET** | `/api/auth/google/authorize` | `/authorize` | `initiateOAuthSetup` |
| **GET** | `/api/auth/google/url` | `/url` | `initiateOAuthSetup` |
| **GET** | `/api/auth/google/callback` | `/callback` | `handleOAuthCallback` |
| **POST** | `/api/auth/google/callback` | `/callback` | `handleOAuthCallback` |
| **GET** | `/api/auth/google/status` | `/status` | `getOAuthStatus` |
| **POST** | `/api/auth/google/revoke` | `/revoke` | `revokeOAuth` |

## Module: health
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **GET** | `/api/health` | `/` | `getHealthStatus` |

## Module: hospitalAdmin
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **GET** | `/api/hospital-admin/overview` | `/overview` | `getHospitalOverview` |
| **GET** | `/api/hospital-admin/staff` | `/staff` | `getStaffMembers` |
| **POST** | `/api/hospital-admin/staff` | `/staff` | `createStaffMember` |
| **POST** | `/api/hospital-admin/invite` | `/invite` | `inviteStaffMember` |
| **PUT** | `/api/hospital-admin/staff/:id` | `/staff/:id` | `updateStaffMember` |
| **PATCH** | `/api/hospital-admin/staff/:id/status` | `/staff/:id/status` | `updateStaffStatus` |
| **POST** | `/api/hospital-admin/patients` | `/patients` | `registerHospitalPatient` |
| **GET** | `/api/hospital-admin/patients` | `/patients` | `getHospitalPatients` |
| **PUT** | `/api/hospital-admin/settings` | `/settings` | `updateHospitalSettings` |
| **DELETE** | `/api/hospital-admin/invitations/:id` | `/invitations/:id` | `revokeInvitation` |

## Module: hospital
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **GET** | `/api/hospitals/metrics/platform` | `/metrics/platform` | `requirePlatformOwner, getPlatformMetrics` |
| **POST** | `/api/hospitals` | `/` | `requirePlatformOwner, createHospital` |
| **GET** | `/api/hospitals` | `/` | `requirePlatformOwner, getHospitals` |
| **PATCH** | `/api/hospitals/:id/status` | `/:id/status` | `requirePlatformOwner, updateHospitalStatus` |
| **PUT** | `/api/hospitals/:id/subscription` | `/:id/subscription` | `requirePlatformOwner, updateSubscription` |
| **GET** | `/api/hospitals/:id` | `/:id` | `requireHospitalAdmin, getHospitalById` |
| **PUT** | `/api/hospitals/:id` | `/:id` | `requireHospitalAdmin, updateHospital` |

## Module: insurance
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **POST** | `/api/insurance` | `/` | `createInsurance` |
| **GET** | `/api/insurance` | `/` | `getInsuranceList` |
| **GET** | `/api/insurance/:id` | `/:id` | `getInsuranceById` |
| **PUT** | `/api/insurance/:id` | `/:id` | `updateInsurance` |
| **DELETE** | `/api/insurance/:id` | `/:id` | `deleteInsurance` |

## Module: medication
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **GET** | `/api/medications/doses` | `/doses` | `getDosesByDate` |
| **PATCH** | `/api/medications/doses/:id` | `/doses/:id` | `updateDoseStatus` |
| **GET** | `/api/medications/adherence` | `/adherence` | `getAdherenceStats` |
| **GET** | `/api/medications/prescriptions` | `/prescriptions` | `getPatientPrescriptions` |
| **GET** | `/api/medications` | `/` | `getMedications` |
| **POST** | `/api/medications` | `/` | `createMedication` |
| **GET** | `/api/medications/:id` | `/:id` | `getMedicationById` |
| **PUT** | `/api/medications/:id` | `/:id` | `updateMedication` |
| **PATCH** | `/api/medications/:id/status` | `/:id/status` | `updateMedicationStatus` |
| **DELETE** | `/api/medications/:id` | `/:id` | `deleteMedication` |

## Module: notification
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **GET** | `/api/notifications/preferences` | `/preferences` | `getNotificationPreferences` |
| **PUT** | `/api/notifications/preferences` | `/preferences` | `updateNotificationPreferences` |
| **GET** | `/api/notifications/history` | `/history` | `getNotificationHistory` |
| **GET** | `/api/notifications` | `/` | `getNotifications` |
| **GET** | `/api/notifications/unread-count` | `/unread-count` | `getUnreadNotificationCount` |
| **PATCH** | `/api/notifications/read-all` | `/read-all` | `markAllNotificationsAsRead` |
| **PATCH** | `/api/notifications/:id/read` | `/:id/read` | `markNotificationAsRead` |
| **DELETE** | `/api/notifications/:id` | `/:id` | `deleteNotification` |
| **POST** | `/api/notifications/:id/retry` | `/:id/retry` | `retryNotification` |

## Module: nutrition
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **GET** | `/api/nutrition/status` | `/status` | `getNutritionServiceStatus` |
| **POST** | `/api/nutrition/generate` | `/generate` | `(req, res, next) => { // If authorization header is present, run protect, otherwise proceed as guest if (req.headers.authorization) { return protect(req, res, next` |

## Module: prescription
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **POST** | `/api/prescriptions` | `/` | `createPrescription` |
| **GET** | `/api/prescriptions` | `/` | `getPrescriptions` |
| **GET** | `/api/prescriptions/:id` | `/:id` | `getPrescriptionById` |
| **GET** | `/api/prescriptions/:id/pdf` | `/:id/pdf` | `downloadPrescriptionPDF` |
| **POST** | `/api/prescriptions/:id/create-reminders` | `/:id/create-reminders` | `createMedicationRemindersFromPrescription` |
| **PATCH** | `/api/prescriptions/:id/status` | `/:id/status` | `updatePrescriptionStatus` |

## Module: push
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **GET** | `/api/push/vapid-key` | `/vapid-key` | `getVapidKey` |
| **POST** | `/api/push/subscribe` | `/subscribe` | `protect, subscribe` |
| **POST** | `/api/push/unsubscribe` | `/unsubscribe` | `protect, unsubscribe` |
| **POST** | `/api/push/test` | `/test` | `protect, testPush` |

## Module: timeline
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **GET** | `/api/timeline` | `/` | `protect, getPatientTimeline` |
| **GET** | `/api/timeline/:patientId` | `/:patientId` | `protect, getPatientTimeline` |

## Module: upload
| Method | Full Path | Sub-path | Middleware & Handler |
|---|---|---|---|
| **POST** | `/upload` | `/` | `protect, upload.array("file"), uploadReport` |
| **GET** | `/upload/all` | `/all` | `protect, getReports` |
| **GET** | `/upload` | `/` | `protect, getReports` |
| **GET** | `/upload/:id/status` | `/:id/status` | `protect, getReportStatus` |
| **GET** | `/upload/status/:id` | `/status/:id` | `protect, getReportStatus` |
| **POST** | `/upload/:id/retry` | `/:id/retry` | `protect, retryReportAnalysis` |
| **POST** | `/upload/retry/:id` | `/retry/:id` | `protect, retryReportAnalysis` |
| **GET** | `/upload/view/:id` | `/view/:id` | `protect, viewReport` |
| **GET** | `/upload/:id/view` | `/:id/view` | `protect, viewReport` |
| **POST** | `/upload/analyze/:id` | `/analyze/:id` | `protect, analyzeReport` |
| **POST** | `/upload/:id/analyze` | `/:id/analyze` | `protect, analyzeReport` |
| **GET** | `/upload/:id` | `/:id` | `protect, getReportById` |
| **DELETE** | `/upload/:id` | `/:id` | `protect, deleteReport` |

## Fictional Request/Response Examples
```json
// POST /api/auth/login (Request)
{ "email": "patient.demo@example.com", "password": "<your-password>" }

// 200 OK (Response)
{
  "success": true,
  "token": "<signed-jwt>",
  "user": { "id": "6600demo0000000000000001", "name": "Demo Patient", "role": "patient", "hospitalId": null }
}

// POST /api/appointments (Request — Bearer JWT required)
{ "doctorId": "6600demo0000000000000002", "appointmentDate": "2026-12-30", "timeSlot": "07:00 PM", "consultationType": "in-person", "reason": "Routine checkup" }

// 401 Session Revoked (when tokenVersion mismatched)
{ "success": false, "code": "SESSION_REVOKED", "message": "Your session has been invalidated or logged out. Please log in again." }
```
