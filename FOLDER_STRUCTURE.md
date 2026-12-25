# Complete Folder Structure

Excludes `node_modules/`, `.git/`, `build/`, and `coverage/`. Real `.env` contents were never read.

## Backend — `vaidyasthana-node-backend` (132 files)
```text
vaidyasthana-node-backend/
├── scripts/
│   ├── audit_and_reassign_reports.js
│   ├── bootstrap_superadmin.js
│   ├── find_pojitha.js
│   ├── inspect_data.js
│   ├── migrate_doctor_working_hours.js
│   ├── migrate_test_to_vaidyasthana.js
│   ├── setup_real_doctors_and_admin.js
│   ├── verify_appointment_sorting_desc_e2e.js
│   ├── verify_appointment_time_slots_8am_8pm.js
│   ├── verify_cancellation_rules_e2e.js
│   ├── verify_e2e_atlas_appointments.js
│   ├── verify_forgot_password_e2e.js
│   ├── verify_global_doctor_patient_vault_access.js
│   ├── verify_patient_doctor_mapping_e2e.js
│   ├── verify_registration_and_appointments_e2e.js
│   ├── verify_role_separation_and_compilation_e2e.js
│   └── verify_separate_appointment_pages_by_role.js
├── src/
│   ├── config/
│   │   ├── azureStorage.js
│   │   ├── db.js
│   │   ├── permissions.js
│   │   └── socket.js
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── appointmentController.js
│   │   ├── authController.js
│   │   ├── contactController.js
│   │   ├── doctorAvailabilityController.js
│   │   ├── doctorController.js
│   │   ├── familyController.js
│   │   ├── followUpController.js
│   │   ├── googleOAuthController.js
│   │   ├── healthController.js
│   │   ├── hospitalAdminController.js
│   │   ├── hospitalController.js
│   │   ├── insuranceController.js
│   │   ├── medicationController.js
│   │   ├── notificationController.js
│   │   ├── nutritionController.js
│   │   ├── prescriptionController.js
│   │   ├── pushController.js
│   │   ├── timelineController.js
│   │   └── uploadController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Appointment.js
│   │   ├── AuditLog.js
│   │   ├── Contact.js
│   │   ├── DoctorLeave.js
│   │   ├── DoseEvent.js
│   │   ├── EmailIntegration.js
│   │   ├── FamilyMember.js
│   │   ├── FollowUp.js
│   │   ├── Hospital.js
│   │   ├── HospitalInvitation.js
│   │   ├── Insurance.js
│   │   ├── Medication.js
│   │   ├── Notification.js
│   │   ├── PhoneOtp.js
│   │   ├── Prescription.js
│   │   ├── PushSubscription.js
│   │   ├── Report.js
│   │   └── User.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── appointmentRoutes.js
│   │   ├── authRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── doctorRoutes.js
│   │   ├── followUpRoutes.js
│   │   ├── googleOAuthRoutes.js
│   │   ├── healthRoutes.js
│   │   ├── hospitalAdminRoutes.js
│   │   ├── hospitalRoutes.js
│   │   ├── insuranceRoutes.js
│   │   ├── medicationRoutes.js
│   │   ├── notificationRoutes.js
│   │   ├── nutritionRoutes.js
│   │   ├── prescriptionRoutes.js
│   │   ├── pushRoutes.js
│   │   ├── timelineRoutes.js
│   │   └── uploadRoutes.js
│   ├── services/
│   │   ├── aiAnalysisService.js
│   │   ├── appointmentExpiryService.js
│   │   ├── auditService.js
│   │   ├── clinicalAuthorizationService.js
│   │   ├── doctorAvailabilityService.js
│   │   ├── documentClassifier.js
│   │   ├── documentIntelligenceService.js
│   │   ├── emailService.js
│   │   ├── followUpReminderService.js
│   │   ├── gmailOAuthService.js
│   │   ├── medicationReminderService.js
│   │   ├── missedAppointmentService.js
│   │   ├── notificationService.js
│   │   ├── ollamaNutritionService.js
│   │   ├── phoneOtpService.js
│   │   ├── pushNotificationService.js
│   │   ├── smsService.js
│   │   ├── twoFactorService.js
│   │   └── whatsAppService.js
│   ├── utils/
│   │   ├── appointmentSorting.js
│   │   ├── consultationWindow.js
│   │   └── prescriptionPdfGenerator.js
│   └── app.js
├── tests/
│   ├── api.test.js
│   ├── appointment_booking_validation.test.js
│   ├── appointment_expiry_and_lifecycle.test.js
│   ├── appointment_slots_availability.test.js
│   ├── appointments_and_verification.test.js
│   ├── digital_prescription.test.js
│   ├── doctor_availability_and_leave.test.js
│   ├── doctor_patient_reports.test.js
│   ├── follow_up_system.test.js
│   ├── forgot_password.test.js
│   ├── google_oauth.test.js
│   ├── login_and_accounts_upgrade.test.js
│   ├── medication.test.js
│   ├── mits_doctor_dropdown.test.js
│   ├── multi_hospital_saas.test.js
│   ├── notifications_feature.test.js
│   ├── notifications.test.js
│   ├── nutrition_ollama.test.js
│   ├── push_notifications.test.js
│   ├── resend_email.test.js
│   ├── superadmin_and_security.test.js
│   ├── timeline.test.js
│   ├── upload_pipeline.test.js
│   └── video_consultation.test.js
├── .env
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
└── server.js
```

