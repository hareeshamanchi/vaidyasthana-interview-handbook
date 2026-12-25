# Security Analysis (Source-Code Verified)

> **Honesty note:** No claim of HIPAA, GDPR, SOC 2, or ISO 27001 compliance is made. Vaidyasthana is a prototype/academic platform demonstrating strong security patterns alongside concrete hardening gaps documented below.

## Implemented Security Controls
| Control | Exact Location | Notes |
|---|---|---|
| Password Hashing | `src/controllers/authController.js`, `hospitalAdminController.js`, `bootstrap_superadmin.js` | `bcryptjs` with salt cost factor 10. |
| JWT Auth + Live DB Check | `src/middleware/authMiddleware.js` | Verifies JWT signature, then queries `User` for live `role`, `status`, `tokenVersion`, `hospitalId`. |
| Instant Session Revocation | `User.js` (`tokenVersion`) + `authMiddleware.js` | Incrementing `tokenVersion` rejects all old JWTs with `401 SESSION_REVOKED`. |
| Central RBAC Matrix | `src/config/permissions.js` | 10 role keys mapped to explicit `PERMISSIONS` (deny-by-default). Prevents Hospital Admins from assigning `superadmin`/`hospital_admin`. |
| Multi-Tenant Isolation | `hospitalAdminController.js`, `hospitalController.js`, `authMiddleware.js` | Uses server-verified `req.user.hospitalId`; ignores client-supplied `hospitalId` for authorization. |
| Single-Use Hashed Tokens | `HospitalInvitation.js`, `User.js` | Stores SHA-256 hashes of invitation and password reset tokens with expiry. |
| Custom RFC 6238 TOTP 2FA | `src/services/twoFactorService.js` | HMAC-SHA1, Base32, ±30s drift, `crypto.timingSafeEqual`, hashed recovery codes (`select: false`). |
| Phone OTP Hardening | `src/services/phoneOtpService.js`, `PhoneOtp.js` | Salted SHA-256 hash, 5-min TTL index, 3 requests/15 min, max 5 attempts. |
| Clinical Vault Access Control | `src/services/clinicalAuthorizationService.js` | Doctors need an appointment relationship before accessing patient reports. |
| Private Cloud Storage + SAS | `src/config/azureStorage.js`, `uploadController.js` | Private container, time-limited signed read URLs; no raw Azure key sent to frontend. |
| Audit Log Redaction | `src/services/auditService.js` | Strips `password`, `token`, `jwt`, `authorization`, `secret`, `cookie`, `apiKey`, `ocrText`, `aiAnalysis`. |
| Encrypted OAuth Refresh Tokens | `src/models/EmailIntegration.js`, `gmailOAuthService.js` | AES-GCM (`encryptedRefreshToken`, `iv`, `tag`). |
| Proxy-Aware IP Extraction | `src/app.js` (`trust proxy: 1`), `auditService.js` | Reads client IP behind Render/Cloudflare. |

## Honest Weaknesses & Hardening Recommendations
| Severity | Finding | Exact File | Recommended Fix |
|---|---|---|---|
| **High** | Permissive CORS fallback (`callback(null, true)` for all origins) | `src/app.js:64`, `src/config/socket.js:9` | Reject unknown origins in production using explicit env allowlist. |
| **High** | Hardcoded fallback JWT secret if `JWT_SECRET` is unset | `src/middleware/authMiddleware.js:27`, `authController.js:200`, `socket.js:32` | Fail fast on startup when `NODE_ENV === "production"` and `JWT_SECRET` is missing. |
| **High** | Hardcoded fallback VAPID keypair in source | `src/services/pushNotificationService.js:10-13` | Remove hardcoded private key, require env vars, and **rotate the VAPID keypair**. |
| **Medium** | `protect()` fails open to JWT claims on transient DB lookup errors | `src/middleware/authMiddleware.js:107-109` | Return `503 Service Unavailable` on DB failure in production so revoked users cannot slip through. |
| **Medium** | In-memory rate limiters (`Map`) reset on restart & don't share across replicas | `authController.js`, `phoneOtpService.js` | Move rate limits to Redis (`rate-limit-redis` / sliding window). |
| **Medium** | No Multer `fileFilter`; buffers up to 25 MB in RAM before controller MIME check | `src/routes/uploadRoutes.js` | Add Multer `fileFilter`, inspect magic bytes (`%PDF-`, PNG signature), and consider direct-to-blob uploads. |
| **Medium** | `errorHandler.js` returns raw `err.message` on 500 errors | `src/middleware/errorHandler.js:62` | Return generic message on unexpected 500s in production; log full error server-side. |
| **Medium** | Public `meet.jit.si` used for video consultations | `src/pages/VideoConsultation.js` | Use self-hosted Jitsi or JaaS with server-signed room JWTs for real healthcare privacy. |
| **Low** | `socket.js` joins only `role === "admin"` (not `"superadmin"`) to `admins` room | `src/config/socket.js:51` | Check `userRole === "admin" || userRole === "superadmin"`. |
| **Low** | No `helmet` HTTP security headers middleware | `src/app.js` | Add `helmet()` (CSP, HSTS, X-Content-Type-Options: nosniff). |
| **Low** | `localStorage` JWT storage is readable if an XSS flaw occurs | `src/context/AuthContext.js` | Consider HttpOnly + Secure + SameSite cookies with CSRF protection. |
