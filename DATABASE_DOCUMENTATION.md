# Database Documentation (MongoDB & Mongoose 9)

Total Mongoose models discovered: **18**.

## Safe User Management Notes
- Never bulk-delete documents in `users`; deleting users orphans older `appointments`, `reports`, and `prescriptions` referencing their old ObjectId.
- Prefer **soft deactivation** (`status: "suspended" | "inactive"` + incrementing `tokenVersion`), which blocks access immediately while preserving clinical history.
- To inspect or recover the superadmin account safely, use `node scripts/bootstrap_superadmin.js --inspect` (never hardcode passwords).

## Models Summary
| Model | File | Hospital Scoped? | Timestamps | References |
|---|---|---|---|---|
| **Appointment** | `src/models/Appointment.js` | Yes (`hospitalId`) | Yes | User, FamilyMember, Hospital, DoctorLeave, FollowUp |
| **AuditLog** | `src/models/AuditLog.js` | No | Yes | User |
| **Contact** | `src/models/Contact.js` | No | Yes | User |
| **DoctorLeave** | `src/models/DoctorLeave.js` | Yes (`hospitalId`) | Yes | User, Hospital |
| **DoseEvent** | `src/models/DoseEvent.js` | No | Yes | User, Medication |
| **EmailIntegration** | `src/models/EmailIntegration.js` | No | Yes | User |
| **FamilyMember** | `src/models/FamilyMember.js` | No | Yes | User |
| **FollowUp** | `src/models/FollowUp.js` | Yes (`hospitalId`) | Yes | User, Appointment, Hospital |
| **Hospital** | `src/models/Hospital.js` | No | Yes | User |
| **HospitalInvitation** | `src/models/HospitalInvitation.js` | Yes (`hospitalId`) | Yes | Hospital, User |
| **Insurance** | `src/models/Insurance.js` | No | Yes | User |
| **Medication** | `src/models/Medication.js` | No | Yes | User, Report |
| **Notification** | `src/models/Notification.js` | Yes (`hospitalId`) | Yes | User, Hospital |
| **PhoneOtp** | `src/models/PhoneOtp.js` | No | Yes | — |
| **Prescription** | `src/models/Prescription.js` | Yes (`hospitalId`) | Yes | User, Hospital, Appointment |
| **PushSubscription** | `src/models/PushSubscription.js` | No | Yes | User |
| **Report** | `src/models/Report.js` | Yes (`hospitalId`) | Yes | User, FamilyMember, Hospital |
| **User** | `src/models/User.js` | Yes (`hospitalId`) | Yes | Hospital, User |

## Detailed Schemas