## Frontend — `vaidyasthana-frontend` (140 files)
```text
vaidyasthana-frontend/
├── public/
│   ├── assets/
│   │   ├── 1.png
│   │   ├── 11.png
│   │   ├── 2.png
│   │   ├── 22.png
│   │   ├── 3.png
│   │   ├── 33.png
│   │   ├── 4.png
│   │   ├── 44.png
│   │   ├── 5.png
│   │   ├── 55.png
│   │   ├── 6.png
│   │   ├── 66.png
│   │   ├── Centralized Medical Records All patient data—from diagnostics to prescriptions—is securely organize.jpeg
│   │   ├── CMR.png
│   │   ├── DIET.png
│   │   ├── i.jpg
│   │   ├── insurance.png
│   │   ├── logo.png
│   │   ├── MDT.png
│   │   ├── PA.png
│   │   └── UP.png
│   ├── _redirects
│   ├── 404.html
│   ├── favicon.ico
│   ├── index.html
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json
│   ├── robots.txt
│   └── sw.js
├── src/
│   ├── assets/
│   │   └── .jpeg
│   ├── components/
│   │   ├── AuthModal.css
│   │   ├── AuthModal.js
│   │   ├── BMIPopup.css
│   │   ├── BMIPopup.js
│   │   ├── ConsultationJoinButton.js
│   │   ├── DoctorFollowUpManagement.css
│   │   ├── DoctorFollowUpManagement.js
│   │   ├── DoctorFollowUpManagement.test.js
│   │   ├── DoctorPrescriptionManagement.css
│   │   ├── DoctorPrescriptionManagement.js
│   │   ├── DoctorPrescriptionModal.css
│   │   ├── DoctorPrescriptionModal.js
│   │   ├── DoctorPrescriptionModal.test.js
│   │   ├── featureData.js
│   │   ├── Footer.css
│   │   ├── Footer.js
│   │   ├── Home.css
│   │   ├── Home.js
│   │   ├── MedicationAlarmListener.css
│   │   ├── MedicationAlarmListener.js
│   │   ├── MedicationAlarmListener.test.js
│   │   ├── Navbar.css
│   │   ├── Navbar.js
│   │   ├── Navbar.test.js
│   │   ├── NotificationDropdown.css
│   │   ├── NotificationDropdown.js
│   │   ├── NotificationHistoryModal.css
│   │   ├── NotificationHistoryModal.js
│   │   ├── NotificationPreferencesModal.css
│   │   ├── NotificationPreferencesModal.js
│   │   ├── PatientFollowUps.css
│   │   ├── PatientFollowUps.js
│   │   ├── PatientFollowUps.test.js
│   │   ├── PatientPrescriptions.css
│   │   ├── PatientPrescriptions.js
│   │   ├── PatientPrescriptions.test.js
│   │   ├── Report.css
│   │   ├── Reports.js
│   │   ├── ScrollToTop.js
│   │   ├── ScrollToTop.test.js
│   │   ├── UploadProgressCard.css
│   │   └── UploadProgressCard.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── pages/
│   │   ├── AcceptInvitationPage.css
│   │   ├── AcceptInvitationPage.js
│   │   ├── AcceptInvitationPage.test.js
│   │   ├── AdminDashboard.css
│   │   ├── AdminDashboard.js
│   │   ├── AdminDashboardHospitalTenants.test.js
│   │   ├── AdminReportStorage.test.js
│   │   ├── AIAnalysis.css
│   │   ├── AIAnalysis.js
│   │   ├── Appointment.css
│   │   ├── Appointment.js
│   │   ├── Appointment.test.js
│   │   ├── Contact.css
│   │   ├── Contact.js
│   │   ├── DietResultPage.css
│   │   ├── DietResultPage.js
│   │   ├── DoctorDashboard.css
│   │   ├── DoctorDashboard.js
│   │   ├── ForgotPasswordPage.css
│   │   ├── ForgotPasswordPage.js
│   │   ├── HealthTimeline.css
│   │   ├── HealthTimeline.js
│   │   ├── HealthTimeline.test.js
│   │   ├── HospitalAdminDashboard.css
│   │   ├── HospitalAdminDashboard.js
│   │   ├── HospitalAdminDashboard.test.js
│   │   ├── InsurancePage.css
│   │   ├── InsurancePage.js
│   │   ├── MedicationReminders.css
│   │   ├── MedicationReminders.js
│   │   ├── MedicationReminders.test.js
│   │   ├── Pages.test.js
│   │   ├── PatientDashboard.css
│   │   ├── PatientDashboard.js
│   │   ├── ResetPasswordPage.css
│   │   ├── ResetPasswordPage.js
│   │   ├── ResetPasswordPage.test.js
│   │   ├── VideoConsultation.css
│   │   ├── VideoConsultation.js
│   │   └── VideoConsultation.test.js
│   ├── services/
│   │   ├── api.js
│   │   └── socket.js
│   ├── utils/
│   │   ├── appointmentSorting.js
│   │   ├── appointmentSorting.test.js
│   │   ├── consultationWindow.js
│   │   ├── consultationWindow.test.js
│   │   ├── medicationAudio.js
│   │   ├── medicationAudio.test.js
│   │   ├── pushManager.js
│   │   └── pushManager.test.js
│   ├── App.css
│   ├── App.js
│   ├── App.test.js
│   ├── index.css
│   ├── index.js
│   ├── logo.svg
│   ├── reportWebVitals.js
│   └── setupTests.js
├── .env
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
├── render.yaml
└── server.js
```
