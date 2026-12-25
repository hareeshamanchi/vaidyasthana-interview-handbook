# Quick Revision Glossary & Comparisons

## Core Terms
| Term | Category | Definition |
|---|---|---|
| **REST API** | API | Architectural style using HTTP methods (GET, POST, PUT, PATCH, DELETE) and stateless JSON endpoints to expose backend resources. |
| **JWT (JSON Web Token)** | Security | Signed three-part token (header.payload.signature) used to verify user identity statelessly across requests. In Vaidyasthana it embeds id, role, email, tokenVersion, and hospitalId. |
| **bcrypt** | Security | Slow, salted adaptive password hashing function (cost factor 10 in Vaidyasthana) designed to resist brute-force and rainbow-table attacks. |
| **RBAC (Role-Based Access Control)** | Security | Authorization model that grants permissions based on a user’s assigned role instead of per-user rules. Implemented centrally in src/config/permissions.js. |
| **Multi-Tenancy** | Architecture | SaaS architecture where one shared application and database safely serve multiple independent organizations (hospitals), logically separated by hospitalId. |
| **Tenant Isolation** | Security | Guaranteeing that users of Hospital A can never read, edit, or delete data belonging to Hospital B — enforced server-side from JWT/DB, never trusted from client body. |
| **tokenVersion** | Security | Integer field on the User model embedded inside JWTs. Incrementing it immediately invalidates every older active session across all devices. |
| **SAS Token (Shared Access Signature)** | Cloud | Short-lived, cryptographically signed Azure Storage URL granting temporary read access to a private blob without exposing storage account keys. |
| **OCR (Optical Character Recognition)** | AI | Extracting machine-readable text, tables, and key-value pairs from scanned PDFs or images. Vaidyasthana uses Azure AI Document Intelligence prebuilt-layout. |
| **ODM (Object Data Modeling)** | Database | Library (Mongoose) mapping MongoDB JSON-like documents to JavaScript objects with schemas, validation, hooks, and populate() references. |
| **Index (MongoDB)** | Database | Sorted B-tree structure speeding up queries and enforcing constraints like unique emails or preventing duplicate active appointment slots. |
| **Partial Filter Expression** | Database | MongoDB unique index rule that applies only to matching documents (e.g. non-cancelled appointments), allowing rebooking of cancelled slots. |
| **TTL Index** | Database | Time-To-Live index that lets MongoDB automatically delete expired documents (used on PhoneOtp.expiresAt). |
| **CORS (Cross-Origin Resource Sharing)** | Security | Browser security header mechanism controlling which frontend origins may call a backend API across domains. |
| **Middleware** | Backend | Function in Express running between receiving a request and sending a response (req, res, next) — used for auth, CORS, parsing, uploads, and errors. |
| **Idempotency** | API | Property where repeating an operation has the same safe result without duplicating side effects — e.g., dedupKey on notifications and remindersSent on appointments. |
| **TOTP (RFC 6238)** | Security | Time-based One-Time Password (6-digit code rotating every 30s) used for 2FA. Implemented without extra libraries in src/services/twoFactorService.js. |
| **timingSafeEqual** | Security | Constant-time buffer comparison preventing timing side-channel attacks when comparing secrets/OTPs/TOTP codes. |
| **VAPID** | Notifications | Voluntary Application Server Identification keypair identifying an app server when sending Web Push notifications via browser push services. |
| **Service Worker** | Frontend | Background browser script (public/sw.js) that receives push events and shows native OS notifications even when the tab is closed. |
| **WebRTC** | Real-Time | Browser protocol for peer-to-peer encrypted audio/video streaming, used via Jitsi Meet on /consultation/:id. |
| **Socket.IO** | Real-Time | Real-time bidirectional event library built on WebSockets with automatic fallback, used for live appointment and notification pushes. |
| **Graceful Shutdown** | DevOps | Handling SIGINT/SIGTERM to close HTTP connections, stop background workers, and disconnect MongoDB cleanly before exiting. |
| **Reverse Proxy / trust proxy** | DevOps | Server (like Render) sitting in front of Node. Setting app.set("trust proxy", 1) lets Express read real client IPs from forwarded headers. |
| **Context API** | Frontend | React mechanism to share global state (AuthContext: user, token, login, logout) across components without prop drilling. |
| **SPA (Single Page Application)** | Frontend | Web app loading one index.html and updating views client-side via React Router without full browser page reloads. |
| **E.164** | API | International phone number format (+[country code][number], e.g. +919876543210), enforced in smsService.js. |
| **SHA-256** | Security | Cryptographic one-way hash used to store invitation tokens, password reset tokens, and salted phone OTPs instead of raw strings. |
| **Graceful Degradation** | Architecture | When an optional external service (Azure OpenAI, Ollama, SMS, WhatsApp) is unavailable or unconfigured, the app returns safe fallback data rather than crashing. |
| **Rate Limiting** | Security | Restricting how many attempts a client can make in a time window (e.g., 10 login attempts / 15 min, 3 OTPs / 15 min) to slow abuse. |
| **Response Time** | Performance | Total time from sending an HTTP request to receiving the full response back on the client. |
| **Latency** | Performance | Delay before a transfer begins (e.g., network round-trip time between India and US cloud region). |
| **Throughput** | Performance | Number of requests or operations a system can successfully complete per second. |
| **Concurrent Users** | Performance | Number of users actively interacting with the system at the same point in time. |

## Key Comparisons
| Concept A | Concept B | Difference |
|---|---|---|
| **Authentication (AuthN)** | **Authorization (AuthZ)** | AuthN verifies WHO you are (email + password → JWT). AuthZ verifies WHAT you can do (RBAC permission matrix + hospitalId scope). |
| **SQL (Relational)** | **MongoDB (NoSQL Document)** | SQL stores normalized tables with strict joins & ACID schemas. MongoDB stores flexible JSON-like documents great for nested OCR tables, meds arrays, and schedules. |
| **Session Cookies (Stateful)** | **JWT (Stateless)** | Stateful sessions store IDs on server/Redis. JWT signs claims inside the token — Vaidyasthana uses hybrid JWT + DB tokenVersion check so revocation still works. |
| **Hashing (bcrypt / SHA-256)** | **Encryption (AES-256)** | Hashing is one-way (verify only; used for passwords/tokens). Encryption is two-way with a key (used for Gmail OAuth refresh tokens and Azure storage at rest). |
| **PUT** | **PATCH** | PUT replaces a full resource representation; PATCH updates specific fields (e.g. PATCH /api/hospitals/:id/status updates only status). |
| **401 Unauthorized** | **403 Forbidden** | 401 means not logged in / invalid or expired token. 403 means authenticated, but lacking permission, wrong role, suspended, or wrong hospital tenant. |
| **WebSockets (Socket.IO)** | **REST Polling** | Polling repeatedly asks the server "anything new?". Socket.IO keeps one open connection so the server pushes events instantly. |
| **Web Push (VAPID)** | **In-App Notifications** | In-app works only when the page is open. Web Push delivers OS alerts via public/sw.js even when the tab is closed. |
| **Sync Processing** | **Async Background Jobs** | Sync holds the HTTP request open until finished. Async returns quickly and updates status (like upload report polling /api/reports/:id/status). |
| **Unit Test** | **Integration Test** | Unit tests isolate one function/rule with mocks (e.g. permissions.js). Integration tests verify multiple layers working together (controller + Mongoose + DB). |
