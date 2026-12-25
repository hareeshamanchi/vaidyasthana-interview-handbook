# Technology Stack (Verified from package.json)

> Versions below come directly from `vaidyasthana-node-backend/package.json` and `vaidyasthana-frontend/package.json`.

| Category | Technology | Version | Status | Why Used | Where Used | Alternatives |
|---|---|---|---|---|---|---|
| Frontend | **React** | `^19.1.0` | Implemented | Component-based SPA UI with Virtual DOM reconciliation and hooks. | `vaidyasthana-frontend/src/` | Vue, Angular, Svelte |
| Frontend | **React Router DOM** | `^7.5.1` | Implemented | Client-side routing for 22 Route definitions and dynamic URL params. | `src/App.js, Navbar.js` | TanStack Router, Next.js App Router |
| Frontend | **Framer Motion** | `^12.8.0` | Implemented | Smooth GPU-friendly UI animations (layoutId nav indicator, AnimatePresence menus) with reduced-motion support. | `src/components/Navbar.js, NotificationDropdown.js` | CSS Transitions, React Spring |
| Frontend | **React Icons** | `^5.5.0` | Implemented | Lightweight tree-shakable Feather/FontAwesome SVG icons. | `Components & pages` | lucide-react, Heroicons |
| Frontend | **Axios** | `^1.8.4` | Implemented | Central HTTP client with Bearer JWT interceptors and upload progress events. | `src/services/api.js` | fetch(), TanStack Query |
| Frontend | **Socket.IO Client** | `^4.8.4` | Implemented | Real-time live notification and appointment update listener. | `src/services/socket.js` | Native WebSocket, SSE |
| Frontend | **React Toastify** | `^11.0.5` | Installed (check usage per page) | Toast alert notifications. | `package.json` | Sonner, custom toast banner |
| Frontend | **Express (Frontend Deploy Server)** | `^4.21.2` | Implemented | Optional Node static server with SPA fallback /* → index.html. | `vaidyasthana-frontend/server.js` | Nginx, Render static rewrite (render.yaml) |
| Backend | **Node.js** | `v24.15.0 (local runtime)` | Implemented | Non-blocking event-driven JavaScript runtime sharing language with React. | `vaidyasthana-node-backend/` | Python (FastAPI), Java (Spring Boot), Go |
| Backend | **Express.js** | `^5.2.1` | Implemented | REST routing, middleware pipeline, native async error forwarding in v5. | `src/app.js, src/routes/` | Fastify, NestJS, Koa |
| Backend | **Multer** | `^2.2.0` | Implemented | Parses multipart/form-data file uploads into memory buffers (25 MB limit). | `src/routes/uploadRoutes.js` | Busboy, Formidable, direct-to-blob SAS upload |
| Backend | **PDFKit** | `^0.20.2` | Implemented | Streams branded A4 digital prescription PDFs directly to Express res. | `src/utils/prescriptionPdfGenerator.js` | Puppeteer, jsPDF, ReportLab |
| Backend | **cookie-parser** | `^1.4.7` | Implemented | Reads JWT from cookies as fallback alongside Authorization Bearer header. | `src/app.js, authMiddleware.js` | Manual Cookie header parsing |
| Backend | **cors** | `^2.8.5` | Implemented (needs hardening) | Enables cross-origin React → API requests (currently permissive in dev). | `src/app.js` | Strict env allowlist / same-origin reverse proxy |
| Backend | **dotenv** | `^17.4.2` | Implemented | Loads local .env config into process.env safely outside Git. | `server.js, scripts/` | Infisical, Azure Key Vault, Doppler |
| Backend | **uuid** | `^14.0.1` | Implemented | Generates collision-resistant blob paths for uploaded reports. | `src/controllers/uploadController.js` | crypto.randomUUID() |
| Database | **MongoDB Driver / Atlas** | `^7.3.0` | Implemented | Document DB fitting nested clinical records, schedules, OCR tables, and meds arrays. | `src/config/db.js` | PostgreSQL, MySQL |
| Database | **Mongoose ODM** | `^9.7.2` | Implemented | Schemas, validation, enums, refs/populate, hooks, and compound/TTL/partial indexes. | `src/models/ (18 models)` | Prisma (SQL), TypeORM, native driver |
| Auth & Security | **bcryptjs** | `^3.0.3` | Implemented | Salted slow adaptive password hashing (cost factor 10). | `authController.js, hospitalAdminController.js, bootstrap_superadmin.js` | argon2, native bcrypt |
| Auth & Security | **jsonwebtoken** | `^9.0.3` | Implemented | Signs & verifies JWTs embedding id, role, email, tokenVersion, hospitalId. | `authController.js, authMiddleware.js, socket.js` | PASETO, server-side Redis sessions |
| Auth & Security | **Custom RFC 6238 TOTP (Node crypto)** | `Built-in crypto` | Implemented | Zero-dependency 2FA (Base32 + HMAC-SHA1 + timingSafeEqual + ±30s window). | `src/services/twoFactorService.js` | speakeasy, otplib |
| Cloud & AI | **@azure/storage-blob** | `^12.33.0` | Implemented (requires env keys) | Private blob storage container with signed time-limited SAS URLs. | `src/config/azureStorage.js, uploadController.js` | AWS S3, Google Cloud Storage, Cloudflare R2 |
| Cloud & AI | **@azure/ai-form-recognizer** | `^5.1.0` | Implemented (requires env keys) | Azure AI Document Intelligence prebuilt-layout OCR & table extraction. | `src/services/documentIntelligenceService.js` | AWS Textract, Google Document AI, Tesseract |
| Cloud & AI | **openai** | `^6.45.0` | Implemented (requires Azure OpenAI keys) | Calls Azure OpenAI (default gpt-4 deployment) for JSON educational report summaries. | `src/services/aiAnalysisService.js, documentClassifier.js` | Gemini API, Anthropic Claude, self-hosted LLMs |
| Cloud & AI | **Ollama (HTTP localhost:11434)** | `Optional external` | Partially configured (optional) | Local Llama 3 nutrition plan synthesis with BMR/macro deterministic fallback. | `src/services/ollamaNutritionService.js` | Cloud LLM API |
| Notifications | **googleapis (Gmail OAuth 2.0)** | `^186.0.0` | Implemented (requires OAuth setup) | HTTPS outbound email via Gmail API bypassing blocked SMTP ports on Render. | `src/services/gmailOAuthService.js, emailService.js` | SendGrid, AWS SES, Postmark |
| Notifications | **resend** | `^6.34.1` | Implemented (requires RESEND_API_KEY) | HTTPS transactional email API (tier 2 fallback after Gmail OAuth). | `src/services/emailService.js` | Postmark, Brevo, SendGrid |
| Notifications | **nodemailer** | `^10.1.1` | Implemented (tier 3 SMTP) | SMTP relay fallback for local dev or custom mail relays. | `src/services/emailService.js` | Resend / Gmail API |
| Notifications | **socket.io** | `^4.8.4` | Implemented | Real-time room-scoped notifications & appointment status updates. | `src/config/socket.js` | SSE, Pusher, Ably |
| Notifications | **web-push** | `^3.6.7` | Implemented (hardcoded fallback keys need removal) | VAPID browser push delivery to public/sw.js for background reminders. | `src/services/pushNotificationService.js` | Firebase Cloud Messaging, OneSignal |
| Notifications | **SMS (Twilio/Generic via fetch)** | `Built-in fetch()` | Optional / Unconfigured | Zero-SDK SMS sender with E.164 normalization; skipped if credentials missing. | `src/services/smsService.js` | Twilio SDK, AWS SNS, MSG91 |
| Notifications | **WhatsApp Cloud API (via fetch)** | `Built-in fetch()` | Optional / Unconfigured | Zero-SDK Meta Graph v19.0 WhatsApp sender; skipped if credentials missing. | `src/services/whatsAppService.js` | Twilio WhatsApp, Gupshup |
| Testing & Dev | **Node Test Runner (node:test)** | `Built-in Node 24` | Implemented | 24 backend test suites with zero extra testing dependency. | `vaidyasthana-node-backend/tests/` | Jest, Mocha, Vitest |
| Testing & Dev | **Jest + React Testing Library** | `^16.3.0` | Implemented | 22 frontend component, page, and utility test suites via CRA react-scripts. | `vaidyasthana-frontend/src/**/*.test.js` | Vitest, Playwright |
| Testing & Dev | **nodemon** | `^3.1.14` | Dev Dependency | Auto-restarts Node server on file changes during local development. | `npm run dev` | node --watch |
