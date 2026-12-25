# Detailed File Documentation

## Backend (`vaidyasthana-node-backend`)

| File Path | Role | Lines | Purpose | Key Exports/Functions | Key Imports |
|---|---|---|---|---|---|
| `.env` | Configuration (Secret) | — | Local environment secrets file (intentionally NOT read or documented). | `—` | `—` |
| `.env.example` | Config Template | — | Safe template listing required/optional environment variable names (no real secrets). | `—` | `—` |
| `.gitignore` | Metadata | — | Project metadata/lock file: .gitignore. | `—` | `—` |
| `package-lock.json` | Metadata | — | Project metadata/lock file: package-lock.json. | `—` | `—` |
| `package.json` | Manifest | 40 | Backend manifest: scripts (start, dev, test) and 17 runtime dependencies. | `—` | `—` |
| `scripts/audit_and_reassign_reports.js` | CLI Script | 125 | Standalone CLI script for audit and reassign reports (not imported by server). | `connectDB, runAudit, runReassign` | `dotenv, mongoose, ../src/models/User, ../src/models/Report` |
| `scripts/bootstrap_superadmin.js` | CLI Script | 179 | Standalone CLI script for bootstrap superadmin (not imported by server). | `runBootstrap` | `dotenv, mongoose, bcryptjs, crypto, ../src/models/User` |
| `scripts/find_pojitha.js` | CLI Script | 29 | Standalone CLI script for find pojitha (not imported by server). | `findPoj` | `mongoose, dotenv` |
| `scripts/inspect_data.js` | CLI Script | 37 | Standalone CLI script for inspect data (not imported by server). | `inspectData` | `mongoose, dotenv` |
| `scripts/migrate_doctor_working_hours.js` | CLI Script | 45 | Standalone CLI script for migrate doctor working hours (not imported by server). | `migrateWorkingHours` | `dotenv, mongoose, ../src/config/db, ../src/models/User` |
| `scripts/migrate_test_to_vaidyasthana.js` | CLI Script | 93 | Standalone CLI script for migrate test to vaidyasthana (not imported by server). | `migrateData` | `mongoose, dotenv` |
| `scripts/setup_real_doctors_and_admin.js` | CLI Script | 129 | Standalone CLI script for setup real doctors and admin (not imported by server). | `run` | `dotenv, mongoose, bcryptjs, ../src/models/User, ../src/models/Appointment` |
| `scripts/verify_appointment_sorting_desc_e2e.js` | CLI Script | 345 | Standalone CLI script for verify appointment sorting desc e2e (not imported by server). | `request, createToken, runSortingVerificationE2E` | `node:assert, node:http, jsonwebtoken, mongoose, bcryptjs` |
| `scripts/verify_appointment_time_slots_8am_8pm.js` | CLI Script | 490 | Standalone CLI script for verify appointment time slots 8am 8pm (not imported by server). | `runSlotVerification, makeRequest` | `dotenv, http, assert, mongoose, ../src/config/db` |
| `scripts/verify_cancellation_rules_e2e.js` | CLI Script | 587 | Standalone CLI script for verify cancellation rules e2e (not imported by server). | `request, createToken, getDateStringOffset, checkIsPastFrontend, isAppointmentCancellableFrontend` | `node:assert, node:http, jsonwebtoken, mongoose, bcryptjs` |
| `scripts/verify_e2e_atlas_appointments.js` | CLI Script | 304 | Standalone CLI script for verify e2e atlas appointments (not imported by server). | `runAtlasE2EVerification, makeRequest` | `dotenv, http, mongoose, ../src/config/db, ../src/app` |
| `scripts/verify_forgot_password_e2e.js` | CLI Script | 278 | Standalone CLI script for verify forgot password e2e (not imported by server). | `runVerification` | `dotenv, node:assert, node:http, mongoose, bcryptjs` |
| `scripts/verify_global_doctor_patient_vault_access.js` | CLI Script | 799 | Standalone CLI script for verify global doctor patient vault access (not imported by server). | `request, createToken, createMultipartBody, getFutureDateString, runGlobalAccessVerification` | `node:assert, node:http, jsonwebtoken, mongoose, bcryptjs` |
| `scripts/verify_patient_doctor_mapping_e2e.js` | CLI Script | 403 | Standalone CLI script for verify patient doctor mapping e2e (not imported by server). | `runPatientDoctorMappingVerification, request, createToken, getFutureDateString` | `node:assert, node:http, jsonwebtoken, mongoose, dotenv` |
| `scripts/verify_registration_and_appointments_e2e.js` | CLI Script | 467 | Standalone CLI script for verify registration and appointments e2e (not imported by server). | `runCompleteAppointmentVerification, request, getTomorrowDateString` | `node:assert, node:http, jsonwebtoken, mongoose, dotenv` |
| `scripts/verify_role_separation_and_compilation_e2e.js` | CLI Script | 330 | Standalone CLI script for verify role separation and compilation e2e (not imported by server). | `request, createToken, getFutureDateString, isAppointmentCancellable, runComprehensiveE2E` | `node:assert, node:http, jsonwebtoken, mongoose, bcryptjs` |
| `scripts/verify_separate_appointment_pages_by_role.js` | CLI Script | 310 | Standalone CLI script for verify separate appointment pages by role (not imported by server). | `request, createToken, getFutureDateString, runRoleSeparationVerification` | `node:assert, node:http, jsonwebtoken, mongoose, dotenv` |
| `server.js` | Core Bootstrap | 74 | HTTP + Socket.IO entry point, DB startup, 4 background workers, graceful shutdown. | `handleShutdown` | `dotenv, http, ./src/config/db, ./src/app, ./src/config/socket` |
| `src/app.js` | Express App | 158 | Express 5 app setup: trust proxy, CORS, cookie/body parsers, 20 route mounts, 404, errorHandler. | `—` | `express, cors, cookie-parser, ./routes/authRoutes, ./routes/uploadRoutes` |
| `src/config/azureStorage.js` | Config | 76 | Lazy-initialized Azure Blob Storage client for the private medical-reports container. | `getAccountName, getAccountKey, getContainerName, isAzureStorageConfigured, getCredential` | `@azure/storage-blob` |
| `src/config/db.js` | Config | 89 | MongoDB Atlas connection helper with Windows DNS/IPv4 hardening, retry loop, and graceful disconnect. | `connectDB, disconnectDB` | `mongoose, dns` |
| `src/config/permissions.js` | Config | 236 | Central RBAC matrix: PERMISSIONS, ROLE_PERMISSIONS (10 keys), canManageRole, getAllowedAssignableRoles. | `hasPermission, getAllowedAssignableRoles, canManageRole` | `—` |
| `src/config/socket.js` | Config | 155 | Socket.IO server with JWT handshake, private user rooms, and real-time event emitters. | `initSocket, getIO, notifyAppointmentEvent, notifyVerificationEvent, notifyNotificationEvent` | `socket.io, jsonwebtoken` |
| `src/controllers/adminController.js` | Controller | 1452 | Express HTTP controller handling admin requests, validation, and responses. | `isDbConnected, getAdminDashboardOverview, getAdminPlatformStats, getAdminUsers, getAdminUserDetails` | `../models/User, ../models/Appointment, ../models/Report, ../models/Contact, ../models/AuditLog` |
| `src/controllers/appointmentController.js` | Controller | 1673 | Express HTTP controller handling appointment requests, validation, and responses. | `isDbConnected, getDoctorConsultationSlots, parseDateUTC, slotToMinutes, normalizeStatus` | `../models/Appointment, ../models/User, ../models/Hospital, ../models/FamilyMember, mongoose` |
| `src/controllers/authController.js` | Controller | 2037 | Express HTTP controller handling auth requests, validation, and responses. | `pruneTimestamps, isRateLimited, isLoginRateLimited, recordFailedLogin, clearLoginAttempts` | `../models/User, ../models/Hospital, ../models/HospitalInvitation, bcryptjs, jsonwebtoken` |
| `src/controllers/contactController.js` | Controller | 75 | Express HTTP controller handling contact requests, validation, and responses. | `submitContactForm, getInquiries` | `../models/Contact` |
| `src/controllers/doctorAvailabilityController.js` | Controller | 652 | Express HTTP controller handling doctorAvailability requests, validation, and responses. | `isDbConnected, getDoctorAvailability, updateDoctorAvailability, getDoctorLeaves, createDoctorLeave` | `mongoose, ../models/User, ../models/DoctorLeave, ../models/Appointment, ../services/doctorAvailabilityService` |
| `src/controllers/doctorController.js` | Controller | 506 | Express HTTP controller handling doctor requests, validation, and responses. | `getPatientReports, getPatientDetails, getDoctorPatients, auditDoctorReports, reassignDoctorReport` | `../models/User, ../models/Report, ../models/Appointment, mongoose, uuid` |
| `src/controllers/familyController.js` | Controller | 309 | Express HTTP controller handling family requests, validation, and responses. | `isDbConnected, getFamilyMembers, createFamilyMember, updateFamilyMember, deleteFamilyMember` | `mongoose, ../models/FamilyMember` |
| `src/controllers/followUpController.js` | Controller | 532 | Express HTTP controller handling followUp requests, validation, and responses. | `isDbConnected, formatDoctorTitle, createFollowUp, getFollowUps, getFollowUpById` | `../models/FollowUp, ../models/Appointment, ../models/User, mongoose, ../services/notificationService` |
| `src/controllers/googleOAuthController.js` | Controller | 506 | Express HTTP controller handling googleOAuth requests, validation, and responses. | `isSetupAuthorized, renderHtmlResponse, initiateOAuthSetup, handleOAuthCallback, getOAuthStatus` | `../services/gmailOAuthService, ../services/auditService` |
| `src/controllers/healthController.js` | Controller | 69 | Express HTTP controller handling health requests, validation, and responses. | `getHealthStatus` | `mongoose, ../config/azureStorage, ../services/documentIntelligenceService, ../services/aiAnalysisService, ../services/ollamaNutritionService` |
| `src/controllers/hospitalAdminController.js` | Controller | 940 | Express HTTP controller handling hospitalAdmin requests, validation, and responses. | `getEffectiveHospitalId, getHospitalOverview, getStaffMembers, createStaffMember, inviteStaffMember` | `mongoose, bcryptjs, ../models/User, ../models/Hospital, ../models/HospitalInvitation` |
| `src/controllers/hospitalController.js` | Controller | 620 | Express HTTP controller handling hospital requests, validation, and responses. | `createHospital, getHospitals, getHospitalById, updateHospital, updateHospitalStatus` | `mongoose, ../models/Hospital, ../models/HospitalInvitation, ../models/User, ../models/Appointment` |
| `src/controllers/insuranceController.js` | Controller | 210 | Express HTTP controller handling insurance requests, validation, and responses. | `createInsurance, getInsuranceList, getInsuranceById, updateInsurance, deleteInsurance` | `../models/Insurance` |
| `src/controllers/medicationController.js` | Controller | 781 | Express HTTP controller handling medication requests, validation, and responses. | `resolveAuthorizedPatientId, getMedications, createMedication, getMedicationById, updateMedication` | `mongoose, ../models/Medication, ../models/DoseEvent, ../models/Report, ../services/clinicalAuthorizationService` |
| `src/controllers/notificationController.js` | Controller | 514 | Express HTTP controller handling notification requests, validation, and responses. | `isDbConnected, getNotifications, getUnreadNotificationCount, markNotificationAsRead, markAllNotificationsAsRead` | `../models/Notification, ../models/User, ../models/Hospital, ../config/socket, ../services/notificationService` |
| `src/controllers/nutritionController.js` | Controller | 257 | Express HTTP controller handling nutrition requests, validation, and responses. | `isDbConnected, getNutritionServiceStatus, computeDeterministicMetabolicPlan, generateNutrition` | `../services/ollamaNutritionService, ../models/Report, mongoose, ../services/clinicalAuthorizationService` |
| `src/controllers/prescriptionController.js` | Controller | 681 | Express HTTP controller handling prescription requests, validation, and responses. | `isDbConnected, getDefaultReminderTimes, parseDurationDays, generatePrescriptionNumber, createPrescription` | `mongoose, ../models/Prescription, ../models/User, ../models/Hospital, ../models/Appointment` |
| `src/controllers/pushController.js` | Controller | 99 | Express HTTP controller handling push requests, validation, and responses. | `getVapidKey, subscribe, unsubscribe, testPush` | `../services/pushNotificationService` |
| `src/controllers/timelineController.js` | Controller | 408 | Express HTTP controller handling timeline requests, validation, and responses. | `isDbConnected, formatReportTimelineEvent, formatAppointmentTimelineEvent, groupIntoMilestones, getPatientTimeline` | `mongoose, ../models/Report, ../models/Appointment, ../models/User, ../services/appointmentExpiryService` |
| `src/controllers/uploadController.js` | Controller | 915 | Express HTTP controller handling upload requests, validation, and responses. | `isDbConnected, createReportDoc, findReportById, updateReportDoc, processReportPipeline` | `uuid, @azure/storage-blob, ../config/azureStorage, ../models/Report, ../models/User` |
| `src/middleware/authMiddleware.js` | Middleware | 305 | JWT protect middleware (live DB user/status/tokenVersion check), authorizeRoles, requirePlatformOwner, requireHospitalAdmin, requirePermission, enforceHospitalScope. | `protect, authorizeRoles, enforceHospitalScope, requirePlatformOwner, requireSuperAdmin` | `jsonwebtoken, mongoose, ../models/User, ../services/auditService, ../config/permissions` |
| `src/middleware/errorHandler.js` | Middleware | 67 | Centralized 4-arg Express error middleware handling Multer, Mongoose Validation/11000/CastError, and JWT errors. | `errorHandler` | `—` |
| `src/models/Appointment.js` | Database Model | 168 | Mongoose schema for Appointment (26 top-level fields, hospitalId-scoped). | `—` | `mongoose` |
| `src/models/AuditLog.js` | Database Model | 96 | Mongoose schema for AuditLog (13 top-level fields, platform/user-scoped). | `—` | `mongoose` |
| `src/models/Contact.js` | Database Model | 59 | Mongoose schema for Contact (9 top-level fields, platform/user-scoped). | `—` | `mongoose` |
| `src/models/DoctorLeave.js` | Database Model | 91 | Mongoose schema for DoctorLeave (15 top-level fields, hospitalId-scoped). | `—` | `mongoose` |
| `src/models/DoseEvent.js` | Database Model | 133 | Mongoose schema for DoseEvent (21 top-level fields, platform/user-scoped). | `—` | `mongoose` |
| `src/models/EmailIntegration.js` | Database Model | 59 | Mongoose schema for EmailIntegration (9 top-level fields, platform/user-scoped). | `—` | `mongoose` |
| `src/models/FamilyMember.js` | Database Model | 87 | Mongoose schema for FamilyMember (11 top-level fields, platform/user-scoped). | `—` | `mongoose` |
| `src/models/FollowUp.js` | Database Model | 140 | Mongoose schema for FollowUp (18 top-level fields, hospitalId-scoped). | `—` | `mongoose` |
| `src/models/Hospital.js` | Database Model | 124 | Mongoose schema for Hospital (16 top-level fields, platform/user-scoped). | `—` | `mongoose` |
| `src/models/HospitalInvitation.js` | Database Model | 103 | Mongoose schema for HospitalInvitation (9 top-level fields, hospitalId-scoped). | `—` | `mongoose, crypto` |
| `src/models/Insurance.js` | Database Model | 63 | Mongoose schema for Insurance (11 top-level fields, platform/user-scoped). | `—` | `mongoose` |
| `src/models/Medication.js` | Database Model | 123 | Mongoose schema for Medication (16 top-level fields, platform/user-scoped). | `—` | `mongoose` |
| `src/models/Notification.js` | Database Model | 121 | Mongoose schema for Notification (12 top-level fields, hospitalId-scoped). | `—` | `mongoose` |
| `src/models/PhoneOtp.js` | Database Model | 38 | Mongoose schema for PhoneOtp (5 top-level fields, platform/user-scoped). | `—` | `mongoose` |
| `src/models/Prescription.js` | Database Model | 242 | Mongoose schema for Prescription (37 top-level fields, hospitalId-scoped). | `—` | `mongoose` |
| `src/models/PushSubscription.js` | Database Model | 55 | Mongoose schema for PushSubscription (6 top-level fields, platform/user-scoped). | `—` | `mongoose` |
| `src/models/Report.js` | Database Model | 260 | Mongoose schema for Report (25 top-level fields, hospitalId-scoped). | `—` | `mongoose` |
| `src/models/User.js` | Database Model | 305 | Mongoose schema for User (34 top-level fields, hospitalId-scoped). | `—` | `mongoose` |
| `src/routes/adminRoutes.js` | Router | 68 | Express router declaring 18 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../controllers/adminController, ../middleware/authMiddleware` |
| `src/routes/appointmentRoutes.js` | Router | 32 | Express router declaring 8 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../controllers/appointmentController, ../middleware/authMiddleware` |
| `src/routes/authRoutes.js` | Router | 79 | Express router declaring 22 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../controllers/authController, ../controllers/familyController, ../middleware/authMiddleware, ./googleOAuthRoutes` |
| `src/routes/contactRoutes.js` | Router | 18 | Express router declaring 2 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../controllers/contactController, ../middleware/authMiddleware` |
| `src/routes/doctorRoutes.js` | Router | 65 | Express router declaring 14 endpoint(s) and attaching auth/role middleware. | `—` | `express, multer, ../controllers/doctorController, ../controllers/doctorAvailabilityController, ../middleware/authMiddleware` |
| `src/routes/followUpRoutes.js` | Router | 26 | Express router declaring 6 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../controllers/followUpController, ../middleware/authMiddleware` |
| `src/routes/googleOAuthRoutes.js` | Router | 64 | Express router declaring 7 endpoint(s) and attaching auth/role middleware. | `populateUserIfPresent` | `express, jsonwebtoken, ../controllers/googleOAuthController` |
| `src/routes/healthRoutes.js` | Router | 8 | Express router declaring 1 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../controllers/healthController` |
| `src/routes/hospitalAdminRoutes.js` | Router | 36 | Express router declaring 10 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../controllers/hospitalAdminController, ../middleware/authMiddleware` |
| `src/routes/hospitalRoutes.js` | Router | 33 | Express router declaring 7 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../controllers/hospitalController, ../middleware/authMiddleware` |
| `src/routes/insuranceRoutes.js` | Router | 23 | Express router declaring 5 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../controllers/insuranceController, ../middleware/authMiddleware` |
| `src/routes/medicationRoutes.js` | Router | 35 | Express router declaring 10 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../middleware/authMiddleware, ../controllers/medicationController` |
| `src/routes/notificationRoutes.js` | Router | 39 | Express router declaring 9 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../controllers/notificationController, ../middleware/authMiddleware` |
| `src/routes/nutritionRoutes.js` | Router | 22 | Express router declaring 2 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../controllers/nutritionController, ../middleware/authMiddleware` |
| `src/routes/prescriptionRoutes.js` | Router | 35 | Express router declaring 6 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../middleware/authMiddleware, ../controllers/prescriptionController` |
| `src/routes/pushRoutes.js` | Router | 20 | Express router declaring 4 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../middleware/authMiddleware, ../controllers/pushController` |
| `src/routes/timelineRoutes.js` | Router | 11 | Express router declaring 2 endpoint(s) and attaching auth/role middleware. | `—` | `express, ../middleware/authMiddleware, ../controllers/timelineController` |
| `src/routes/uploadRoutes.js` | Router | 81 | Express router declaring 13 endpoint(s) and attaching auth/role middleware. | `—` | `express, multer, ../controllers/uploadController, ../middleware/authMiddleware` |
| `src/services/aiAnalysisService.js` | Service | 169 | Azure OpenAI GPT-4 clinical report summarization with strict JSON output and safe fallback. | `getApiKey, getEndpoint, getDeployment, isAzureOpenAIConfigured, getOpenAIClient` | `openai` |
| `src/services/appointmentExpiryService.js` | Service | 153 | 60s background worker expiring elapsed appointments. | `isDbConnected, expireStaleAppointments, startAppointmentExpiryCron, stopAppointmentExpiryCron` | `../models/Appointment, ../utils/consultationWindow, ../config/socket, mongoose` |
| `src/services/auditService.js` | Service | 153 | AuditLog writer with recursive secret/PII key redaction and proxy IP extraction. | `sanitizeAuditDetails, extractIpAddress, maskIp, recordAuditEvent` | `../models/AuditLog, mongoose` |
| `src/services/clinicalAuthorizationService.js` | Service | 157 | Verifies appointment-based doctor-patient authorization before vault access. | `grantInMemoryAccess, isDbConnected, resolvePatientUser, isDoctorAuthorizedForPatient, getEligiblePatientsForDoctor` | `mongoose, ../models/Appointment, ../models/User` |
| `src/services/doctorAvailabilityService.js` | Service | 813 | Calculates bookable slots across working hours, breaks, and DoctorLeave. | `getClinicTimezone, getNowInTimezone, parseDateUTC, extractDateOnlyStr, getDayOfWeekName` | `mongoose, ../models/User, ../models/Appointment, ../models/DoctorLeave, ./notificationService` |
| `src/services/documentClassifier.js` | Service | 102 | AI + keyword heuristic fallback classifier for medical document types. | `getApiKey, getEndpoint, getDeployment, getOpenAIClient, heuristicClassify` | `openai` |
| `src/services/documentIntelligenceService.js` | Service | 67 | Azure AI Document Intelligence (prebuilt-layout) OCR and table extraction. | `getEndpoint, getKey, isDocumentIntelligenceConfigured, getClient, analyzeDocument` | `@azure/ai-form-recognizer` |
| `src/services/emailService.js` | Service | 1456 | 3-tier email transport: Gmail OAuth 2.0 API → Resend HTTPS API → Nodemailer SMTP. | `stripSurroundingQuotes, getResendConfig, getSmtpConfig, isEmailConfigured, getEmailProvider` | `resend, nodemailer, googleapis, crypto, mongoose` |
| `src/services/followUpReminderService.js` | Service | 291 | 60s worker dispatching follow-up care plan reminders. | `isDbConnected, getDayDifference, determineDueMilestone, buildReminderContent, evaluateFollowUpReminders` | `mongoose, ../models/FollowUp, ./notificationService, ./pushNotificationService, ./missedAppointmentService` |
| `src/services/gmailOAuthService.js` | Service | 686 | Google OAuth 2.0 token handling and AES-GCM encrypted refresh token storage. | `cleanEnv, getEncryptionKey, encryptSecret, decryptSecret, maskEmail` | `googleapis, crypto, mongoose, ../models/EmailIntegration` |
| `src/services/medicationReminderService.js` | Service | 442 | 30s worker generating/evaluating due DoseEvent reminders. | `isDbConnected, parseScheduledTimeToUtc, formatFoodTiming, generateDoseEventsForDate, evaluateMissedDoses` | `mongoose, ../models/Medication, ../models/DoseEvent, ./notificationService, ./pushNotificationService` |
| `src/services/missedAppointmentService.js` | Service | 372 | 60s worker tracking missed appointments & upcoming 1-day/same-day reminders. | `isDbConnected, getNowInClinicTz, extractDateOnly, isAppointmentMissed, evaluateMissedAppointments` | `mongoose, ../models/Appointment, ../models/FollowUp, ./notificationService, ../config/socket` |
| `src/services/notificationService.js` | Service | 460 | Multi-channel notification dispatcher (in-app, email, push, SMS, WhatsApp) with dedupKey & 3-retry cap. | `isDbConnected, getPreferenceCategoryForType, isChannelEnabledByUser, createNotification, getUnreadCount` | `mongoose, ../models/Notification, ../models/User, ../models/Hospital, ../config/socket` |
| `src/services/ollamaNutritionService.js` | Service | 373 | Optional local Ollama (Llama 3) nutrition plan generator with availability check. | `getOllamaBaseUrl, getOllamaModel, getOllamaTimeout, checkOllamaAvailability, validateNutritionResponse` | `http, https` |
| `src/services/phoneOtpService.js` | Service | 308 | Secure 6-digit phone OTP generation, SHA-256 hashing, and in-memory rate limits. | `cleanPhoneNumber, isValidPhoneNumber, hashOtp, generateSecureOtp, dispatchSms` | `crypto, mongoose, ../models/PhoneOtp, twilio` |
| `src/services/pushNotificationService.js` | Service | 188 | VAPID Web Push delivery and PushSubscription management. | `initVapid, getVapidPublicKey, isDbConnected, saveSubscription, removeSubscription` | `web-push, mongoose, ../models/PushSubscription` |
| `src/services/smsService.js` | Service | 197 | Optional Twilio / generic SMS gateway via native fetch() with E.164 normalization. | `isSmsConfigured, getSmsProviderName, normalizePhoneNumber, sendSms` | `—` |
| `src/services/twoFactorService.js` | Service | 162 | Zero-dependency custom RFC 6238 TOTP (Base32, HMAC-SHA1, timingSafeEqual). | `base32Encode, base32Decode, verifyTotpCode, hashRecoveryCode, generateRecoveryCodes` | `crypto` |
| `src/services/whatsAppService.js` | Service | 135 | Optional Meta WhatsApp Business Cloud API via native fetch() (inactive without creds). | `isWhatsAppConfigured, getWhatsAppProviderName, formatWhatsAppRecipient, sendWhatsAppMessage` | `./smsService` |
| `src/utils/appointmentSorting.js` | Utility | 271 | Chronological sorting & upcoming/past partitioning helpers. | `parseTimeSlotToMinutes, parseAppointmentDateTimestamp, getAppointmentDateTimeMs, compareAppointmentsDesc, sortAppointmentsDesc` | `./consultationWindow` |
| `src/utils/consultationWindow.js` | Utility | 379 | Computes valid video consultation join windows. | `parseTimeSlotToMinutes, normalizeStatus, isVideoConsultationMode, extractAppointmentCalendarDate, formatMinutesTo12Hour` | `—` |
| `src/utils/prescriptionPdfGenerator.js` | Utility | 276 | Streams branded A4 prescription PDFs directly using PDFKit. | `generatePrescriptionPDF, formatFreq, formatTiming, safeResolve` | `pdfkit` |
| `tests/api.test.js` | Test Suite | 127 | Automated test suite using node:test covering api. | `—` | `node:test, node:assert, node:http, ../src/app` |
| `tests/appointment_booking_validation.test.js` | Test Suite | 129 | Automated test suite using node:test covering appointment booking validation. | `—` | `node:test, node:assert/strict, mongoose, dotenv, ../src/models/User` |
| `tests/appointment_expiry_and_lifecycle.test.js` | Test Suite | 533 | Automated test suite using node:test covering appointment expiry and lifecycle. | `request` | `dotenv, node:test, node:assert, node:http, jsonwebtoken` |
| `tests/appointment_slots_availability.test.js` | Test Suite | 390 | Automated test suite using node:test covering appointment slots availability. | `request` | `dotenv, node:test, node:assert, node:http, jsonwebtoken` |
| `tests/appointments_and_verification.test.js` | Test Suite | 487 | Automated test suite using node:test covering appointments and verification. | `request, createMultipartBody, runSuite` | `dotenv, node:assert, node:http, jsonwebtoken, mongoose` |
| `tests/digital_prescription.test.js` | Test Suite | 290 | Automated test suite using node:test covering digital prescription. | `—` | `node:test, node:assert/strict, mongoose, stream, dotenv` |
| `tests/doctor_availability_and_leave.test.js` | Test Suite | 285 | Automated test suite using node:test covering doctor availability and leave. | `—` | `node:test, node:assert/strict, mongoose, ../src/models/User, ../src/models/DoctorLeave` |
| `tests/doctor_patient_reports.test.js` | Test Suite | 279 | Automated test suite using node:test covering doctor patient reports. | `createMultipartBody` | `node:test, node:assert, node:http, jsonwebtoken, ../src/app` |
| `tests/follow_up_system.test.js` | Test Suite | 221 | Automated test suite using node:test covering follow up system. | `—` | `node:test, node:assert/strict, mongoose, ../src/models/FollowUp, ../src/models/Appointment` |
| `tests/forgot_password.test.js` | Test Suite | 674 | Automated test suite using node:test covering forgot password. | `runSuite` | `dotenv, node:assert, node:http, mongoose, bcryptjs` |
| `tests/google_oauth.test.js` | Test Suite | 755 | Automated test suite using node:test covering google oauth. | `runTestSuite` | `dotenv, node:assert, node:http, mongoose, jsonwebtoken` |
| `tests/login_and_accounts_upgrade.test.js` | Test Suite | 433 | Automated test suite using node:test covering login and accounts upgrade. | `—` | `node:test, node:assert/strict, mongoose, ../src/models/User, ../src/models/FamilyMember` |
| `tests/medication.test.js` | Test Suite | 382 | Automated test suite using node:test covering medication. | `request` | `path, dotenv, node:test, node:assert, node:http` |
| `tests/mits_doctor_dropdown.test.js` | Test Suite | 138 | Automated test suite using node:test covering mits doctor dropdown. | `—` | `node:test, node:assert/strict, mongoose, dotenv, ../src/models/User` |
| `tests/multi_hospital_saas.test.js` | Test Suite | 889 | Automated test suite using node:test covering multi hospital saas. | `—` | `node:test, node:assert/strict, mongoose, jsonwebtoken, crypto` |
| `tests/notifications_feature.test.js` | Test Suite | 273 | Automated test suite using node:test covering notifications feature. | `—` | `node:test, node:assert/strict, mongoose, dotenv, ../src/models/User` |
| `tests/notifications.test.js` | Test Suite | 240 | Automated test suite using node:test covering notifications. | `request` | `path, dotenv, node:test, node:assert, node:http` |
| `tests/nutrition_ollama.test.js` | Test Suite | 120 | Automated test suite using node:test covering nutrition ollama. | `—` | `dotenv, node:test, node:assert, node:http, ../src/app` |
| `tests/push_notifications.test.js` | Test Suite | 352 | Automated test suite using node:test covering push notifications. | `request` | `path, dotenv, node:test, node:assert, node:http` |
| `tests/resend_email.test.js` | Test Suite | 339 | Automated test suite using node:test covering resend email. | `runResendTestSuite` | `dotenv, node:assert, resend, ../src/services/emailService, ../src/controllers/authController` |
| `tests/superadmin_and_security.test.js` | Test Suite | 454 | Automated test suite using node:test covering superadmin and security. | `request, runSuite` | `dotenv, node:assert, node:http, jsonwebtoken, mongoose` |
| `tests/timeline.test.js` | Test Suite | 312 | Automated test suite using node:test covering timeline. | `—` | `node:test, node:assert, node:http, jsonwebtoken, ../src/app` |
| `tests/upload_pipeline.test.js` | Test Suite | 196 | Automated test suite using node:test covering upload pipeline. | `createMultipartBody` | `node:test, node:assert, node:http, jsonwebtoken, ../src/app` |
| `tests/video_consultation.test.js` | Test Suite | 392 | Automated test suite using node:test covering video consultation. | `request` | `dotenv, node:test, node:assert, node:http, jsonwebtoken` |