### Appointment (`src/models/Appointment.js`)
- **Estimated collection:** `appointments`
- **References:** User, FamilyMember, Hospital, DoctorLeave, FollowUp
- **Custom Indexes:** `{ patientId: 1, appointmentDate: 1 }` | `{ doctorId: 1, appointmentDate: 1 }` | `{ doctorId: 1, appointmentDate: 1, timeSlot: 1 }, { unique: true, partialFilterExpression: { status: { $in: ["Scheduled", "Confirmed", "In Progress", "Completed"] }, }, }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `patientId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `familyMemberId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: FamilyMember |
| `familyMemberName` | `String` | No | No | — |
| `hospitalId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: Hospital |
| `doctorId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `doctorName` | `String` | Yes | No | — |
| `patientName` | `String` | Yes | No | — |
| `patientPhone` | `String` | No | No | — |
| `patientEmail` | `String` | No | No | — |
| `department` | `String` | Yes | No | — |
| `appointmentDate` | `Date` | Yes | No | — |
| `timeSlot` | `String` | Yes | No | — |
| `startTime` | `String` | No | No | — |
| `endTime` | `String` | No | No | — |
| `status` | `String` | No | No | enum: Scheduled, Confirmed, InProgress, Completed, Cancelled, Rejected, Expired, Missed... |
| `rescheduleReason` | `String` | No | No | — |
| `leaveId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: DoctorLeave |
| `followUpId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: FollowUp |
| `type` | `String` | No | No | enum: Consultation, Follow-up, RoutineCheckup, Emergency |
| `consultationType` | `String` | No | No | enum: In-Person, Video/Online, Phone |
| `reason` | `String` | No | No | — |
| `notes` | `String` | No | No | — |
| `cancellationReason` | `String` | No | No | — |
| `rejectionReason` | `String` | No | No | — |
| `meetingRoomId` | `String` | No | No | — |
| `partialFilterExpression` | `Object/Nested` | No | No | — |

### AuditLog (`src/models/AuditLog.js`)
- **Estimated collection:** `auditlogs`
- **References:** User
- **Custom Indexes:** `{ eventType: 1, timestamp: -1 }` | `{ actorId: 1, timestamp: -1 }` | `{ outcome: 1, timestamp: -1 }` | `{ targetId: 1, timestamp: -1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `eventType` | `String` | Yes | No | — |
| `actorId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: User |
| `actorRole` | `String` | No | No | — |
| `actorEmail` | `String` | No | No | — |
| `targetId` | `String` | No | No | — |
| `targetModel` | `String` | No | No | — |
| `action` | `String` | Yes | No | — |
| `outcome` | `String` | No | No | enum: success, failure, warning |
| `reason` | `String` | No | No | — |
| `details` | `mongoose.Schema.Types.Mixed` | No | No | — |
| `ipAddress` | `String` | No | No | — |
| `userAgent` | `String` | No | No | — |
| `timestamp` | `Date` | No | No | — |

### Contact (`src/models/Contact.js`)
- **Estimated collection:** `contacts`
- **References:** User
- **Custom Indexes:** `{ status: 1, createdAt: -1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `name` | `String` | Yes | No | — |
| `email` | `String` | Yes | No | — |
| `phoneNumber` | `String` | No | No | — |
| `query` | `String` | Yes | No | — |
| `status` | `String` | No | No | enum: New, InReview, Resolved |
| `resolutionNotes` | `String` | No | No | — |
| `resolvedBy` | `mongoose.Schema.Types.ObjectId` | No | No | ref: User |
| `resolvedAt` | `Date` | No | No | — |
| `ipAddress` | `String` | No | No | — |

### DoctorLeave (`src/models/DoctorLeave.js`)
- **Estimated collection:** `doctorleaves`
- **References:** User, Hospital
- **Custom Indexes:** `{ doctorId: 1, startDate: 1, endDate: 1, status: 1 }` | `{ doctorId: 1, status: 1, startDate: 1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `doctorId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `hospitalId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: Hospital |
| `startDate` | `Date` | Yes | No | — |
| `endDate` | `Date` | Yes | No | — |
| `isFullDay` | `Boolean` | No | No | — |
| `startTime` | `String` | No | No | — |
| `endTime` | `String` | No | No | — |
| `reason` | `String` | No | No | — |
| `status` | `String` | No | No | enum: active, cancelled |
| `cancelledAt` | `Date` | No | No | — |
| `cancelledBy` | `mongoose.Schema.Types.ObjectId` | No | No | ref: User |
| `cancellationReason` | `String` | No | No | — |
| `affectedAppointmentsCount` | `Number` | No | No | — |
| `createdBy` | `mongoose.Schema.Types.ObjectId` | No | No | ref: User |
| `notes` | `String` | No | No | — |

### DoseEvent (`src/models/DoseEvent.js`)
- **Estimated collection:** `doseevents`
- **References:** User, Medication
- **Custom Indexes:** `{ medicationId: 1, scheduledDate: 1, reminderTime: 1 }, { unique: true }` | `{ patientId: 1, scheduledDate: 1 }` | `{ status: 1, scheduledTime: 1 }` | `{ status: 1, lastAlertAt: 1 }` | `{ patientId: 1, scheduledTime: 1, status: 1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `patientId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `medicationId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: Medication |
| `medicationName` | `String` | Yes | No | — |
| `dosage` | `String` | Yes | No | — |
| `dosageUnit` | `String` | Yes | No | — |
| `foodTiming` | `String` | No | No | enum: before_food, after_food, with_food, empty_stomach, no_food_restriction |
| `instructions` | `String` | No | No | — |
| `source` | `String` | No | No | enum: patient_entered, doctor_prescribed |
| `scheduledDate` | `String` | Yes | No | — |
| `reminderTime` | `String` | Yes | No | — |
| `scheduledTime` | `Date` | Yes | No | — |
| `status` | `String` | No | No | enum: Scheduled, Taken, Skipped, Missed |
| `actionTime` | `Date` | No | No | — |
| `notes` | `String` | No | No | — |
| `snoozeUntil` | `Date` | No | No | — |
| `reminderSent` | `Boolean` | No | No | — |
| `reminderSentAt` | `Date` | No | No | — |
| `lastAlertAt` | `Date` | No | No | — |
| `alertCount` | `Number` | No | No | — |
| `maxAlerts` | `Number` | No | No | — |
| `missedEvaluated` | `Boolean` | No | No | — |

### EmailIntegration (`src/models/EmailIntegration.js`)
- **Estimated collection:** `emailintegrations`
- **References:** User
- **Custom Indexes:** `{ provider: 1, senderAddress: 1 }, { unique: true }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `provider` | `String` | Yes | No | enum: GMAIL_OAUTH2, RESEND, SMTP |
| `senderAddress` | `String` | Yes | No | — |
| `encryptedRefreshToken` | `String` | Yes | No | — |
| `iv` | `String` | Yes | No | — |
| `tag` | `String` | Yes | No | — |
| `scope` | `[String]` | No | No | — |
| `status` | `String` | No | No | enum: active, revoked, expired |
| `authorizedBy` | `mongoose.Schema.Types.ObjectId` | No | No | ref: User |
| `lastAuthorizedAt` | `Date` | No | No | — |

### FamilyMember (`src/models/FamilyMember.js`)
- **Estimated collection:** `familymembers`
- **References:** User
- **Custom Indexes:** `{ primaryAccountId: 1, createdAt: -1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `primaryAccountId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `name` | `String` | Yes | No | — |
| `relationship` | `String` | Yes | No | enum: Spouse, Child, Parent, Sibling, Other |
| `gender` | `String` | No | No | enum: Male, Female, Other |
| `dateOfBirth` | `Date` | Yes | No | — |
| `isMinor` | `Boolean` | No | No | — |
| `bloodGroup` | `String` | No | No | — |
| `allergies` | `[String]` | No | No | — |
| `emergencyContact` | `String` | No | No | — |
| `notes` | `String` | No | No | — |
| `permissions` | `Boolean` | No | No | — |

### FollowUp (`src/models/FollowUp.js`)
- **Estimated collection:** `followups`
- **References:** User, Appointment, Hospital
- **Custom Indexes:** `{ patientId: 1, status: 1, recommendedDate: 1 }` | `{ doctorId: 1, status: 1, recommendedDate: 1 }` | `{ recommendedDate: 1, status: 1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `patientId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `doctorId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `doctorName` | `String` | Yes | No | — |
| `patientName` | `String` | Yes | No | — |
| `patientEmail` | `String` | No | No | — |
| `patientPhone` | `String` | No | No | — |
| `consultationId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: Appointment |
| `appointmentId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: Appointment |
| `hospitalId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: Hospital |
| `reason` | `String` | Yes | No | — |
| `doctorInstructions` | `String` | Yes | No | — |
| `recommendedDate` | `Date` | Yes | No | — |
| `recommendedDateRange` | `Date` | No | No | — |
| `priority` | `String` | No | No | enum: routine, soon, urgent |
| `recommendedTests` | `[String]` | No | No | — |
| `notes` | `String` | No | No | — |
| `status` | `String` | No | No | enum: pending_booking, //Follow-upplancreated, patientneedstobookappointmentappointment_booked, //Patientscheduledappointmentlinkedtothisfollow-upcompleted, //Follow-upappointmentcompletedmissed, //Scheduledfollow-upappointmentwasmissedcancelled, //Follow-upcancelledbydoctor |
| `cancellationReason` | `String` | No | No | — |

### Hospital (`src/models/Hospital.js`)
- **Estimated collection:** `hospitals`
- **References:** User
- **Custom Indexes:** `{ status: 1, createdAt: -1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `name` | `String` | Yes | No | — |
| `hospitalCode` | `String` | Yes | Yes | — |
| `address` | `String` | No | No | — |
| `city` | `String` | No | No | — |
| `state` | `String` | No | No | — |
| `postalCode` | `String` | No | No | — |
| `contactEmail` | `String` | Yes | No | — |
| `contactPhone` | `String` | No | No | — |
| `emergencyContact` | `String` | No | No | — |
| `timezone` | `String` | No | No | — |
| `branding` | `String` | No | No | — |
| `subscription` | `String` | No | No | enum: trial, starter, professional, enterprise |
| `status` | `String` | No | No | enum: active, suspended, deactivated |
| `operationalHours` | `String` | No | No | — |
| `notificationSettings` | `Boolean` | No | No | — |
| `createdBy` | `mongoose.Schema.Types.ObjectId` | No | No | ref: User |

### HospitalInvitation (`src/models/HospitalInvitation.js`)
- **Estimated collection:** `hospitalinvitations`
- **References:** Hospital, User
- **Custom Indexes:** Field-level indexes only

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `hospitalId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: Hospital |
| `email` | `String` | Yes | No | — |
| `name` | `String` | No | No | — |
| `role` | `String` | Yes | No | enum: hospital_admin, doctor, nurse, receptionist, lab_technician, pharmacist, billing_staff |
| `tokenHash` | `String` | Yes | Yes | — |
| `invitedBy` | `mongoose.Schema.Types.ObjectId` | No | No | ref: User |
| `status` | `String` | No | No | enum: pending, accepted, revoked, expired |
| `expiresAt` | `Date` | Yes | No | — |
| `acceptedAt` | `Date` | No | No | — |

### Insurance (`src/models/Insurance.js`)
- **Estimated collection:** `insurances`
- **References:** User
- **Custom Indexes:** Field-level indexes only

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `userId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `providerName` | `String` | Yes | No | — |
| `policyNumber` | `String` | Yes | No | — |
| `policyHolderName` | `String` | Yes | No | — |
| `coverageType` | `String` | No | No | — |
| `coverageAmount` | `Number` | No | No | — |
| `validFrom` | `Date` | No | No | — |
| `validUntil` | `Date` | Yes | No | — |
| `status` | `String` | No | No | enum: Active, PendingVerification, Expired, Suspended |
| `emergencyContact` | `String` | No | No | — |
| `claimSupportNumber` | `String` | No | No | — |

### Medication (`src/models/Medication.js`)
- **Estimated collection:** `medications`
- **References:** User, Report
- **Custom Indexes:** `{ patientId: 1, status: 1 }` | `{ status: 1, startDate: 1, endDate: 1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `patientId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `name` | `String` | Yes | No | — |
| `dosage` | `String` | Yes | No | — |
| `dosageUnit` | `String` | Yes | No | — |
| `frequency` | `String` | Yes | No | enum: once_daily, twice_daily, thrice_daily, four_times_daily, as_needed, custom |
| `reminderTimes` | `[String]` | No | No | — |
| `foodTiming` | `String` | No | No | enum: before_food, after_food, with_food, empty_stomach, no_food_restriction |
| `instructions` | `String` | No | No | — |
| `startDate` | `Date` | Yes | No | — |
| `endDate` | `Date` | No | No | — |
| `status` | `String` | No | No | enum: active, paused, ended |
| `source` | `String` | No | No | enum: patient_entered, doctor_prescribed |
| `prescribedBy` | `mongoose.Schema.Types.ObjectId` | No | No | ref: User |
| `prescriberName` | `String` | No | No | — |
| `prescriptionRef` | `mongoose.Schema.Types.ObjectId` | No | No | ref: Report |
| `timezone` | `String` | No | No | — |

### Notification (`src/models/Notification.js`)
- **Estimated collection:** `notifications`
- **References:** User, Hospital
- **Custom Indexes:** `{ userId: 1, isRead: 1, createdAt: -1 }` | `{ hospitalId: 1, createdAt: -1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `userId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `title` | `String` | Yes | No | — |
| `message` | `String` | Yes | No | — |
| `type` | `String` | No | No | enum: appointment_booked, appointment_confirmed, appointment_rejected, appointment_cancelled, appointment_completed, report_uploaded, report_analyzed, security_event... |
| `relatedId` | `mongoose.Schema.Types.ObjectId` | No | No | — |
| `relatedModel` | `String` | No | No | enum: Appointment, Report, User, Contact, Medication, DoseEvent, FollowUp, DoctorLeave... |
| `link` | `String` | No | No | — |
| `isRead` | `Boolean` | No | No | — |
| `readAt` | `Date` | No | No | — |
| `hospitalId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: Hospital |
| `channels` | `[` | Yes | No | enum: in_app, email, push, sms, whatsapp |
| `dedupKey` | `String` | No | No | — |

### PhoneOtp (`src/models/PhoneOtp.js`)
- **Estimated collection:** `phoneotps`
- **References:** None
- **Custom Indexes:** `{ phoneNumber: 1, createdAt: -1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `phoneNumber` | `String` | Yes | No | — |
| `otpHash` | `String` | Yes | No | — |
| `attempts` | `Number` | No | No | — |
| `purpose` | `String` | No | No | enum: login, registration, verification |
| `expiresAt` | `Date` | Yes | No | — |

### Prescription (`src/models/Prescription.js`)
- **Estimated collection:** `prescriptions`
- **References:** User, Hospital, Appointment
- **Custom Indexes:** `{ patientId: 1, createdAt: -1 }` | `{ doctorId: 1, createdAt: -1 }` | `{ hospitalId: 1, createdAt: -1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `name` | `String` | Yes | No | — |
| `dosage` | `String` | Yes | No | — |
| `dosageUnit` | `String` | No | No | — |
| `route` | `String` | No | No | enum: Oral, Topical, Inhalation, Intravenous(IV), Intramuscular(IM), Sublingual, Ophthalmic, Otic... |
| `frequency` | `String` | Yes | No | enum: once_daily, twice_daily, thrice_daily, four_times_daily, as_needed, custom |
| `timing` | `String` | No | No | enum: before_food, after_food, with_food, empty_stomach, no_food_restriction |
| `duration` | `String` | Yes | No | — |
| `durationDays` | `Number` | No | No | — |
| `instructions` | `String` | No | No | — |
| `reminderTimes` | `[String]` | No | No | — |
| `prescriptionNumber` | `String` | Yes | Yes | — |
| `patientId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `patientName` | `String` | Yes | No | — |
| `patientPhone` | `String` | No | No | — |
| `patientEmail` | `String` | No | No | — |
| `patientAge` | `String` | No | No | — |
| `patientGender` | `String` | No | No | — |
| `doctorId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `doctorName` | `String` | Yes | No | — |
| `doctorSpecialization` | `String` | No | No | — |
| `doctorQualifications` | `String` | No | No | — |
| `doctorRegistrationNumber` | `String` | No | No | — |
| `hospitalId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: Hospital |
| `hospitalName` | `String` | No | No | — |
| `hospitalCode` | `String` | No | No | — |
| `hospitalAddress` | `String` | No | No | — |
| `hospitalPhone` | `String` | No | No | — |
| `appointmentId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: Appointment |
| `diagnosis` | `String` | Yes | No | — |
| `vitals` | `String` | No | No | — |
| `medications` | `[medicationItemSchema]` | No | No | — |
| `generalInstructions` | `String` | No | No | — |
| `followUpDate` | `Date` | No | No | — |
| `status` | `String` | No | No | enum: active, completed, cancelled |
| `isSigned` | `Boolean` | No | No | — |
| `signedAt` | `Date` | No | No | — |
| `signedByDoctorName` | `String` | No | No | — |

### PushSubscription (`src/models/PushSubscription.js`)
- **Estimated collection:** `pushsubscriptions`
- **References:** User
- **Custom Indexes:** `{ userId: 1, status: 1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `userId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `endpoint` | `String` | Yes | Yes | — |
| `keys` | `String` | Yes | No | — |
| `userAgent` | `String` | No | No | — |
| `status` | `String` | No | No | enum: active, expired |
| `lastActive` | `Date` | No | No | — |

### Report (`src/models/Report.js`)
- **Estimated collection:** `reports`
- **References:** User, FamilyMember, Hospital
- **Custom Indexes:** `{ userId: 1, createdAt: -1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `userId` | `mongoose.Schema.Types.ObjectId` | Yes | No | ref: User |
| `familyMemberId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: FamilyMember |
| `hospitalId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: Hospital |
| `uploadedBy` | `mongoose.Schema.Types.ObjectId` | No | No | ref: User |
| `uploadedByRole` | `String` | No | No | enum: patient, doctor, nurse, receptionist, lab_technician, pharmacist, billing_staff, hospital_admin... |
| `uploaderName` | `String` | No | No | — |
| `fileName` | `String` | Yes | No | — |
| `originalName` | `String` | Yes | No | — |
| `blobUrl` | `String` | Yes | No | — |
| `blobPath` | `String` | Yes | No | — |
| `fileType` | `String` | Yes | No | — |
| `fileSize` | `Number` | Yes | No | — |
| `category` | `String` | No | No | — |
| `notes` | `String` | No | No | — |
| `ocrText` | `String` | No | No | — |
| `paragraphs` | `Array` | No | No | — |
| `tables` | `Array` | No | No | — |
| `keyValuePairs` | `Array` | No | No | — |
| `pageCount` | `Number` | No | No | — |
| `aiAnalysis` | `String` | No | No | enum: Low, Medium, High, Critical, Unknown |
| `analysisStatus` | `String` | No | No | enum: Pending, Processing, Completed, Failed |
| `processingStage` | `String` | No | No | enum: Preparingyourreport, Uploadingyourmedicalreport, Extractingtextfromyourdocument, AIisanalyzingyourreport, Savingyouranalysis, Analysiscomplete, Failed |
| `errorMessage` | `String` | No | No | — |
| `timings` | `Object` | No | No | — |
| `uploadedAt` | `Date` | No | No | — |

### User (`src/models/User.js`)
- **Estimated collection:** `users`
- **References:** Hospital, User
- **Custom Indexes:** `{ role: 1, verificationStatus: 1 }` | `{ role: 1, status: 1 }` | `{ status: 1, createdAt: -1 }`

| Field | Type | Required | Unique | Ref / Enum |
|---|---|---|---|---|
| `name` | `String` | Yes | No | — |
| `email` | `String` | Yes | Yes | — |
| `password` | `String` | Yes | No | — |
| `phoneNumber` | `String` | No | No | — |
| `address` | `String` | No | No | — |
| `city` | `String` | No | No | — |
| `state` | `String` | No | No | — |
| `postalCode` | `String` | No | No | — |
| `hospitalId` | `mongoose.Schema.Types.ObjectId` | No | No | ref: Hospital |
| `role` | `String` | No | No | enum: patient, doctor, nurse, receptionist, lab_technician, pharmacist, billing_staff, hospital_admin... |
| `department` | `String` | No | No | — |
| `invitedBy` | `mongoose.Schema.Types.ObjectId` | No | No | ref: User |
| `status` | `String` | No | No | enum: active, suspended, inactive |
| `gender` | `String` | No | No | enum: Male, Female, Other |
| `bloodGroup` | `String` | No | No | — |
| `dateOfBirth` | `Date` | No | No | — |
| `clinicName` | `String` | No | No | — |
| `specialization` | `String` | No | No | — |
| `qualifications` | `String` | No | No | — |
| `medicalRegistrationNumber` | `String` | No | No | — |
| `profilePhoto` | `String` | No | No | — |
| `languagesSpoken` | `[String]` | No | No | — |
| `experienceYears` | `Number` | No | No | — |
| `consultationFee` | `Number` | No | No | — |
| `workingHours` | `String` | Yes | No | enum: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday |
| `verificationStatus` | `String` | No | No | enum: not_submitted, pending, verified, rejected |
| `verificationReview` | `mongoose.Schema.Types.ObjectId` | No | No | ref: User |
| `resetPasswordToken` | `String` | No | No | — |
| `resetPasswordExpires` | `Date` | No | No | — |
| `tokenVersion` | `Number` | No | No | — |
| `twoFactorEnabled` | `Boolean` | No | No | — |
| `twoFactorSecret` | `String` | No | No | — |
| `twoFactorRecoveryCodes` | `[` | Yes | No | — |
| `notificationPreferences` | `Boolean` | No | No | — |