*Image assets under `public/assets/`: 21 local static files (excluded from table for readability; searchable in `index.html`).*

## Frontend (`vaidyasthana-frontend`)

| File Path | Role | Lines | Purpose | Key Exports/Functions | Key Imports |
|---|---|---|---|---|---|
| `.env` | Configuration (Secret) | — | Local environment secrets file (intentionally NOT read or documented). | `—` | `—` |
| `.env.example` | Metadata/Static | — | Frontend config/static asset: .env.example. | `—` | `—` |
| `.gitignore` | Metadata/Static | — | Frontend config/static asset: .gitignore. | `—` | `—` |
| `package-lock.json` | Metadata/Static | — | Frontend config/static asset: package-lock.json. | `—` | `—` |
| `package.json` | Manifest | 56 | Frontend manifest: React 19, Router 7, Framer Motion, Axios, Socket.IO client, CRA scripts. | `—` | `—` |
| `public/_redirects` | Metadata/Static | — | Frontend config/static asset: _redirects. | `—` | `—` |
| `public/404.html` | Metadata/Static | 44 | Frontend config/static asset: 404.html. | `—` | `—` |
| `public/favicon.ico` | Metadata/Static | — | Frontend config/static asset: favicon.ico. | `—` | `—` |
| `public/index.html` | HTML Shell | 44 | Single HTML shell mounting React #root. | `—` | `—` |
| `public/logo192.png` | Metadata/Static | — | Frontend config/static asset: logo192.png. | `—` | `—` |
| `public/logo512.png` | Metadata/Static | — | Frontend config/static asset: logo512.png. | `—` | `—` |
| `public/manifest.json` | Metadata/Static | 26 | Frontend config/static asset: manifest.json. | `—` | `—` |
| `public/robots.txt` | Metadata/Static | — | Frontend config/static asset: robots.txt. | `—` | `—` |
| `public/sw.js` | Service Worker | 80 | Service Worker handling push events and notification click navigation. | `—` | `—` |
| `README.md` | Metadata/Static | 71 | Frontend config/static asset: README.md. | `—` | `—` |
| `render.yaml` | Deploy Config | 11 | Render static site deployment config with SPA rewrite rule. | `—` | `—` |
| `server.js` | Deploy Server | 30 | Express 4 static server serving build/ with SPA /* → index.html fallback. | `—` | `express, path, fs` |
| `src/App.css` | Metadata/Static | 19 | Frontend config/static asset: App.css. | `—` | `—` |
| `src/App.js` | App Router | 68 | Root component configuring BrowserRouter and 22 routes across all user roles. | `App` | `react, react-router-dom, ./components/Navbar, ./components/Footer, ./components/Home` |
| `src/App.test.js` | Metadata/Static | 30 | Frontend config/static asset: App.test.js. | `—` | `@testing-library/react, ./App, ./context/AuthContext` |
| `src/assets/.jpeg` | Metadata/Static | — | Frontend config/static asset: .jpeg. | `—` | `—` |
| `src/components/AuthModal.css` | Stylesheet | 799 | Stylesheet for AuthModal component. | `—` | `—` |
| `src/components/AuthModal.js` | Component | 1105 | Reusable UI component: AuthModal. | `AuthModal, handleKeyDown, getInitials, handleChange, handleSendOtp` | `react, react-dom, ../context/AuthContext, ../services/api, react-icons/fi` |
| `src/components/BMIPopup.css` | Stylesheet | 259 | Stylesheet for BMIPopup component. | `—` | `—` |
| `src/components/BMIPopup.js` | Component | 204 | Reusable UI component: BMIPopup. | `BMIPopup, handleKeyDown, calculateBMI, resetForm, modalContent` | `react, react-dom, react-icons/fi` |
| `src/components/ConsultationJoinButton.js` | Component | 88 | Reusable UI component: ConsultationJoinButton. | `ConsultationJoinButton, getStatusIcon` | `react, react-router-dom, react-icons/fi, ../utils/consultationWindow` |
| `src/components/DoctorFollowUpManagement.css` | Stylesheet | 897 | Stylesheet for DoctorFollowUpManagement component. | `—` | `—` |
| `src/components/DoctorFollowUpManagement.js` | Component | 1257 | Reusable UI component: DoctorFollowUpManagement. | `formatDate, getTodayISO, DoctorFollowUpManagement, handleOpenCreateModal, handleOpenEditModal` | `react, react-router-dom, ../services/api, react-icons/fi` |
| `src/components/DoctorFollowUpManagement.test.js` | Frontend Test | 271 | Jest + RTL test suite for DoctorFollowUpManagement. | `renderComponent` | `react, @testing-library/react, react-router-dom, ./DoctorFollowUpManagement, ../services/api` |
| `src/components/DoctorPrescriptionManagement.css` | Stylesheet | 558 | Stylesheet for DoctorPrescriptionManagement component. | `—` | `—` |
| `src/components/DoctorPrescriptionManagement.js` | Component | 457 | Reusable UI component: DoctorPrescriptionManagement. | `DoctorPrescriptionManagement, handleDownloadPDF` | `react, ../services/api, ./DoctorPrescriptionModal, react-icons/fi` |
| `src/components/DoctorPrescriptionModal.css` | Stylesheet | 467 | Stylesheet for DoctorPrescriptionModal component. | `—` | `—` |
| `src/components/DoctorPrescriptionModal.js` | Component | 552 | Reusable UI component: DoctorPrescriptionModal. | `createEmptyMedication, DoctorPrescriptionModal, handleMedicationChange, handleAddMedication, handleRemoveMedication` | `react, ../services/api, react-icons/fi` |
| `src/components/DoctorPrescriptionModal.test.js` | Frontend Test | 138 | Jest + RTL test suite for DoctorPrescriptionModal. | `—` | `react, @testing-library/react, ./DoctorPrescriptionModal, ../services/api` |
| `src/components/featureData.js` | Component | 33 | Reusable UI component: featureData. | `—` | `—` |
| `src/components/Footer.css` | Stylesheet | 231 | Stylesheet for Footer component. | `—` | `—` |
| `src/components/Footer.js` | Component | 171 | Reusable UI component: Footer. | `Footer` | `react, react-router-dom, react-icons/fi, react-icons/fa` |
| `src/components/Home.css` | Stylesheet | 1420 | Stylesheet for Home component. | `—` | `—` |
| `src/components/Home.js` | Component | 807 | Reusable UI component: Home. | `Home, handleFileChange, handleFileUpload, handleDismissHomeUpload, handleViewReport` | `react, ./BMIPopup, ./AuthModal, ./UploadProgressCard, ../context/AuthContext` |
| `src/components/MedicationAlarmListener.css` | Stylesheet | 187 | Stylesheet for MedicationAlarmListener component. | `—` | `—` |
| `src/components/MedicationAlarmListener.js` | Component | 238 | Reusable UI component: MedicationAlarmListener. | `MedicationAlarmListener, handleAlert, runAlarmCheck, handleTakeDose, handleSnoozeDose` | `react, react-router-dom, ../context/AuthContext, ../services/api, ../services/socket` |
| `src/components/MedicationAlarmListener.test.js` | Frontend Test | 187 | Jest + RTL test suite for MedicationAlarmListener. | `—` | `react, @testing-library/react, react-router-dom, ./MedicationAlarmListener, ../context/AuthContext` |
| `src/components/Navbar.css` | Stylesheet | 878 | Stylesheet for Navbar component. | `—` | `—` |
| `src/components/Navbar.js` | Component | 912 | Reusable UI component: Navbar. | `Navbar, formatRoleLabel, getUserInitials, isPathMatch, handleMenuKeyDown` | `react, react-dom, react-router-dom, framer-motion, ./AuthModal` |
| `src/components/Navbar.test.js` | Frontend Test | 184 | Jest + RTL test suite for Navbar. | `MockAuthModal` | `react, @testing-library/react, react-router-dom, ./Navbar, ../context/AuthContext` |
| `src/components/NotificationDropdown.css` | Stylesheet | 558 | Stylesheet for NotificationDropdown component. | `—` | `—` |
| `src/components/NotificationDropdown.js` | Component | 499 | Reusable UI component: NotificationDropdown. | `formatRelativeTime, getNotificationIcon, NotificationDropdown, handleFocus, handleNewNotification` | `react, react-router-dom, framer-motion, react-icons/fi, ../services/api` |
| `src/components/NotificationHistoryModal.css` | Stylesheet | 447 | Stylesheet for NotificationHistoryModal component. | `—` | `—` |
| `src/components/NotificationHistoryModal.js` | Component | 349 | Reusable UI component: NotificationHistoryModal. | `formatDateTime, NotificationHistoryModal, handleRetry, handleOverlayClick` | `react, react-icons/fi, ../services/api, ./NotificationHistoryModal.css` |
| `src/components/NotificationPreferencesModal.css` | Stylesheet | 372 | Stylesheet for NotificationPreferencesModal component. | `—` | `—` |
| `src/components/NotificationPreferencesModal.js` | Component | 465 | Reusable UI component: NotificationPreferencesModal. | `NotificationPreferencesModal, loadPrefs, handleToggle, handleSave, handleOverlayClick` | `react, react-icons/fi, ../services/api, ./NotificationPreferencesModal.css` |
| `src/components/PatientFollowUps.css` | Stylesheet | 604 | Stylesheet for PatientFollowUps component. | `—` | `—` |
| `src/components/PatientFollowUps.js` | Component | 376 | Reusable UI component: PatientFollowUps. | `PatientFollowUps, handleBookFollowUp, formatDate, getPriorityBadge, getStatusBadge` | `react, react-router-dom, ../services/api, react-icons/fi` |
| `src/components/PatientFollowUps.test.js` | Frontend Test | 198 | Jest + RTL test suite for PatientFollowUps. | `renderComponent` | `react, @testing-library/react, react-router-dom, ./PatientFollowUps, ../services/api` |
| `src/components/PatientPrescriptions.css` | Stylesheet | 551 | Stylesheet for PatientPrescriptions component. | `—` | `—` |
| `src/components/PatientPrescriptions.js` | Component | 433 | Reusable UI component: PatientPrescriptions. | `PatientPrescriptions, handleDownloadPDF, handleCreateReminders` | `react, ../services/api, react-router-dom, react-icons/fi` |
| `src/components/PatientPrescriptions.test.js` | Frontend Test | 204 | Jest + RTL test suite for PatientPrescriptions. | `—` | `react, @testing-library/react, react-router-dom, ./PatientPrescriptions, ../services/api` |
| `src/components/Report.css` | Stylesheet | 83 | Stylesheet for Report component. | `—` | `—` |
| `src/components/Reports.js` | Component | 76 | Reusable UI component: Reports. | `Reports, formatDate, getFileIcon, handleView` | `react, ../services/api` |
| `src/components/ScrollToTop.js` | Component | 112 | Reusable UI component: ScrollToTop. | `ScrollToTop, resetDocumentScroll` | `react, react-router-dom` |
| `src/components/ScrollToTop.test.js` | Frontend Test | 168 | Jest + RTL test suite for ScrollToTop. | `HomePage, InsurancePage, AppointmentsPage` | `react, @testing-library/react, react-router-dom, ./ScrollToTop` |
| `src/components/UploadProgressCard.css` | Stylesheet | 518 | Stylesheet for UploadProgressCard component. | `—` | `—` |
| `src/components/UploadProgressCard.js` | Component | 315 | Reusable UI component: UploadProgressCard. | `getStageIndex, UploadProgressCard` | `react, prop-types, react-router-dom, react-icons/fi, ./UploadProgressCard.css` |
| `src/context/AuthContext.js` | Context | 251 | Global auth state (user, token, login, logout, updateUserProfile, logoutAll). | `AuthProvider, login, updateUserProfile, handleUserActivity` | `react, ../services/api, ../services/socket` |
| `src/index.css` | Design System | 484 | Global CSS design system tokens (:root palette, radii, shadows, transitions, badges). | `—` | `—` |
| `src/index.js` | Metadata/Static | 20 | Frontend config/static asset: index.js. | `—` | `react, react-dom/client, ./App, ./reportWebVitals, ./context/AuthContext` |
| `src/logo.svg` | Metadata/Static | — | Frontend config/static asset: logo.svg. | `—` | `—` |
| `src/pages/AcceptInvitationPage.css` | Stylesheet | 132 | Scoped stylesheet for AcceptInvitationPage page. | `—` | `—` |
| `src/pages/AcceptInvitationPage.js` | Page | 271 | Page view component for AcceptInvitationPage. | `AcceptInvitationPage, validateToken, handleSubmit` | `react, react-router-dom, ../services/api, react-icons/fi, ./AcceptInvitationPage.css` |
| `src/pages/AcceptInvitationPage.test.js` | Frontend Test | 128 | Jest + RTL test suite for AcceptInvitationPage. | `renderPage` | `react, @testing-library/react, react-router-dom, ./AcceptInvitationPage, ../services/api` |
| `src/pages/AdminDashboard.css` | Stylesheet | 3359 | Scoped stylesheet for AdminDashboard page. | `—` | `—` |
| `src/pages/AdminDashboard.js` | Page | 4506 | Page view component for AdminDashboard. | `formatFileSize, getFileTypeMeta, getCategoryBadgeClass, getUploaderRoleBadgeClass, getReportStatusMeta` | `react, ../context/AuthContext, ../services/api, ../services/socket, react-icons/fi` |
| `src/pages/AdminDashboardHospitalTenants.test.js` | Frontend Test | 344 | Jest + RTL test suite for AdminDashboardHospitalTenants. | `renderDashboard` | `react, @testing-library/react, react-router-dom, ./AdminDashboard, ../context/AuthContext` |
| `src/pages/AdminReportStorage.test.js` | Frontend Test | 316 | Jest + RTL test suite for AdminReportStorage. | `and` | `@testing-library/react, react-router-dom, ./AdminDashboard, ../context/AuthContext, ../services/api` |
| `src/pages/AIAnalysis.css` | Stylesheet | 630 | Scoped stylesheet for AIAnalysis page. | `—` | `—` |
| `src/pages/AIAnalysis.js` | Page | 374 | Page view component for AIAnalysis. | `AIAnalysis, handleReAnalyze, handleViewReport` | `react, ../services/api, react-router-dom, react-icons/fi` |
| `src/pages/Appointment.css` | Stylesheet | 1972 | Scoped stylesheet for Appointment page. | `—` | `—` |
| `src/pages/Appointment.js` | Page | 1989 | Page view component for Appointment. | `getClinicDateParts, parseTimeSlotToMinutes, checkIsDateInPast, checkIsDateToday, Appointment` | `react, react-router-dom, ../services/api, ../context/AuthContext, ../services/socket` |
| `src/pages/Appointment.test.js` | Frontend Test | 519 | Jest + RTL test suite for Appointment. | `MockConsultationJoinButton, renderAppointmentPage` | `react, @testing-library/react, react-router-dom, ./Appointment, ../context/AuthContext` |
| `src/pages/Contact.css` | Stylesheet | 247 | Scoped stylesheet for Contact page. | `—` | `—` |
| `src/pages/Contact.js` | Page | 214 | Page view component for Contact. | `Contact, handleChange, handleSubmit` | `react, ../services/api, react-icons/fi` |
| `src/pages/DietResultPage.css` | Stylesheet | 612 | Scoped stylesheet for DietResultPage page. | `—` | `—` |
| `src/pages/DietResultPage.js` | Page | 666 | Page view component for DietResultPage. | `DietResultPage, checkStatus, fetchReports, handleInputChange, computeLocalFallbackPlan` | `react, ../context/AuthContext, ../services/api, react-icons/fi` |
| `src/pages/DoctorDashboard.css` | Stylesheet | 1808 | Scoped stylesheet for DoctorDashboard page. | `—` | `—` |
| `src/pages/DoctorDashboard.js` | Page | 2239 | Page view component for DoctorDashboard. | `DoctorDashboard, handleSaveDoctorProfile, handleStart2FASetup, handleConfirm2FAEnable, handleDisable2FA` | `react, ../services/api, ../context/AuthContext, react-router-dom, ../services/socket` |
| `src/pages/ForgotPasswordPage.css` | Stylesheet | 162 | Scoped stylesheet for ForgotPasswordPage page. | `—` | `—` |
| `src/pages/ForgotPasswordPage.js` | Page | 149 | Page view component for ForgotPasswordPage. | `ForgotPasswordPage, handleSubmit` | `react, react-router-dom, ../services/api, react-icons/fi` |
| `src/pages/HealthTimeline.css` | Stylesheet | 1291 | Scoped stylesheet for HealthTimeline page. | `—` | `—` |
| `src/pages/HealthTimeline.js` | Page | 1077 | Page view component for HealthTimeline. | `HealthTimeline, loadPatients, handleSelectPatient, toggleBiomarkers, handleOpenReport` | `react, react-router-dom, ../context/AuthContext, ../services/api, ../components/ConsultationJoinButton` |
| `src/pages/HealthTimeline.test.js` | Frontend Test | 390 | Jest + RTL test suite for HealthTimeline. | `renderWithContext` | `react, @testing-library/react, react-router-dom, ./HealthTimeline, ../context/AuthContext` |
| `src/pages/HospitalAdminDashboard.css` | Stylesheet | 827 | Scoped stylesheet for HospitalAdminDashboard page. | `—` | `—` |
| `src/pages/HospitalAdminDashboard.js` | Page | 1421 | Page view component for HospitalAdminDashboard. | `HospitalAdminDashboard, showToast, handleAddStaffSubmit, handleInviteStaffSubmit, copyInviteToClipboard` | `react, react-router-dom, ../context/AuthContext, ../services/api, react-icons/fi` |
| `src/pages/HospitalAdminDashboard.test.js` | Frontend Test | 315 | Jest + RTL test suite for HospitalAdminDashboard. | `renderDashboard` | `react, @testing-library/react, react-router-dom, ./HospitalAdminDashboard, ../context/AuthContext` |
| `src/pages/InsurancePage.css` | Stylesheet | 426 | Scoped stylesheet for InsurancePage page. | `—` | `—` |
| `src/pages/InsurancePage.js` | Page | 398 | Page view component for InsurancePage. | `InsurancePage, handleKeyDown, handleInputChange, handleAddSubmit, handleDeletePolicy` | `react, ../services/api, ../context/AuthContext, react-icons/fi` |
| `src/pages/MedicationReminders.css` | Stylesheet | 1824 | Scoped stylesheet for MedicationReminders page. | `—` | `—` |
| `src/pages/MedicationReminders.js` | Page | 1883 | Page view component for MedicationReminders. | `MedicationReminders, showFeedback, updateVoices, handleUnlockAudio, handleToggleSpokenAlarm` | `react, react-router-dom, ../context/AuthContext, ../services/api, ../services/socket` |
| `src/pages/MedicationReminders.test.js` | Frontend Test | 523 | Jest + RTL test suite for MedicationReminders. | `renderComponent` | `react, @testing-library/react, react-router-dom, ./MedicationReminders, ../context/AuthContext` |
| `src/pages/Pages.test.js` | Frontend Test | 256 | Jest + RTL test suite for Pages. | `—` | `@testing-library/react, react-router-dom, ../context/AuthContext, ../components/BMIPopup, ../components/AuthModal` |
| `src/pages/PatientDashboard.css` | Stylesheet | 1906 | Scoped stylesheet for PatientDashboard page. | `—` | `—` |
| `src/pages/PatientDashboard.js` | Page | 1849 | Page view component for PatientDashboard. | `PatientDashboard, handleSaveProfile, handleOpenAddFamilyModal, handleOpenEditFamilyModal, handleSaveFamilyMember` | `react, ../context/AuthContext, react-router-dom, ../services/api, ../services/socket` |
| `src/pages/ResetPasswordPage.css` | Stylesheet | 310 | Scoped stylesheet for ResetPasswordPage page. | `—` | `—` |
| `src/pages/ResetPasswordPage.js` | Page | 325 | Page view component for ResetPasswordPage. | `ResetPasswordPage, validateToken, getPasswordStrength, handleSubmit` | `react, react-router-dom, ../services/api, react-icons/fi` |
| `src/pages/ResetPasswordPage.test.js` | Frontend Test | 213 | Jest + RTL test suite for ResetPasswordPage. | `renderWithRoute` | `react, @testing-library/react, react-router-dom, ./ResetPasswordPage, ../services/api` |
| `src/pages/VideoConsultation.css` | Stylesheet | 888 | Scoped stylesheet for VideoConsultation page. | `—` | `—` |
| `src/pages/VideoConsultation.js` | Page | 918 | Page view component for VideoConsultation. | `VideoConsultation, formatDuration, requestMediaPermissions, startVideoCall, handleCallFinished` | `react, react-router-dom, react-icons/fi, ../services/api,  + domain));
      }, 15000);

      script.onload = () => {
        clearTimeout(timeout);
        if (window.JitsiMeetExternalAPI) {
          resolve(window.JitsiMeetExternalAPI);
        } else {
          reject(new Error(` |
| `src/pages/VideoConsultation.test.js` | Frontend Test | 319 | Jest + RTL test suite for VideoConsultation. | `MockJitsiAPI` | `react, @testing-library/react, react-router-dom, ./VideoConsultation, ../services/api` |
| `src/reportWebVitals.js` | Metadata/Static | 14 | Frontend config/static asset: reportWebVitals.js. | `reportWebVitals` | `—` |
| `src/services/api.js` | API Client | 344 | Centralized Axios client with Bearer JWT interceptor and namespaced API modules. | `resolveApiBaseUrl` | `axios` |
| `src/services/socket.js` | Real-Time Client | 60 | Singleton Socket.IO client manager with JWT handshake. | `getSocket, disconnectSocket` | `socket.io-client, ./api` |
| `src/setupTests.js` | Metadata/Static | 21 | Frontend config/static asset: setupTests.js. | `—` | `util` |
| `src/utils/appointmentSorting.js` | Utility | 258 | Shared frontend helper/test: appointmentSorting.js. | `parseTimeSlotToMinutes, parseAppointmentDateTimestamp, getAppointmentDateTimeMs, compareAppointmentsDesc, sortAppointmentsDesc` | `./consultationWindow` |
| `src/utils/appointmentSorting.test.js` | Utility | 189 | Shared frontend helper/test: appointmentSorting.test.js. | `—` | `./appointmentSorting, ./consultationWindow` |
| `src/utils/consultationWindow.js` | Utility | 382 | Shared frontend helper/test: consultationWindow.js. | `normalizeStatus, isVideoConsultationMode, parseTimeSlotToMinutes, extractAppointmentCalendarDate, formatMinutesTo12Hour` | `react` |
| `src/utils/consultationWindow.test.js` | Utility | 279 | Shared frontend helper/test: consultationWindow.test.js. | `—` | `react, @testing-library/react, react-router-dom, ./consultationWindow, ../components/ConsultationJoinButton` |
| `src/utils/medicationAudio.js` | Utility | 625 | Shared frontend helper/test: medicationAudio.js. | `isAlarmCurrentlySpeaking, isSpeechSynthesisSupported, getDeviceVoices, isAudioSupported, getAudioContext` | `—` |
| `src/utils/medicationAudio.test.js` | Utility | 376 | Shared frontend helper/test: medicationAudio.test.js. | `—` | `./medicationAudio` |
| `src/utils/pushManager.js` | Utility | 191 | Shared frontend helper/test: pushManager.js. | `isPushSupported, urlBase64ToUint8Array, registerServiceWorker, getActivePushSubscription, subscribeUserToPush` | `../services/api` |
| `src/utils/pushManager.test.js` | Utility | 133 | Shared frontend helper/test: pushManager.test.js. | `—` | `./pushManager, ../services/api` |

*Image assets under `public/assets/`: 21 local static files (excluded from table for readability; searchable in `index.html`).*

