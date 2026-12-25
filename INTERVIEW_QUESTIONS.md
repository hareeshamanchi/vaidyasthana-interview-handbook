# Technical Interview Questions (162 Questions)

## Beginner (36)

### Q001 [Node/Express] What is Node.js and why does Vaidyasthana use it?
- **Simple Answer:** Node.js lets you run JavaScript on the server using the V8 engine with non-blocking asynchronous I/O.
- **Detailed Answer:** Because it uses an event loop instead of spawning one heavy thread per request, Node.js handles concurrent REST calls, file uploads, and Socket.IO connections efficiently. Using JavaScript across both backend and frontend also reduces context switching.
- **Vaidyasthana Example:** Vaidyasthana’s API server boots in server.js using Node.js and serves REST endpoints, Socket.IO, and 4 background workers.
- **Source Reference:** `vaidyasthana-node-backend/server.js`
- **Follow-Up Question:** How is Node.js different from multi-threaded servers like Java Spring?

### Q002 [Node/Express] What is Express.js?
- **Simple Answer:** Express.js is a minimal web framework for Node.js that simplifies routing, middleware, and HTTP request/response handling.
- **Detailed Answer:** Without Express, you would manually parse URLs, headers, JSON bodies, and methods using Node’s raw http module. Express 5 (^5.2.1) adds structured routers, middleware chaining, and centralized error handling.
- **Vaidyasthana Example:** src/app.js configures CORS, cookie-parser, express.json({ limit: "15mb" }), 20 route mounts, a 404 handler, and errorHandler.
- **Source Reference:** `vaidyasthana-node-backend/src/app.js`
- **Follow-Up Question:** What happens when a request matches no Express route?

### Q003 [Node/Express] What is a REST API?
- **Simple Answer:** A REST API exposes backend resources over HTTP using standard methods like GET, POST, PUT, PATCH, and DELETE.
- **Detailed Answer:** REST is stateless: every request carries the information needed to process it (such as a JWT token) and typically exchanges JSON data with clear HTTP status codes (200, 201, 400, 401, 403, 404, 500).
- **Vaidyasthana Example:** Appointment APIs expose GET /api/appointments, POST /api/appointments, PUT /api/appointments/:id, and DELETE /api/appointments/:id.
- **Source Reference:** `vaidyasthana-node-backend/src/routes/appointmentRoutes.js`
- **Follow-Up Question:** What makes an API truly stateless?

### Q004 [Node/Express] What is the difference between GET and POST?
- **Simple Answer:** GET reads data without changing server state, while POST sends data to create a resource or trigger an action.
- **Detailed Answer:** GET parameters go in the URL query string and responses can be cached. POST carries a request body (JSON or multipart FormData) and is not idempotent by default.
- **Vaidyasthana Example:** GET /api/appointments/slots fetches available time slots; POST /api/appointments creates a new appointment.
- **Source Reference:** `vaidyasthana-node-backend/src/routes/appointmentRoutes.js`
- **Follow-Up Question:** When would you use POST instead of GET for reading sensitive data?

### Q005 [Node/Express] What is the difference between PUT and PATCH?
- **Simple Answer:** PUT replaces an entire resource, while PATCH updates only specific fields.
- **Detailed Answer:** In REST semantics, PUT expects the full updated representation (idempotent), whereas PATCH sends a partial change document (like changing just status).
- **Vaidyasthana Example:** PATCH /api/hospitals/:id/status updates only hospital status; PUT /api/hospitals/:id/subscription updates subscription details.
- **Source Reference:** `vaidyasthana-node-backend/src/routes/hospitalRoutes.js`
- **Follow-Up Question:** Are PUT and PATCH always strictly enforced in Express?

### Q006 [Node/Express] What is middleware in Express?
- **Simple Answer:** Middleware is a function with (req, res, next) that runs between receiving a request and sending the final response.
- **Detailed Answer:** Middleware can inspect, modify, log, authenticate, parse, or reject a request before it reaches the route controller. Calling next() passes control onward; calling next(err) jumps to the error handler.
- **Vaidyasthana Example:** protect, authorizeRoles, requirePlatformOwner, upload.array("file"), cors(), and errorHandler are all Express middleware.
- **Source Reference:** `vaidyasthana-node-backend/src/middleware/authMiddleware.js`
- **Follow-Up Question:** Why does the order of app.use() calls matter?

### Q007 [Node/Express] What are common HTTP status codes used in your API?
- **Simple Answer:** 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests, 500 Server Error, 503 Unavailable.
- **Detailed Answer:** 2xx signals success, 4xx signals client issues (validation, missing/bad auth, forbidden role, missing resource, rate limit), and 5xx signals server or dependency failures.
- **Vaidyasthana Example:** loginUser returns 401 on wrong password, 403 on suspended account, 429 on rate limit, and 503 if MongoDB is disconnected.
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/authController.js`
- **Follow-Up Question:** What is the difference between 401 and 403?

### Q008 [Node/Express] What is JSON and why do APIs use it?
- **Simple Answer:** JSON (JavaScript Object Notation) is a lightweight, human-readable text format for exchanging structured data.
- **Detailed Answer:** It maps directly to JavaScript objects and arrays, is supported natively in every language, and is far less verbose than XML.
- **Vaidyasthana Example:** All Vaidyasthana API responses return JSON like { success: true, message, ... } (except PDF streams from PDFKit).
- **Source Reference:** `vaidyasthana-node-backend/src/app.js`
- **Follow-Up Question:** When would an API return something other than JSON?

### Q009 [Node/Express] What is package.json and package-lock.json?
- **Simple Answer:** package.json lists project metadata, scripts, and dependency version ranges; package-lock.json locks exact installed versions.
- **Detailed Answer:** Locking exact versions (and integrity hashes) ensures every developer and Render build installs the same dependency tree, avoiding "works on my machine" issues.
- **Vaidyasthana Example:** Backend runs "node server.js" via npm start and "node --test tests/*.test.js" via npm test.
- **Source Reference:** `vaidyasthana-node-backend/package.json`
- **Follow-Up Question:** Should package-lock.json be committed to Git?

### Q010 [Node/Express] What are environment variables and why use dotenv?
- **Simple Answer:** Environment variables store configuration and secrets outside source code; dotenv loads them from a local .env file into process.env.
- **Detailed Answer:** Secrets like database URIs, JWT secrets, and Azure API keys must never be committed to Git. In production (Render), env vars are injected directly by the host dashboard.
- **Vaidyasthana Example:** .env.example documents variable names safely, while .env is gitignored and read by require("dotenv").config() in server.js.
- **Source Reference:** `vaidyasthana-node-backend/.env.example`
- **Follow-Up Question:** What happens if you commit .env to a public GitHub repo?

### Q011 [Node/Express] What is async/await in JavaScript?
- **Simple Answer:** async/await is cleaner syntax over Promises for writing asynchronous code that reads top-to-bottom.
- **Detailed Answer:** An async function always returns a Promise, and await pauses execution inside that function until the Promise settles without blocking the Node.js event loop.
- **Vaidyasthana Example:** Controllers use async/await with try/catch when querying MongoDB, hashing passwords with bcrypt, or calling Azure APIs.
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/authController.js`
- **Follow-Up Question:** How do you handle errors when using async/await?

### Q012 [Node/Express] What is the difference between synchronous and asynchronous code?
- **Simple Answer:** Synchronous code blocks until each step finishes; asynchronous code starts long I/O tasks and continues handling other work.
- **Detailed Answer:** Blocking I/O (like fs.readFileSync on every request) stalls the single-threaded event loop for all users. Async I/O keeps the server responsive under load.
- **Vaidyasthana Example:** db.js, emailService.js, and uploadController.js use async calls so slow cloud calls do not freeze other API routes.
- **Source Reference:** `vaidyasthana-node-backend/src/config/db.js`
- **Follow-Up Question:** Can async/await run two independent DB queries in parallel?

### Q013 [React/Frontend] What is React and why is it used here?
- **Simple Answer:** React is a component-based JavaScript library for building interactive user interfaces efficiently.
- **Detailed Answer:** React manages UI declaratively from state and updates only changed DOM parts through reconciliation (Virtual DOM). Vaidyasthana uses React 19.1.0.
- **Vaidyasthana Example:** Pages like PatientDashboard, DoctorDashboard, HospitalAdminDashboard, and AdminDashboard compose reusable components like Navbar and modals.
- **Source Reference:** `vaidyasthana-frontend/src/App.js`
- **Follow-Up Question:** What is the difference between React and plain HTML/JS?

### Q014 [React/Frontend] What is JSX?
- **Simple Answer:** JSX lets you write HTML-like syntax inside JavaScript files, which compiles to React.createElement / jsx() calls.
- **Detailed Answer:** JSX keeps markup and UI logic close together and automatically escapes interpolated values to help prevent basic XSS.
- **Vaidyasthana Example:** Home.js renders semantic sections, icons, and conditional upload cards directly in JSX.
- **Source Reference:** `vaidyasthana-frontend/src/components/Home.js`
- **Follow-Up Question:** Why do we use className instead of class in JSX?

### Q015 [React/Frontend] What is the difference between props and state?
- **Simple Answer:** Props are read-only inputs passed from parent to child; state is mutable data owned and updated by a component.
- **Detailed Answer:** Changing either props or state triggers a re-render. Props enable reusable components; state tracks dynamic UI like open modals, form inputs, and fetched data.
- **Vaidyasthana Example:** UploadProgressCard receives files, currentStage, and onRetry as props, while Home manages isUploading and uploadProgress as state.
- **Source Reference:** `vaidyasthana-frontend/src/components/UploadProgressCard.js`
- **Follow-Up Question:** Can a child component directly mutate a prop?

### Q016 [React/Frontend] What does the useState hook do?
- **Simple Answer:** useState adds reactive local state to a functional React component, returning [value, setValue].
- **Detailed Answer:** Calling setValue schedules a re-render with the new state. State updates may be batched and can take a functional updater (prev => ...).
- **Vaidyasthana Example:** Navbar uses useState for isMobileMenuOpen, isMoreOpen, isProfileOpen, isScrolled, and authModalType.
- **Source Reference:** `vaidyasthana-frontend/src/components/Navbar.js`
- **Follow-Up Question:** Why should you never mutate a state array or object directly?

### Q017 [React/Frontend] What does the useEffect hook do?
- **Simple Answer:** useEffect runs side effects in a component — like fetching data, event listeners, timers, or socket subscriptions.
- **Detailed Answer:** Its dependency array controls when it re-runs: [] runs once on mount, [id] runs when id changes, and returning a cleanup function prevents memory leaks.
- **Vaidyasthana Example:** Navbar uses useEffect for the scroll listener, route-change menu closing, click-outside handling, and body scroll lock.
- **Source Reference:** `vaidyasthana-frontend/src/components/Navbar.js`
- **Follow-Up Question:** What happens if you omit the dependency array in useEffect?

### Q018 [React/Frontend] What is a Single Page Application (SPA)?
- **Simple Answer:** An SPA loads a single HTML file and dynamically swaps views in JavaScript without full page reloads.
- **Detailed Answer:** Fast navigation and smooth transitions come from client-side routing, though servers need a fallback rewrite returning index.html on deep links.
- **Vaidyasthana Example:** vaidyasthana-frontend/render.yaml rewrites /* to /index.html, and server.js does the same SPA fallback for Express static serving.
- **Source Reference:** `vaidyasthana-frontend/render.yaml`
- **Follow-Up Question:** What happens on refresh of /dashboard without SPA fallback?

### Q019 [React/Frontend] What is React Router?
- **Simple Answer:** React Router maps browser URLs to React components on the client side.
- **Detailed Answer:** Vaidyasthana uses react-router-dom ^7.5.1 with BrowserRouter, Routes, Route, Link, useNavigate, useLocation, and useSearchParams.
- **Vaidyasthana Example:** src/App.js defines 22 Route entries including /dashboard, /doctor-dashboard, /admin, /hospital-admin, /consultation/:id, and /reset-password/:token.
- **Source Reference:** `vaidyasthana-frontend/src/App.js`
- **Follow-Up Question:** Why use <Link> instead of <a href> for internal routes?

### Q020 [React/Frontend] What is conditional rendering in React?
- **Simple Answer:** Conditional rendering shows or hides UI elements based on state, props, or user role.
- **Detailed Answer:** Common patterns include ternary (cond ? A : B), logical AND (cond && <El />), and early returns for loading/error states.
- **Vaidyasthana Example:** Navbar renders patient, doctor, hospital_admin, admin, or guest links based on AuthContext user.role.
- **Source Reference:** `vaidyasthana-frontend/src/components/Navbar.js`
- **Follow-Up Question:** What pitfall can happen with count && <Badge /> when count is 0?

### Q021 [React/Frontend] Why do list items in React need a unique key prop?
- **Simple Answer:** Keys help React identify which items changed, were added, or removed during reconciliation.
- **Detailed Answer:** Using a stable database ID like _id avoids buggy DOM reuse or lost input focus that array indexes can cause when items are reordered or deleted.
- **Vaidyasthana Example:** NotificationDropdown renders notifications using key={notif._id}.
- **Source Reference:** `vaidyasthana-frontend/src/components/NotificationDropdown.js`
- **Follow-Up Question:** When is using the array index as a key acceptable?

### Q022 [React/Frontend] What is a controlled form input?
- **Simple Answer:** A controlled input stores its current value in React state and updates it via an onChange handler.
- **Detailed Answer:** Because React state is the single source of truth, validation, formatting, resetting, and disabling submit buttons become predictable.
- **Vaidyasthana Example:** AuthModal controls email, password, name, phoneNumber, and role inputs via formData state and handleChange.
- **Source Reference:** `vaidyasthana-frontend/src/components/AuthModal.js`
- **Follow-Up Question:** What is the alternative to controlled inputs?

### Q023 [React/Frontend] What is Axios and how does it compare to fetch()?
- **Simple Answer:** Axios is a promise-based HTTP client with built-in JSON parsing, interceptors, baseURL config, and upload progress events.
- **Detailed Answer:** Unlike basic fetch(), Axios automatically rejects on HTTP 4xx/5xx errors and exposes onUploadProgress cleanly for file uploads.
- **Vaidyasthana Example:** src/services/api.js creates an Axios instance with baseURL, timeout/credentials, and an interceptor attaching Bearer JWT tokens.
- **Source Reference:** `vaidyasthana-frontend/src/services/api.js`
- **Follow-Up Question:** How does Vaidyasthana handle file upload progress bars?

### Q024 [MongoDB/Mongoose] What is MongoDB?
- **Simple Answer:** MongoDB is a document-oriented NoSQL database that stores records as flexible BSON (binary JSON) documents.
- **Detailed Answer:** Related data can be embedded as nested objects/arrays inside a single document, reducing expensive joins for read-heavy nested entities like reports and prescriptions.
- **Vaidyasthana Example:** Vaidyasthana connects to MongoDB Atlas via src/config/db.js and stores 18 collections including users, hospitals, appointments, and reports.
- **Source Reference:** `vaidyasthana-node-backend/src/config/db.js`
- **Follow-Up Question:** When would you still choose PostgreSQL over MongoDB?

### Q025 [MongoDB/Mongoose] What is Mongoose?
- **Simple Answer:** Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js that adds schemas, validation, middleware, and relationships.
- **Detailed Answer:** MongoDB itself is schemaless; Mongoose (^9.7.2) enforces application-level structure, types, enums, defaults, required checks, and helper methods.
- **Vaidyasthana Example:** All 18 models live in vaidyasthana-node-backend/src/models/ and define schemas, refs, and compound indexes.
- **Source Reference:** `vaidyasthana-node-backend/src/models/User.js`
- **Follow-Up Question:** Does Mongoose schema validation stop someone writing invalid data directly in Atlas?

### Q026 [MongoDB/Mongoose] What are collections and documents in MongoDB?
- **Simple Answer:** A collection is like a SQL table, and a document is a single JSON/BSON record inside it (like a SQL row).
- **Detailed Answer:** Every document automatically gets a unique _id (typically a 12-byte ObjectId). Mongoose pluralizes model names by default (User → users).
- **Vaidyasthana Example:** Each hospital is one document in hospitals; each staff/patient account is one document in users.
- **Source Reference:** `vaidyasthana-node-backend/src/models/Hospital.js`
- **Follow-Up Question:** What information is encoded inside a MongoDB ObjectId?

### Q027 [MongoDB/Mongoose] What does CRUD stand for in databases?
- **Simple Answer:** Create, Read, Update, Delete — the four fundamental data operations.
- **Detailed Answer:** In Mongoose: create()/save(), find()/findById()/findOne(), findByIdAndUpdate()/save(), and findByIdAndDelete()/deleteOne().
- **Vaidyasthana Example:** Insurance CRUD endpoints map POST/GET/PUT/DELETE /api/insurance to Mongoose operations.
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/insuranceController.js`
- **Follow-Up Question:** Why does Vaidyasthana avoid hard-deleting hospitals?

### Q028 [MongoDB/Mongoose] What is the difference between embedding and referencing in MongoDB?
- **Simple Answer:** Embedding nests sub-objects inside a document; referencing stores another document’s ObjectId and joins via populate().
- **Detailed Answer:** Embed data that belongs strictly to one parent and is always read together (e.g., medications inside Prescription, breaks inside workingHours). Reference shared/unbounded entities (hospitalId, doctorId, patientId).
- **Vaidyasthana Example:** Prescription embeds medications[] and vitals{}, while referencing patientId, doctorId, hospitalId, and appointmentId.
- **Source Reference:** `vaidyasthana-node-backend/src/models/Prescription.js`
- **Follow-Up Question:** What happens if an embedded array grows without bound (e.g. audit logs)?

### Q029 [Auth/Security] What is the difference between authentication and authorization?
- **Simple Answer:** Authentication confirms who you are; authorization confirms what you are allowed to do.
- **Detailed Answer:** Authentication runs first (login/JWT verification → 401 on failure). Authorization runs next (RBAC role/permission/tenant checks → 403 on failure).
- **Vaidyasthana Example:** protect handles authentication; authorizeRoles, requirePlatformOwner, requireHospitalAdmin, and requirePermission handle authorization.
- **Source Reference:** `vaidyasthana-node-backend/src/middleware/authMiddleware.js`
- **Follow-Up Question:** Give an example of a 401 vs 403 in Vaidyasthana.

### Q030 [Auth/Security] What is JWT (JSON Web Token)?
- **Simple Answer:** A JWT is a digitally signed compact token made of three Base64URL parts: Header, Payload, and Signature.
- **Detailed Answer:** Anyone can decode the payload, so never store passwords or secrets inside it! The signature ensures nobody can tamper with claims like role or hospitalId without knowing JWT_SECRET.
- **Vaidyasthana Example:** generateToken in authController.js signs { id, role, name, email, tokenVersion, hospitalId } with JWT_EXPIRES_IN (default 7d).
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/authController.js`
- **Follow-Up Question:** Is a JWT encrypted by default?

### Q031 [Auth/Security] Why do we hash passwords with bcrypt instead of storing plain text or encrypting them?
- **Simple Answer:** Hashing is one-way so even if the database leaks, attackers cannot decrypt passwords. bcrypt is intentionally slow and salted.
- **Detailed Answer:** A random per-user salt defeats rainbow tables, and the cost factor (10 rounds) slows brute-force guessing significantly compared to fast hashes like SHA-256 or MD5.
- **Vaidyasthana Example:** authController.js and bootstrap_superadmin.js hash with bcryptjs (salt 10) and verify with bcrypt.compare().
- **Source Reference:** `vaidyasthana-node-backend/scripts/bootstrap_superadmin.js`
- **Follow-Up Question:** Why shouldn’t you use plain SHA-256 for passwords?

### Q032 [Auth/Security] What is CORS and why does a React + Express app need it?
- **Simple Answer:** CORS (Cross-Origin Resource Sharing) is a browser security rule controlling whether one origin (port 3000) can call an API on another origin (port 5000 or Render).
- **Detailed Answer:** The backend sends Access-Control-Allow-Origin headers (and credentials headers when needed). Note: CORS only restricts browsers — curl/Postman ignore it.
- **Vaidyasthana Example:** src/app.js configures cors() with credentials: true, methods, and allowedHeaders (currently permissive — flagged as a security hardening item).
- **Source Reference:** `vaidyasthana-node-backend/src/app.js`
- **Follow-Up Question:** Does CORS protect your API from Postman or scripts?

### Q033 [Cloud/Azure/AI] What is cloud object storage (Azure Blob Storage)?
- **Simple Answer:** Object storage saves unstructured binary files (PDFs, images, scans) as blobs in containers rather than inside MongoDB.
- **Detailed Answer:** Keeping large files out of MongoDB avoids bloating the database, lowers backup sizes, and improves query performance. MongoDB stores only metadata and the blobPath.
- **Vaidyasthana Example:** src/config/azureStorage.js initializes BlobServiceClient for the private "medical-reports" container.
- **Source Reference:** `vaidyasthana-node-backend/src/config/azureStorage.js`
- **Follow-Up Question:** Why not store uploaded PDFs as base64 directly inside MongoDB?

### Q034 [Cloud/Azure/AI] What is OCR?
- **Simple Answer:** OCR (Optical Character Recognition) converts text inside scanned documents or images into machine-readable text.
- **Detailed Answer:** Modern AI OCR goes further by detecting layout, reading order, tables, and key-value pairs — essential for lab reports with columns of values and reference ranges.
- **Vaidyasthana Example:** documentIntelligenceService.js calls Azure AI Document Intelligence with the "prebuilt-layout" model.
- **Source Reference:** `vaidyasthana-node-backend/src/services/documentIntelligenceService.js`
- **Follow-Up Question:** What affects OCR accuracy on phone-captured medical reports?

### Q035 [Testing/Debugging] What is Git and why use feature branches?
- **Simple Answer:** Git tracks code history; branches let you isolate new work (like feat/premium-navbar) without breaking main.
- **Detailed Answer:** Using separate branches enables safe testing, code reviews, easy rollback, and clean commit history per feature.
- **Vaidyasthana Example:** Vaidyasthana has main plus feat/premium-navbar for the isolated navbar redesign.
- **Source Reference:** `vaidyasthana-frontend`
- **Follow-Up Question:** What is the difference between git merge and git rebase?

### Q036 [Testing/Debugging] What is the difference between a unit test and an integration test?
- **Simple Answer:** A unit test checks one function or component in isolation; an integration test checks multiple parts working together.
- **Detailed Answer:** Unit tests are fast and pinpoint exact logic bugs. Integration tests catch wiring issues between routes, controllers, schemas, and databases.
- **Vaidyasthana Example:** tests/multi_hospital_saas.test.js checks permission helpers (unit) and controller flows (mocked integration).
- **Source Reference:** `vaidyasthana-node-backend/tests/multi_hospital_saas.test.js`
- **Follow-Up Question:** Which runs faster in CI pipelines and why?

## Intermediate (36)

### Q037 [Node/Express] How does centralized error handling work in Express?
- **Simple Answer:** Error-handling middleware has four parameters (err, req, res, next) and must be registered after all routes.
- **Detailed Answer:** Any error passed to next(err) — or thrown from an async route handler in Express 5 — skips normal middleware and hits errorHandler.js for consistent JSON formatting.
- **Vaidyasthana Example:** src/middleware/errorHandler.js handles MulterError (LIMIT_FILE_SIZE 25 MB), Mongoose ValidationError, duplicate key 11000, CastError, and JWT errors.
- **Source Reference:** `vaidyasthana-node-backend/src/middleware/errorHandler.js`
- **Follow-Up Question:** Why does Express 5 improve async error handling over Express 4?

### Q038 [Node/Express] Why did you use Express 5.2.1 and what should you watch for?
- **Simple Answer:** Express 5 automatically forwards rejected promises from async handlers to error middleware, removing boilerplate try/catch wrappers.
- **Detailed Answer:** It also tightened path-to-regexp wildcard syntax (note: frontend’s server.js uses Express 4 while backend uses Express 5).
- **Vaidyasthana Example:** vaidyasthana-node-backend/package.json specifies "express": "^5.2.1".
- **Source Reference:** `vaidyasthana-node-backend/src/app.js`
- **Follow-Up Question:** What breaks if you copy an Express 4 "*" wildcard route blindly into Express 5?

### Q039 [Node/Express] Why separate routes, controllers, services, and models?
- **Simple Answer:** Separation of concerns keeps each layer focused, readable, testable, and easy to swap without rewriting unrelated code.
- **Detailed Answer:** Routes declare URIs + middleware; controllers translate HTTP req/res; services hold reusable business logic (email, SMS, OCR, availability, auth checks); models define data schemas and indexes.
- **Vaidyasthana Example:** notificationRoutes.js → notificationController.js → notificationService.js → Notification.js.
- **Source Reference:** `vaidyasthana-node-backend/src/services/notificationService.js`
- **Follow-Up Question:** When is logic better in a service than inside a controller?

### Q040 [Node/Express] What does app.set("trust proxy", 1) do in Express?
- **Simple Answer:** It tells Express to trust one reverse proxy hop (like Render or Cloudflare) so req.ip and req.protocol reflect the real client.
- **Detailed Answer:** Without trust proxy, behind Render every request appears to come from the proxy’s internal IP — breaking IP-based audit logs and rate limiting.
- **Vaidyasthana Example:** src/app.js reads TRUST_PROXY or defaults to 1; auditService.extractIpAddress also checks Cloudflare/X-Forwarded-For headers.
- **Source Reference:** `vaidyasthana-node-backend/src/app.js`
- **Follow-Up Question:** What risk exists if you blindly trust X-Forwarded-For without configuring trust proxy properly?

### Q041 [Node/Express] How does graceful shutdown work in server.js?
- **Simple Answer:** The server listens for SIGINT/SIGTERM, stops accepting new connections, stops background workers, disconnects MongoDB, and exits cleanly.
- **Detailed Answer:** On cloud platforms like Render, deploys send SIGTERM before stopping a container. A 10-second fallback timer forces exit if cleanup hangs.
- **Vaidyasthana Example:** server.js stops all 4 setInterval workers and calls disconnectDB() before process.exit(0).
- **Source Reference:** `vaidyasthana-node-backend/server.js`
- **Follow-Up Question:** What happens to in-flight HTTP requests during an abrupt kill -9?

### Q042 [Node/Express] How does Multer memoryStorage work and what is its trade-off?
- **Simple Answer:** Multer parses multipart/form-data and keeps uploaded file bytes in RAM as req.file.buffer instead of writing temp files to disk.
- **Detailed Answer:** It is fast and works well on ephemeral Render containers before streaming directly to Azure Blob Storage. Trade-off: large concurrent uploads consume RAM quickly.
- **Vaidyasthana Example:** uploadRoutes.js sets memoryStorage() with a 25 MB limit per file.
- **Source Reference:** `vaidyasthana-node-backend/src/routes/uploadRoutes.js`
- **Follow-Up Question:** How would you avoid RAM spikes for 100 MB+ uploads?

### Q043 [Node/Express] Why did you use Express static server.js in the frontend repo alongside render.yaml?
- **Simple Answer:** render.yaml deploys static build/ on Render with /* → /index.html rewrite; server.js provides a Node/Express fallback if hosted as a web service.
- **Detailed Answer:** Both solve the SPA deep-link problem so refreshing /dashboard or /reset-password/:token returns index.html instead of a 404.
- **Vaidyasthana Example:** vaidyasthana-frontend/server.js and vaidyasthana-frontend/render.yaml.
- **Source Reference:** `vaidyasthana-frontend/server.js`
- **Follow-Up Question:** What is the advantage of a static CDN host over running Node just to serve static assets?

### Q044 [Node/Express] How do Promise.all and sequential awaits differ?
- **Simple Answer:** Sequential awaits wait for one call to finish before starting the next; Promise.all runs independent promises concurrently.
- **Detailed Answer:** In controllers fetching counts (users, hospitals, appointments), Promise.all cuts total wait time from the sum of queries to roughly the slowest single query.
- **Vaidyasthana Example:** Use Promise.all for independent reads; keep sequential awaits when step 2 depends on step 1 (e.g., verify user before comparing password).
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/hospitalController.js`
- **Follow-Up Question:** What happens if one promise rejects inside Promise.all?

### Q045 [Node/Express] What is the difference between app.use() and app.get()?
- **Simple Answer:** app.use() mounts middleware/sub-routers for any HTTP method matching a path prefix; app.get() matches only HTTP GET on an exact path.
- **Detailed Answer:** Routers mounted with app.use("/api/appointments", appointmentRoutes) keep routes modular and clean.
- **Vaidyasthana Example:** src/app.js mounts uploadRoutes at both /upload and /api/reports for backward compatibility.
- **Source Reference:** `vaidyasthana-node-backend/src/app.js`
- **Follow-Up Question:** Why mount the same router at two prefixes?

### Q046 [Node/Express] What is cookie-parser used for in Vaidyasthana?
- **Simple Answer:** cookie-parser parses HTTP Cookie headers into req.cookies so middleware can read JWTs stored in cookies as well as Authorization headers.
- **Detailed Answer:** authMiddleware.js checks Authorization: Bearer <token> first, then falls back to req.cookies.token.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/middleware/authMiddleware.js
- **Source Reference:** `What are the security benefits of HttpOnly cookies over localStorage for JWTs?`
- **Follow-Up Question:** cookie,req.cookies,httponly,bearer,xss,csrf

### Q047 [React/Frontend] How does AuthContext manage authentication across the app?
- **Simple Answer:** AuthContext wraps the root app in React Context, exposing user, loading, login, logout, updateUserProfile, and logoutAll without prop drilling.
- **Detailed Answer:** It reads saved user/token from localStorage on load and syncs across components like Navbar, Home, PatientDashboard, and DoctorDashboard.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/context/AuthContext.js
- **Source Reference:** `Why is Context API preferred over Redux for this app size?`
- **Follow-Up Question:** context api,provider,prop drilling,localstorage,auth

### Q048 [React/Frontend] How do Axios interceptors work in src/services/api.js?
- **Simple Answer:** Request interceptors run automatically before every API call, allowing centralized logic like injecting the Bearer JWT token.
- **Detailed Answer:** Centralizing this prevents repeating Authorization headers across dozens of API functions and keeps endpoint calls grouped by module.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/services/api.js defines authAPI, reportsAPI, appointmentsAPI, hospitalAdminAPI, notificationsAPI, etc.
- **Source Reference:** `vaidyasthana-frontend/src/services/api.js`
- **Follow-Up Question:** How would a response interceptor handle a 401 SESSION_REVOKED globally?

### Q049 [React/Frontend] How do React portals help modals and mobile drawers?
- **Simple Answer:** ReactDOM.createPortal renders a child into document.body while keeping it inside the React component tree for state and events.
- **Detailed Answer:** Portals escape parent overflow:hidden, z-index stacking contexts, and backdrop-filter clipping (a real CSS bug where fixed children position relative to the filtered navbar!).
- **Vaidyasthana Example:** Both AuthModal.js and Navbar.js’s mobile drawer portal directly to document.body.
- **Source Reference:** `vaidyasthana-frontend/src/components/Navbar.js`
- **Follow-Up Question:** What CSS property on an ancestor breaks position: fixed?

### Q050 [React/Frontend] How do useCallback and useMemo help performance?
- **Simple Answer:** useCallback memoizes a function reference across renders; useMemo memoizes a computed value.
- **Detailed Answer:** They prevent unnecessary useEffect re-runs (when a function is in the dependency array) and skip expensive recomputation like sorting/partitioning appointment lists on unrelated state changes.
- **Vaidyasthana Example:** PatientDashboard and Appointment use useMemo for partitionAppointments and useCallback for fetch handlers.
- **Source Reference:** `vaidyasthana-frontend/src/pages/PatientDashboard.js`
- **Follow-Up Question:** Should you wrap every function in useCallback?

### Q051 [React/Frontend] What is useRef and when use it instead of useState?
- **Simple Answer:** useRef holds a mutable value or DOM reference that persists across renders WITHOUT triggering a re-render.
- **Detailed Answer:** Perfect for timer IDs (setInterval handles), preventing duplicate submits, and managing keyboard focus (moving focus to a menu item or back to a button on Escape).
- **Vaidyasthana Example:** Home.js stores homePollTimerRef; Navbar.js uses refs for dropdown triggers/menus and focus restoration.
- **Source Reference:** `vaidyasthana-frontend/src/components/Navbar.js`
- **Follow-Up Question:** What breaks if you store a setInterval ID in a plain local variable inside a component?

### Q052 [React/Frontend] How does the Navbar achieve WCAG keyboard accessibility for dropdowns?
- **Simple Answer:** It uses aria-haspopup="menu", aria-expanded, role="menu"/"menuitem", ArrowUp/Down/Home/End navigation, a Tab focus trap, and Escape focus restoration.
- **Detailed Answer:** It also renders a skip-to-content link targeting #main-content, respects prefers-reduced-motion via MotionConfig, and keeps 48px touch targets in the mobile drawer.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/components/Navbar.js
- **Source Reference:** `Why return focus to the trigger button when Escape closes a menu?`
- **Follow-Up Question:** aria-expanded,aria-haspopup,focus trap,arrow keys,escape,wcag

### Q053 [React/Frontend] How does Framer Motion’s layoutId animate the active nav underline?
- **Simple Answer:** layoutId links elements across renders; when the active link changes, Framer Motion calculates the bounding delta and smoothly animates the indicator using transforms.
- **Detailed Answer:** Combined with MotionConfig reducedMotion="user", users who prefer reduced motion get instant transitions without animation discomfort.
- **Vaidyasthana Example:** Navbar.js attaches layoutId="navbar-active-indicator" to the active nav item.
- **Source Reference:** `vaidyasthana-frontend/src/components/Navbar.js`
- **Follow-Up Question:** Why prefer animating transform and opacity over top/left/width?

### Q054 [React/Frontend] What is a Service Worker and how does Vaidyasthana use it?
- **Simple Answer:** A Service Worker is a background script registered by the browser that runs independently of open tabs.
- **Detailed Answer:** public/sw.js listens for push events from browser push services (via VAPID), displays native OS notifications, and handles notificationclick routing back to the app.
- **Vaidyasthana Example:** vaidyasthana-frontend/public/sw.js and src/utils/pushManager.js.
- **Source Reference:** `vaidyasthana-frontend/public/sw.js`
- **Follow-Up Question:** Why do Service Workers require HTTPS (except localhost)?

### Q055 [React/Frontend] How does CSS custom properties (design tokens) improve maintainability?
- **Simple Answer:** CSS variables in :root store palette, spacing, radii, shadows, and transitions in one place so every component references semantic names.
- **Detailed Answer:** Updating a brand gradient or shadow happens once in src/index.css without hunting through dozens of stylesheets.
- **Vaidyasthana Example:** Navbar.css and NotificationDropdown.css use zero inline hex colors — strictly var(--...) tokens.
- **Source Reference:** `vaidyasthana-frontend/src/index.css`
- **Follow-Up Question:** How do CSS variables differ from SCSS variables?

### Q056 [React/Frontend] How does polling work in UploadProgressCard and what are its trade-offs?
- **Simple Answer:** After uploading a report, Home.js polls GET /api/reports/:id/status every 1500 ms (up to 80 polls) to update processing stages.
- **Detailed Answer:** Polling is simple and reliable across stateless HTTP/proxies, though WebSockets or SSE would reduce redundant requests at high scale.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/components/Home.js (lines 160–196).
- **Source Reference:** `vaidyasthana-frontend/src/components/Home.js`
- **Follow-Up Question:** Why clearInterval on unmount in useEffect cleanup?

### Q057 [MongoDB/Mongoose] How do Mongoose indexes work and what indexes exist in Vaidyasthana?
- **Simple Answer:** Indexes create sorted lookup trees so MongoDB finds documents without scanning the entire collection (COLLSCAN → IXSCAN).
- **Detailed Answer:** Vaidyasthana uses single-field indexes (email, role, status, hospitalId, tokenVersion) and compound indexes ({ userId, isRead, createdAt }, { role, verificationStatus }, { hospitalId, createdAt }).
- **Vaidyasthana Example:** Notification.js defines { userId: 1, isRead: 1, createdAt: -1 } for fast bell unread feeds.
- **Source Reference:** `vaidyasthana-node-backend/src/models/Notification.js`
- **Follow-Up Question:** What is the trade-off of adding too many indexes?

### Q058 [MongoDB/Mongoose] How does a MongoDB TTL index clean up expired OTPs automatically?
- **Simple Answer:** A TTL (Time-To-Live) index on a Date field tells MongoDB’s background monitor to automatically delete expired documents.
- **Detailed Answer:** PhoneOtp sets expiresAt with expireAfterSeconds: 0 so expired 5-minute OTP docs vanish without writing a manual cleanup cron.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/models/PhoneOtp.js
- **Source Reference:** `Is TTL deletion instantaneous to the exact second?`
- **Follow-Up Question:** ttl,expireafterseconds,background,phoneotp,cleanup

### Q059 [MongoDB/Mongoose] How does a partial unique index prevent double-booked slots?
- **Simple Answer:** A partialFilterExpression restricts uniqueness to documents matching a filter — so cancelled appointments don’t block rebooking the same slot.
- **Detailed Answer:** Appointment indexes { doctorId, appointmentDate, timeSlot } uniquely only when status is not cancelled, blocking simultaneous race-condition bookings at the DB level.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/models/Appointment.js
- **Source Reference:** `Why isn’t a simple findOne() before create() enough to prevent double booking?`
- **Follow-Up Question:** partialfilterexpression,unique index,race condition,cancelled,slot

### Q060 [MongoDB/Mongoose] What is Mongoose populate() and when should you avoid it?
- **Simple Answer:** populate() resolves an ObjectId ref into the referenced document with an extra query under the hood.
- **Detailed Answer:** It is convenient (e.g., enriching doctor records with Hospital.name), but it isn’t a true SQL JOIN — overusing nested populate() creates extra round trips (use .select() or aggregation for big lists).
- **Vaidyasthana Example:** appointmentController.js resolves hospital names for doctors without hardcoding names.
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/appointmentController.js`
- **Follow-Up Question:** How does populate() differ from MongoDB $lookup?

### Q061 [MongoDB/Mongoose] What does Mongoose select: false do?
- **Simple Answer:** Setting select: false hides sensitive fields from default query results unless explicitly requested with .select("+field").
- **Detailed Answer:** This protects against accidentally serializing secrets in API JSON responses.
- **Vaidyasthana Example:** User.js marks twoFactorSecret and twoFactorRecoveryCodes as select: false.
- **Source Reference:** `vaidyasthana-node-backend/src/models/User.js`
- **Follow-Up Question:** Should User.password also use select: false?

### Q062 [MongoDB/Mongoose] What is the difference between findByIdAndUpdate with { new: true } vs doc.save()?
- **Simple Answer:** doc.save() runs full Mongoose validators, pre/post save hooks, and dirty-field tracking; findByIdAndUpdate is atomic in one round trip and skips save hooks.
- **Detailed Answer:** Pass { new: true, runValidators: true } to findByIdAndUpdate when you want the updated document returned and validated.
- **Vaidyasthana Example:** notificationPreferences updates use user.save() after deep-merging channels to avoid Mongoose casting undefined sub-objects.
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/notificationController.js`
- **Follow-Up Question:** Why did shallow spread break updating partial notificationPreferences?

### Q063 [Auth/Security] How does tokenVersion solve JWT revocation?
- **Simple Answer:** Every JWT embeds the user’s tokenVersion; incrementing it in MongoDB immediately invalidates every older token without storing a token blacklist.
- **Detailed Answer:** When a user logs out of all devices, changes password, gets deactivated, or their hospital is suspended, tokenVersion increments and protect rejects stale tokens with 401 SESSION_REVOKED.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/middleware/authMiddleware.js and User.js.
- **Source Reference:** `vaidyasthana-node-backend/src/middleware/authMiddleware.js`
- **Follow-Up Question:** What is the performance trade-off of querying User on every protected request?

### Q064 [Auth/Security] How do single-use password reset and invitation tokens work safely?
- **Simple Answer:** Generate 32 random bytes with crypto.randomBytes(32), send the raw token to the user, and store ONLY its SHA-256 hash + expiration in MongoDB.
- **Detailed Answer:** Even if someone reads the database, they cannot hijack pending reset or invitation links. Upon use, status becomes "accepted" (or token is cleared to null).
- **Vaidyasthana Example:** HospitalInvitation.js stores tokenHash (unique); User.js stores resetPasswordToken and resetPasswordExpires.
- **Source Reference:** `vaidyasthana-node-backend/src/models/HospitalInvitation.js`
- **Follow-Up Question:** Why hash invitation tokens with SHA-256 instead of bcrypt?

### Q065 [Auth/Security] What is privilege escalation and how does Vaidyasthana prevent it?
- **Simple Answer:** Privilege escalation is gaining higher permissions than allowed (vertical: patient → admin) or another tenant’s access (horizontal: Hospital A → Hospital B).
- **Detailed Answer:** src/config/permissions.js enforces canManageRole() and getAllowedAssignableRoles() so Hospital Admins can only assign hospital staff roles — never superadmin or hospital_admin.
- **Vaidyasthana Example:** Verified by tests 2, 4, 5, 7, 9, 11, 13, 18 in tests/multi_hospital_saas.test.js.
- **Source Reference:** `vaidyasthana-node-backend/src/config/permissions.js`
- **Follow-Up Question:** Why is hiding an admin button in React never enough?

### Q066 [Auth/Security] What is an audit log and why redact keys before saving?
- **Simple Answer:** An audit log records who did what, when, from which IP, and whether it succeeded/failed — crucial for security reviews and incident forensics.
- **Detailed Answer:** auditService.js recursively strips password, token, jwt, authorization, secret, cookie, apiKey, resetPasswordToken, ocrText, and aiAnalysis before inserting into AuditLog.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/auditService.js
- **Source Reference:** `vaidyasthana-node-backend/src/services/auditService.js`
- **Follow-Up Question:** What stops an attacker from deleting audit logs if they compromise the app server?

### Q067 [Cloud/Azure/AI] Why does Vaidyasthana use a 3-tier email transport (Gmail OAuth → Resend → SMTP)?
- **Simple Answer:** Many cloud hosts (including Render free/web tiers) block or throttle outbound SMTP ports (587/465), causing timeouts.
- **Detailed Answer:** HTTPS-based APIs (Google Gmail OAuth 2.0 and Resend over port 443) work reliably in cloud containers, while SMTP stays available for local testing.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/emailService.js and gmailOAuthService.js.
- **Source Reference:** `vaidyasthana-node-backend/src/services/emailService.js`
- **Follow-Up Question:** How are Gmail OAuth refresh tokens protected in MongoDB?

### Q068 [Cloud/Azure/AI] How does Azure SAS URL generation keep medical files private?
- **Simple Answer:** The Azure container has no anonymous public access. When an authorized user requests GET /api/reports/:id/view, the backend generates a temporary signed read URL.
- **Detailed Answer:** The Shared Access Signature grants read-only access to one specific blob for a short TTL (60 minutes) without ever exposing AZURE_STORAGE_KEY to the frontend.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/controllers/uploadController.js
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/uploadController.js`
- **Follow-Up Question:** What happens if a user shares that SAS URL before it expires?

### Q069 [Cloud/Azure/AI] How do you handle optional external integrations cleanly (SMS, WhatsApp, Ollama)?
- **Simple Answer:** Check explicitly whether required env credentials exist before sending; if absent, return a structured skipped/fallback response instead of crashing or pretending delivery succeeded.
- **Detailed Answer:** smsService.js and whatsAppService.js return status: "skipped" when unconfigured; aiAnalysisService.js returns safe baseline guidance; ollamaNutritionService.js checks /api/tags availability.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/smsService.js
- **Source Reference:** `vaidyasthana-node-backend/src/services/whatsAppService.js`
- **Follow-Up Question:** Why never claim a notification is "delivered" unless the provider confirms it?

### Q070 [Real-Time/Notifications] How does Socket.IO room isolation prevent leaking live updates to other users?
- **Simple Answer:** On connection, the server verifies the JWT and joins the socket to private room user:${userId} (plus role rooms admins/doctors).
- **Detailed Answer:** notifyAppointmentEvent and notifyNotificationEvent emit strictly to user:${id} — never io.emit() globally for private clinical updates.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/config/socket.js
- **Source Reference:** `vaidyasthana-node-backend/src/config/socket.js`
- **Follow-Up Question:** What subtle bug exists in socket.js for superadmin users?

### Q071 [Real-Time/Notifications] How does notification deduplication and retry limiting work?
- **Simple Answer:** Notifications carry a dedupKey to prevent sending duplicates for the same event, and each channel tracks attemptCount against a max retry limit (3).
- **Detailed Answer:** Appointments also store remindersSent[] and FollowUp stores remindersSent[] so repeated 60-second worker ticks stay idempotent.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/notificationService.js and Appointment.js.
- **Source Reference:** `vaidyasthana-node-backend/src/models/Notification.js`
- **Follow-Up Question:** What happens if a worker crashes right after sending an email but before updating remindersSent?

### Q072 [Real-Time/Notifications] How does WebRTC telemedicine work with Jitsi Meet?
- **Simple Answer:** WebRTC streams audio/video directly between browsers. Vaidyasthana gates room access through GET /api/appointments/:id/video-access before mounting Jitsi.
- **Detailed Answer:** The backend verifies the caller is the appointment’s patient or doctor and checks consultationWindow.js so rooms open only in the active window (not arbitrarily).
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/utils/consultationWindow.js and src/pages/VideoConsultation.js.
- **Source Reference:** `vaidyasthana-frontend/src/pages/VideoConsultation.js`
- **Follow-Up Question:** Why is public meet.jit.si NOT compliant for real clinical production?

## Advanced (32)

### Q073 [Auth/Security] How does your custom RFC 6238 TOTP 2FA work without external libraries?
- **Simple Answer:** twoFactorService.js implements Base32 encoding/decoding, HMAC-SHA1 over a 30-second time counter, dynamic truncation to 6 digits, and constant-time verification.
- **Detailed Answer:** It checks counter windows -1, 0, +1 (±30s clock drift) and compares codes with crypto.timingSafeEqual() to resist timing attacks. Recovery codes are hashed and stored with select: false.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/twoFactorService.js
- **Source Reference:** `vaidyasthana-node-backend/src/services/twoFactorService.js`
- **Follow-Up Question:** Why check a ±1 time step window instead of only the exact counter?

### Q074 [Auth/Security] What security issues would you fix first before taking Vaidyasthana to clinical production?
- **Simple Answer:** Remove hardcoded fallback JWT and VAPID secrets, tighten CORS in app.js and socket.js, suppress raw 500 error messages in errorHandler.js, and move rate limiting to Redis.
- **Detailed Answer:** I would also add Helmet headers, add a Multer fileFilter + magic-byte inspection, switch fail-open DB catch in protect() to fail-closed (503), and migrate meet.jit.si to self-hosted Jitsi/JaaS with JWT auth.
- **Vaidyasthana Example:** app.js, socket.js, authMiddleware.js, errorHandler.js, pushNotificationService.js, uploadRoutes.js.
- **Source Reference:** `vaidyasthana-node-backend/src/app.js`
- **Follow-Up Question:** Why is failing open on DB errors in authMiddleware dangerous?

### Q075 [Auth/Security] Why does protect() re-query MongoDB on every request instead of trusting JWT claims alone?
- **Simple Answer:** Because JWT claims are frozen at login time — if a user is suspended, changes role, logs out all devices, or their hospital is deactivated, the old JWT would still look valid.
- **Detailed Answer:** Live DB lookup gives immediate revocation (tokenVersion), live suspension checks, and real role/hospitalId authority — trading one indexed findById() per call for strict security.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/middleware/authMiddleware.js (lines 43–110).
- **Source Reference:** `vaidyasthana-node-backend/src/middleware/authMiddleware.js`
- **Follow-Up Question:** How could you speed up that lookup without losing instant revocation?

### Q076 [Auth/Security] How are client-supplied hospitalId attacks mitigated?
- **Simple Answer:** Backend controllers ignore req.body.hospitalId for authorization and always derive tenant scope from req.user.hospitalId loaded by protect().
- **Detailed Answer:** Hospital admin endpoints explicitly verify targetStaff.hospitalId equals req.user.hospitalId before updating/deactivating any user, returning 403 on cross-tenant mismatches.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/controllers/hospitalAdminController.js (tested by test 9 in multi_hospital_saas.test.js).
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/hospitalAdminController.js`
- **Follow-Up Question:** What is IDOR (Insecure Direct Object Reference)?

### Q077 [Auth/Security] What is the difference between soft deactivation and hard deletion for hospitals and staff?
- **Simple Answer:** Soft deactivation changes status to "suspended" or "deactivated" and increments tokenVersion to revoke access immediately while preserving clinical history.
- **Detailed Answer:** Hard-deleting a hospital would orphan or destroy appointments, reports, prescriptions, and audit logs that healthcare laws often require retaining for years.
- **Vaidyasthana Example:** hospitalController.updateHospitalStatus preserves all clinical records and supports safe reactivation onto the same tenant _id.
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/hospitalController.js`
- **Follow-Up Question:** What happens to pending invitations when a hospital is suspended?

### Q078 [Auth/Security] Why is in-memory rate limiting insufficient in a horizontally scaled deployment?
- **Simple Answer:** A JS Map lives inside one Node process’s RAM — it resets on every restart/deploy and is NOT shared across multiple server replicas.
- **Detailed Answer:** An attacker hitting 4 replicas gets 4× the allowed attempts. Production systems share counters in Redis (e.g., sliding window or token bucket) or at the API gateway/CDN.
- **Vaidyasthana Example:** authController.js (loginAttempts, passwordResetAttempts) and phoneOtpService.js (otpRequestTracker).
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/authController.js`
- **Follow-Up Question:** Which Redis data structure works well for sliding-window rate limits?

### Q079 [Auth/Security] What is the difference between AES-GCM and plain AES-CBC?
- **Simple Answer:** AES-GCM is authenticated encryption: it provides both confidentiality AND tamper-detection via an authentication tag.
- **Detailed Answer:** If someone flips a bit in ciphertext or IV, GCM decryption fails immediately instead of returning silently corrupted plaintext.
- **Vaidyasthana Example:** EmailIntegration.js stores encryptedRefreshToken, iv, and tag for Gmail OAuth refresh tokens.
- **Source Reference:** `vaidyasthana-node-backend/src/models/EmailIntegration.js`
- **Follow-Up Question:** Why must every encryption operation use a fresh random IV?

### Q080 [Auth/Security] How does clinicalAuthorizationService prevent doctors from snooping on unrelated patients?
- **Simple Answer:** It checks whether a doctor has an appointment relationship with the patient before allowing vault reads or doctor-side report uploads.
- **Detailed Answer:** Simply possessing role: "doctor" is NOT enough to read any patient’s records. Own-record access is allowed; non-related patients are rejected.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/clinicalAuthorizationService.js
- **Source Reference:** `vaidyasthana-node-backend/src/services/clinicalAuthorizationService.js`
- **Follow-Up Question:** What if an emergency doctor needs break-glass access in a real hospital?

### Q081 [Auth/Security] Why shouldn’t you log raw invitation URLs or reset tokens?
- **Simple Answer:** Application logs are often shipped to shared dashboards, retained longer than tokens, and viewed by developers who should not impersonate users.
- **Detailed Answer:** Vaidyasthana’s auditService redacts token/secret/password keys, and invitation links are returned only over HTTPS to the authorized Platform Owner/Hospital Admin creating them.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/auditService.js
- **Source Reference:** `vaidyasthana-node-backend/src/services/auditService.js`
- **Follow-Up Question:** How do you handle a token leak in logs?

### Q082 [Auth/Security] What is CSRF and why does Bearer JWT header auth reduce exposure?
- **Simple Answer:** CSRF tricks a browser into sending ambient cookies automatically to a trusted site; Authorization: Bearer headers are NOT sent automatically by browsers.
- **Detailed Answer:** Caveat: because authMiddleware.js also accepts req.cookies.token, cookie-based auth should set SameSite=Lax/Strict and Secure flags (plus CSRF protection if used).
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/middleware/authMiddleware.js
- **Source Reference:** `vaidyasthana-node-backend/src/middleware/authMiddleware.js`
- **Follow-Up Question:** What is the trade-off between XSS risk (localStorage) and CSRF risk (cookies)?

### Q083 [Auth/Security] Why is timingSafeEqual important when comparing OTPs or TOTP codes?
- **Simple Answer:** Standard string === stops on the first mismatched byte, creating tiny timing differences attackers can measure statistically.
- **Detailed Answer:** crypto.timingSafeEqual compares equal-length buffers in constant time so match duration doesn’t leak prefix correctness.
- **Vaidyasthana Example:** twoFactorService.js uses crypto.timingSafeEqual for TOTP verification.
- **Source Reference:** `vaidyasthana-node-backend/src/services/twoFactorService.js`
- **Follow-Up Question:** What error does crypto.timingSafeEqual throw if buffer lengths differ?

### Q084 [Multi-Tenancy/RBAC] Compare the three multi-tenant database strategies and explain which Vaidyasthana uses.
- **Simple Answer:** Silo (DB per tenant), Bridge (schema/collection per tenant), and Pool (shared DB/collections with tenant discriminator key). Vaidyasthana uses the Pool model with hospitalId.
- **Detailed Answer:** Pool keeps infra cost low and onboarding instant (just insert one Hospital doc). Its trade-off is strict query discipline — every query must filter by hospitalId to avoid cross-tenant leakage.
- **Vaidyasthana Example:** Hospital.js + hospitalId across User, Appointment, Report, Prescription, DoctorLeave, FollowUp, Notification, HospitalInvitation.
- **Source Reference:** `vaidyasthana-node-backend/src/models/Hospital.js`
- **Follow-Up Question:** When would an enterprise hospital demand the Silo model?

### Q085 [Multi-Tenancy/RBAC] Why can’t you infer user roles from email strings (e.g. superadmin@...)?
- **Simple Answer:** Email addresses are user-facing identifiers — trusting substrings like "admin" invites privilege confusion, routing bugs, and spoofing.
- **Detailed Answer:** Vaidyasthana experienced this exact bug when superadmin@vaidyasthana.com was misrouted. The fix strictly checks the authoritative DB role and hospitalId.
- **Vaidyasthana Example:** authMiddleware.js, bootstrap_superadmin.js, and HospitalAdminDashboard.js.
- **Source Reference:** `vaidyasthana-node-backend/src/middleware/authMiddleware.js`
- **Follow-Up Question:** What guard ensures superadmin stays decoupled from hospitalId?

### Q086 [Multi-Tenancy/RBAC] How does the permission matrix pattern scale better than hardcoded if (role === ...) checks?
- **Simple Answer:** Centralizing PERMISSIONS and ROLE_PERMISSIONS maps makes capabilities explicit, auditable, deny-by-default, and easy to extend.
- **Detailed Answer:** Adding a new role (like "radiologist") only requires adding its permission array in src/config/permissions.js instead of editing dozens of routes.
- **Vaidyasthana Example:** src/config/permissions.js + requirePermission middleware.
- **Source Reference:** `vaidyasthana-node-backend/src/config/permissions.js`
- **Follow-Up Question:** How do you handle a role that has permission only for their own record?

### Q087 [Multi-Tenancy/RBAC] How do legacy "admin" and new "superadmin" / "hospital_admin" roles coexist safely?
- **Simple Answer:** Backward compatibility aliases allow older admin accounts to keep working while strict platform actions require requirePlatformOwner (superadmin only).
- **Detailed Answer:** In permissions.js, legacy admin maps to hospital_admin capabilities, not full platform ownership — preventing accidental privilege bloat.
- **Vaidyasthana Example:** authMiddleware.js (requirePlatformOwner vs requireSuperAdmin) and permissions.js.
- **Source Reference:** `vaidyasthana-node-backend/src/middleware/authMiddleware.js`
- **Follow-Up Question:** How would you safely migrate legacy admin records in production?

### Q088 [Architecture/System Design] How would you scale Vaidyasthana from 1 Render instance to 10,000 concurrent users?
- **Simple Answer:** Put multiple stateless API instances behind a load balancer, move rate limits & session revocation cache to Redis, and extract background workers into a distributed queue (BullMQ).
- **Detailed Answer:** Add a Redis adapter for Socket.IO pub/sub across instances, use MongoDB Atlas M10+ replica set with read replicas, serve frontend via CDN, and add proper observability (metrics, structured logs, alerts).
- **Vaidyasthana Example:** Replaces in-process setInterval workers in server.js and in-memory Maps in authController/uploadController.
- **Source Reference:** `vaidyasthana-node-backend/server.js`
- **Follow-Up Question:** Why do Socket.IO rooms break with 2 server instances without Redis?

### Q089 [Architecture/System Design] How does the Appointment unique partial index guarantee correctness under concurrent requests?
- **Simple Answer:** Even if two patients click "Book 10:00 AM" in the exact same millisecond, MongoDB serializes the index write and rejects the second insert with error code 11000.
- **Detailed Answer:** errorHandler.js / controller converts code 11000 into a clean HTTP 400/409 "slot already booked" message instead of creating a duplicate appointment.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/models/Appointment.js and errorHandler.js.
- **Source Reference:** `vaidyasthana-node-backend/src/models/Appointment.js`
- **Follow-Up Question:** Does check-then-insert ever work reliably without a DB constraint?

### Q090 [Architecture/System Design] Why run 4 separate workers in server.js and what is the risk of in-process intervals?
- **Simple Answer:** Intervals run automatically without external infra: appointmentExpiry (60s), medicationReminder (30s), missedAppointment (60s), followUpReminder (60s).
- **Detailed Answer:** Risk: if you scale to 3 API replicas, all 3 run the same interval simultaneously. Idempotency flags (remindersSent, dedupKey) mitigate duplicates, and a queue/leader lock solves it cleanly.
- **Vaidyasthana Example:** vaidyasthana-node-backend/server.js (lines 32–42).
- **Source Reference:** `vaidyasthana-node-backend/server.js`
- **Follow-Up Question:** How would you prevent two replicas from sending the same reminder?

### Q091 [Architecture/System Design] How does PDFKit streaming avoid high server memory usage?
- **Simple Answer:** generatePrescriptionPDF pipes the PDF document stream directly into the Express HTTP response stream (doc.pipe(stream)) chunk by chunk.
- **Detailed Answer:** Unlike building a huge buffer in RAM first, streaming keeps memory footprint small and starts sending bytes to the browser immediately.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/utils/prescriptionPdfGenerator.js
- **Source Reference:** `vaidyasthana-node-backend/src/utils/prescriptionPdfGenerator.js`
- **Follow-Up Question:** What happens if an error fires after PDF headers and bytes already started streaming?

### Q092 [Architecture/System Design] Explain the end-to-end Azure AI prompt safety design in aiAnalysisService.js.
- **Simple Answer:** It cleans excessive whitespace, enforces temperature: 0.1 and response_format: json_object, instructs the model never to fabricate values, and appends a mandatory disclaimer.
- **Detailed Answer:** Low temperature improves consistency and JSON formatting reduces parsing errors. The UI reinforces that AI explains results and never diagnoses or replaces a physician.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/aiAnalysisService.js
- **Source Reference:** `vaidyasthana-node-backend/src/services/aiAnalysisService.js`
- **Follow-Up Question:** How would you handle prompt injection hidden inside an uploaded PDF?

### Q093 [Architecture/System Design] How does documentClassifier.js handle Azure OpenAI unavailability?
- **Simple Answer:** It pairs Azure OpenAI classification with a deterministic keyword heuristic fallback (blood/hemoglobin → Blood Report, rx/dosage → Prescription, mri → MRI Report).
- **Detailed Answer:** This ensures report categorization still functions gracefully in offline/unconfigured environments without breaking the upload pipeline.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/documentClassifier.js
- **Source Reference:** `vaidyasthana-node-backend/src/services/documentClassifier.js`
- **Follow-Up Question:** What false positives can keyword heuristics cause?

### Q094 [Architecture/System Design] What is the N+1 query problem and where can it appear in Mongoose?
- **Simple Answer:** Fetching N records and then running 1 extra DB query inside a loop for each record (1 + N total queries).
- **Detailed Answer:** In multi-hospital listings or timelines, computing counts/names per item in a loop slows down quickly; batch using $in, populate(), or aggregation pipelines ($lookup / $group).
- **Vaidyasthana Example:** Relevant in hospital metrics, doctor dropdown hospital enrichment, and notification history.
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/hospitalController.js`
- **Follow-Up Question:** How would you spot an N+1 problem in MongoDB?

### Q095 [Architecture/System Design] Explain eventual consistency in your report upload → polling flow.
- **Simple Answer:** Upload returns quickly while OCR and AI analysis progress asynchronously through processingStage updates saved to MongoDB.
- **Detailed Answer:** The UI temporarily shows intermediate states via UploadProgressCard until analysisStatus reaches Completed or Failed.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/controllers/uploadController.js and UploadProgressCard.js.
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/uploadController.js`
- **Follow-Up Question:** What happens to an in-progress async job if Render restarts the container mid-analysis?

### Q096 [Architecture/System Design] How does deep merging protect nested Mongoose subdocuments?
- **Simple Answer:** Shallow object spreading replaces missing keys with undefined, causing Mongoose validation or casting errors on nested sub-objects.
- **Detailed Answer:** notificationController.updateNotificationPreferences merges each channel key explicitly (email, sms, whatsapp, webPush) against existing .toObject() values before calling user.save().
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/controllers/notificationController.js
- **Source Reference:** `vaidyasthana-node-backend/src/controllers/notificationController.js`
- **Follow-Up Question:** How can dot-notation $set queries achieve partial nested updates atomically?

### Q097 [Cloud/Azure/AI] Why does Azure Document Intelligence poll every 1s in your service?
- **Simple Answer:** Default SDK polling waits 5 seconds between checks, adding unnecessary idle latency after Azure finishes OCR.
- **Detailed Answer:** Setting updateIntervalInMs: 1000 checks faster while keeping HTTP traffic reasonable for short medical PDFs.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/documentIntelligenceService.js (line 49).
- **Source Reference:** `vaidyasthana-node-backend/src/services/documentIntelligenceService.js`
- **Follow-Up Question:** What is the trade-off of polling every 100ms instead of 1000ms?

### Q098 [Cloud/Azure/AI] How does local Ollama nutrition integration handle missing models or timeouts?
- **Simple Answer:** checkOllamaAvailability() queries /api/tags with a 5s timeout, checks whether the configured model (default llama3) is installed, and surfaces clear status.
- **Detailed Answer:** DietResultPage falls back gracefully to deterministic BMR/macro calculation so users still get a plan even if Ollama is offline.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/ollamaNutritionService.js and DietResultPage.js.
- **Source Reference:** `vaidyasthana-node-backend/src/services/ollamaNutritionService.js`
- **Follow-Up Question:** Why can’t a standard Render web service easily host llama3 locally?

### Q099 [Cloud/Azure/AI] How does E.164 normalization help SMS and WhatsApp integrations?
- **Simple Answer:** Different providers expect different formats: Twilio uses "+919876543210" while Meta WhatsApp Cloud API strips the leading "+" ("919876543210").
- **Detailed Answer:** smsService.normalizePhoneNumber standardizes to E.164 (adding +91 for 10-digit Indian numbers), and whatsAppService.formatWhatsAppRecipient strips "+".
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/smsService.js and whatsAppService.js.
- **Source Reference:** `vaidyasthana-node-backend/src/services/whatsAppService.js`
- **Follow-Up Question:** What edge case arises if an international user enters a 10-digit US number?

### Q100 [React/Frontend] How does Vaidyasthana handle timezone-safe appointment slots?
- **Simple Answer:** Backend and frontend calculate slot dates/times explicitly using Asia/Kolkata (CLINIC_TIMEZONE) via Intl.DateTimeFormat instead of trusting UTC or browser defaults blindly.
- **Detailed Answer:** This prevents bugs where a 7:00 PM IST booking shifts date/time on a UTC Render server.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/pages/Appointment.js and doctorAvailabilityService.js.
- **Source Reference:** `vaidyasthana-frontend/src/pages/Appointment.js`
- **Follow-Up Question:** How would you support hospitals in different timezones?

### Q101 [React/Frontend] How does the spoken medication alarm work in the browser?
- **Simple Answer:** MedicationAlarmListener checks due pending doses; medicationAudio.js uses Web Audio API chimes + window.speechSynthesis to read the dose name and timing aloud.
- **Detailed Answer:** Audio requires prior user interaction in modern browsers (autoplay policy), so resumeAudioContext() unlocks playback.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/utils/medicationAudio.js and MedicationAlarmListener.js.
- **Source Reference:** `vaidyasthana-frontend/src/utils/medicationAudio.js`
- **Follow-Up Question:** What happens if the user’s browser tab is closed when a dose is due?

### Q102 [Testing/Debugging] How do you handle flaky clock-dependent tests?
- **Simple Answer:** Mock system time consistently everywhere (jest.useFakeTimers().setSystemTime(...)) rather than mocking only one helper hook.
- **Detailed Answer:** In Appointment.test.js, only useConsultationTimer was pinned to 2026-10-18 while native new Date() moved forward — causing 7 date-relative failures.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/pages/Appointment.test.js
- **Source Reference:** `vaidyasthana-frontend/src/pages/Appointment.test.js`
- **Follow-Up Question:** Why are fake timers better than changing test dates manually every year?

### Q103 [Testing/Debugging] How do you write reliable UI accessibility tests in React Testing Library?
- **Simple Answer:** Query elements by ARIA role, accessible name, and state (getByRole, toHaveAttribute("aria-expanded"), toHaveFocus) rather than CSS classes.
- **Detailed Answer:** This tests the app the way real users and screen readers experience it and stays resilient through visual redesigns.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/components/Navbar.test.js
- **Source Reference:** `vaidyasthana-frontend/src/components/Navbar.test.js`
- **Follow-Up Question:** Why is getByRole preferred over querySelector(".btn-foo")?

### Q104 [Testing/Debugging] How did you debug and eliminate duplicate Mongoose index warnings?
- **Simple Answer:** Mongoose warns when a field declares both index: true inline AND a separate schema.index({ field: 1 }) call.
- **Detailed Answer:** Removing the duplicate schema.index({ dedupKey: 1 }) in Notification.js eliminated the warning cleanly without changing query behavior.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/models/Notification.js
- **Source Reference:** `vaidyasthana-node-backend/src/models/Notification.js`
- **Follow-Up Question:** Does a duplicate index affect write latency or just print a warning?

## Scenario-Based (28)

### Q105 [Healthcare Workflows] Walk through what happens end-to-end when a patient books an appointment.
- **Simple Answer:** Fetch doctors → fetch dynamically calculated available slots → POST /api/appointments → validate & DB unique partial index → create notification & Socket.IO emit.
- **Detailed Answer:** GET /api/appointments/doctors returns active doctors with live Hospital.name. GET /api/appointments/slots filters workingHours, breaks, DoctorLeave, and booked appointments. POST validates past times and inserts atomically; Socket.IO updates both doctor and patient rooms.
- **Vaidyasthana Example:** Double-booking 7:00 PM simultaneously fails cleanly on the second request via MongoDB code 11000.
- **Source Reference:** `appointmentController.js, doctorAvailabilityService.js, Appointment.js`
- **Follow-Up Question:** How do you handle a doctor going on leave after patients already booked?

### Q106 [Healthcare Workflows] How does a doctor access a patient’s medical records securely?
- **Simple Answer:** Doctor looks up the patient, and the backend verifies an appointment relationship via clinicalAuthorizationService before returning records or SAS links.
- **Detailed Answer:** Merely having role="doctor" is rejected for unrelated patients. Viewing a file triggers GET /api/reports/:id/view which checks authorization again before generating a time-limited Azure SAS URL.
- **Vaidyasthana Example:** DoctorDashboard.js prevents uploading a report until a valid authorized patient is selected.
- **Source Reference:** `clinicalAuthorizationService.js, uploadController.js, DoctorDashboard.js`
- **Follow-Up Question:** What happens when a doctor switches hospitals?

### Q107 [Multi-Tenancy/RBAC] A Hospital A admin edits the request body to pass Hospital B’s hospitalId. What happens?
- **Simple Answer:** Nothing — the backend ignores client-supplied hospitalId and scopes operations strictly to req.user.hospitalId from the verified DB user.
- **Detailed Answer:** If they target a staff _id belonging to Hospital B, hospitalAdminController compares staff.hospitalId vs req.user.hospitalId and rejects with HTTP 403.
- **Vaidyasthana Example:** Covered by regression tests 7 and 9 in tests/multi_hospital_saas.test.js.
- **Source Reference:** `hospitalAdminController.js, authMiddleware.js`
- **Follow-Up Question:** Should you also log cross-tenant attempts to AuditLog?

### Q108 [Auth/Security] What happens step-by-step when a user forgets their password?
- **Simple Answer:** POST /api/auth/forgot-password checks rate limit, creates a random token, stores its SHA-256 hash + expiry on User, and emails a /reset-password/:token link.
- **Detailed Answer:** Opening the link calls GET /api/auth/reset-password/:token to validate before rendering the form. Submitting POST hashes the new password with bcrypt, clears reset fields, increments tokenVersion (killing old sessions), and logs an AuditLog event.
- **Vaidyasthana Example:** Email dispatches via Gmail OAuth → Resend → SMTP priority.
- **Source Reference:** `authController.js, emailService.js, ResetPasswordPage.js`
- **Follow-Up Question:** Why return the same generic message even if the email doesn’t exist?

### Q109 [Cloud/Azure/AI] What happens if Azure Blob Storage credentials are missing or Azure goes down during upload?
- **Simple Answer:** The backend checks isAzureStorageConfigured() explicitly and fails safely with a clear error state — UploadProgressCard lets the user retry without crashing the server.
- **Detailed Answer:** For retries, POST /api/reports/:id/retry re-attempts processing without forcing a duplicate re-upload when stored.
- **Vaidyasthana Example:** uploadController.js and UploadProgressCard.js.
- **Source Reference:** `uploadController.js, config/azureStorage.js`
- **Follow-Up Question:** How would you make uploads resilient against temporary Azure outages?

### Q110 [Cloud/Azure/AI] What happens if Azure OpenAI fails or returns invalid JSON?
- **Simple Answer:** aiAnalysisService catches the error/parse failure and returns defaultAnalysisResult() with a clear message and medical disclaimer instead of crashing the API.
- **Detailed Answer:** The uploaded report itself stays safely stored in Azure Blob Storage and MongoDB so the user can view it and click Re-Analyze later.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/aiAnalysisService.js
- **Source Reference:** `aiAnalysisService.js`
- **Follow-Up Question:** How would you enforce schema validation on LLM JSON output?

### Q111 [Healthcare Workflows] Two patients click Book on the exact same slot at the exact same millisecond. What happens?
- **Simple Answer:** Both hit POST /api/appointments, pass initial availability check, and race into MongoDB; the unique partial index accepts exactly one and throws code 11000 for the second.
- **Detailed Answer:** The losing request gets an HTTP 400/409 message asking the patient to pick another slot. No double booking occurs.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/models/Appointment.js
- **Source Reference:** `Appointment.js, appointmentController.js`
- **Follow-Up Question:** What if the winner cancels 10 minutes later?

### Q112 [Multi-Tenancy/RBAC] How do you deactivate an employee immediately so they cannot keep using an old tab?
- **Simple Answer:** Hospital Admin calls PATCH /api/hospital-admin/staff/:id/status with status "inactive" — backend saves status and increments tokenVersion.
- **Detailed Answer:** The employee’s very next API call carries the stale tokenVersion; protect() compares it to MongoDB and returns 401 SESSION_REVOKED immediately. All past records stay intact.
- **Vaidyasthana Example:** Tested by test 8 in tests/multi_hospital_saas.test.js.
- **Source Reference:** `hospitalAdminController.js, authMiddleware.js`
- **Follow-Up Question:** What about their already-open Socket.IO connection?

### Q113 [Multi-Tenancy/RBAC] A Hospital Admin tries to deactivate a hospital or invite a new superadmin. What blocks them?
- **Simple Answer:** PATCH /api/hospitals/:id/status uses requirePlatformOwner (strictly role === "superadmin"), and inviteStaffMember checks canManageRole() in permissions.js.
- **Detailed Answer:** Both attempts return 403 Forbidden and emit UNAUTHORIZED_ADMIN_ATTEMPT / PRIVILEGE_ESCALATION_BLOCKED audit events.
- **Vaidyasthana Example:** Tested by tests 4, 5, and 18 in tests/multi_hospital_saas.test.js.
- **Source Reference:** `hospitalRoutes.js, hospitalAdminController.js, permissions.js`
- **Follow-Up Question:** Could a superadmin accept a hospital staff invitation?

### Q114 [Testing/Debugging] An API endpoint suddenly returns HTTP 500 in production on Render. How do you debug it?
- **Simple Answer:** Capture the exact endpoint/status/timestamp, check Render server logs, verify DB connectivity & env vars exist, reproduce locally with the same payload, and trace route → middleware → controller → model.
- **Detailed Answer:** Check MongoDB Atlas IP whitelist, expired API keys, CastErrors, null dereferences, or recent commits. Add a regression test once fixed.
- **Vaidyasthana Example:** server.js, src/middleware/errorHandler.js, /api/health.
- **Source Reference:** `errorHandler.js, healthController.js`
- **Follow-Up Question:** How does a correlation/request ID make production debugging faster?

### Q115 [Testing/Debugging] Users report emails work locally but hang/time out on Render. Why?
- **Simple Answer:** Cloud hosts often block outbound SMTP ports (587/465). Local laptops allow them, so SMTP looks fine in dev.
- **Detailed Answer:** Vaidyasthana solves this by preferring HTTPS outbound APIs (Gmail OAuth 2.0 API and Resend over port 443) before falling back to Nodemailer SMTP.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/emailService.js
- **Source Reference:** `emailService.js, gmailOAuthService.js`
- **Follow-Up Question:** What HTTP status/error code do you check when Resend rejects an unverified sender domain?

### Q116 [Testing/Debugging] Users report a "Cannot GET /dashboard" 404 when refreshing the browser on a deployed SPA.
- **Simple Answer:** The server looked for a physical file /dashboard on disk instead of serving index.html so React Router could handle the path.
- **Detailed Answer:** Fixed by adding a wildcard rewrite /* → /index.html in render.yaml (and a catch-all app.get("*") in frontend server.js).
- **Vaidyasthana Example:** vaidyasthana-frontend/render.yaml and server.js.
- **Source Reference:** `render.yaml, server.js`
- **Follow-Up Question:** How do you make sure /api/* is NOT rewritten to index.html if both share a domain?

### Q117 [Architecture/System Design] A hospital grows to 500 doctors and 100,000 appointments. What slows down first?
- **Simple Answer:** Unindexed searches, large unpaginated list responses, full-collection counts, and in-process background loops scanning growing tables.
- **Detailed Answer:** Fix with compound indexes ({ hospitalId, appointmentDate, status }), cursor/page pagination, projection (.select()), and moving workers to indexed time-window queries on a job queue.
- **Vaidyasthana Example:** hospitalAdminController.js, appointmentController.js, missedAppointmentService.js.
- **Source Reference:** `Appointment.js, hospitalAdminController.js`
- **Follow-Up Question:** Why is cursor pagination faster than skip/limit at page 500?

### Q118 [Real-Time/Notifications] A patient opted out of SMS reminders but still gets an appointment alert. Where do you check?
- **Simple Answer:** Check User.notificationPreferences.sms.appointments, Hospital.notificationSettings.enableSms, SMS provider config, and notificationService channel filtering.
- **Detailed Answer:** Also verify the worker respects the same preference check as the immediate controller path (no bypass in retryNotification).
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/notificationService.js and User.js.
- **Source Reference:** `notificationService.js, User.js`
- **Follow-Up Question:** Should critical password reset emails ignore promotional opt-outs?

### Q119 [Real-Time/Notifications] How do you avoid sending the same 24-hour appointment reminder twice?
- **Simple Answer:** Store reminder milestones inside Appointment.remindersSent[] and set a deterministic dedupKey on Notification before dispatching.
- **Detailed Answer:** On each 60s worker tick, skip appointments that already contain that milestone/channel in remindersSent.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/missedAppointmentService.js
- **Source Reference:** `missedAppointmentService.js, Notification.js`
- **Follow-Up Question:** What unique MongoDB constraint makes dedupKey airtight?

### Q120 [Healthcare Workflows] How do you prevent a patient from booking an appointment in the past?
- **Simple Answer:** Compare the selected date + time slot against current clinic time (Asia/Kolkata) on BOTH frontend (disable elapsed slots) and backend (reject invalid/past bookings).
- **Detailed Answer:** Frontend validation improves UX; backend validation guarantees correctness against tampered requests or stale browser tabs.
- **Vaidyasthana Example:** Appointment.js (getClinicDateParts), doctorAvailabilityService.js, appointmentController.js.
- **Source Reference:** `appointmentController.js, Appointment.js`
- **Follow-Up Question:** What if the user opens the modal at 6:59 PM and submits 7:00 PM at 7:02 PM?

### Q121 [Healthcare Workflows] How does digital prescription reminder sync avoid duplicating reminder systems?
- **Simple Answer:** Instead of creating a second alarm engine inside Prescription, POST /api/prescriptions/:id/create-reminders creates normal Medication + DoseEvent records.
- **Detailed Answer:** The existing medicationReminderService, Web Push pipeline, and MedicationAlarmListener automatically handle them — single source of truth.
- **Vaidyasthana Example:** prescriptionController.js, Medication.js, DoseEvent.js.
- **Source Reference:** `prescriptionController.js`
- **Follow-Up Question:** What should happen if the patient clicks "Create Reminders" twice on the same prescription?

### Q122 [Healthcare Workflows] What if a doctor goes on leave for a full day that already has 6 booked appointments?
- **Simple Answer:** DoctorLeave tracks affectedAppointmentsCount, and appointments can transition to "Rescheduling Needed" linked via leaveId so patients/staff know to reschedule.
- **Detailed Answer:** doctorAvailabilityService immediately blocks new bookings across that leave range.
- **Vaidyasthana Example:** DoctorLeave.js, Appointment.js, doctorAvailabilityController.js.
- **Source Reference:** `DoctorLeave.js, doctorAvailabilityController.js`
- **Follow-Up Question:** How should patients be notified when their slot becomes Rescheduling Needed?

### Q123 [React/Frontend] Why does a position:fixed mobile drawer get clipped inside a sticky navbar with backdrop-filter?
- **Simple Answer:** In CSS, backdrop-filter creates a new containing block for fixed descendants, trapping the drawer inside the 68px navbar height.
- **Detailed Answer:** Solution: render the drawer via ReactDOM.createPortal(..., document.body) so it covers the full 100dvh viewport.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/components/Navbar.js
- **Source Reference:** `Navbar.js, Navbar.css`
- **Follow-Up Question:** Does AuthModal also need createPortal for the same reason?

### Q124 [React/Frontend] On a 1024px laptop, the Navbar clips the "Home" link. How do you diagnose and fix it?
- **Simple Answer:** Too many links + icons + badges exceeded available width inside the flex row, pushing items past the left/right edges.
- **Detailed Answer:** Fix: trim primary links to 4–5 concise text-only items, move secondary destinations into a "More" dropdown with icons+descriptions, use a 3-column grid, and tune 900–1140px spacing.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/components/Navbar.js and Navbar.css.
- **Source Reference:** `Navbar.js, Navbar.css`
- **Follow-Up Question:** How do you verify no horizontal overflow across 360/768/1024/1440px?

### Q125 [React/Frontend] How do you handle a modal whose Done / X button stops closing reliably?
- **Simple Answer:** Check z-index layering, pointer-events, overlay onClick propagation (e.stopPropagation() on modal card), Escape handler, and scroll-lock cleanup on unmount.
- **Detailed Answer:** Also ensure backdrop dismissal checks e.target === e.currentTarget so clicking inner inputs never closes the modal accidentally.
- **Vaidyasthana Example:** AdminDashboard.js invitation modal + AuthModal.js.
- **Source Reference:** `AdminDashboard.js, AuthModal.js`
- **Follow-Up Question:** Why can a forgotten body overflow="hidden" break the whole page?

### Q126 [Cloud/Azure/AI] A patient uploads a renamed .exe disguised as report.pdf. What happens today and how would you harden it?
- **Simple Answer:** Today Multer buffers up to 25 MB and uploadController checks the reported MIME type (ALLOWED_MIME_TYPES). A spoofed header could bypass MIME-only checks.
- **Detailed Answer:** Hardening: add Multer fileFilter to reject early, inspect file magic bytes (e.g., %PDF- / PNG signature), scan with antivirus, and serve blobs with Content-Disposition: attachment and nosniff.
- **Vaidyasthana Example:** uploadRoutes.js and uploadController.js.
- **Source Reference:** `uploadRoutes.js, uploadController.js`
- **Follow-Up Question:** Why is client-side accept=".pdf" only a UX hint?

### Q127 [Auth/Security] What happens if a MongoDB database dump is accidentally exposed?
- **Simple Answer:** Passwords remain protected by bcrypt hashes; reset tokens, invitation tokens, and OTPs by SHA-256 hashes; Gmail refresh tokens by AES-GCM; 2FA secrets are encrypted/hidden.
- **Detailed Answer:** Plaintext exposure risk remains for PII/medical text fields (ocrText, aiAnalysis, emails, phones) unless field-level encryption / disk encryption & strict access controls are enforced.
- **Vaidyasthana Example:** User.js, HospitalInvitation.js, PhoneOtp.js, EmailIntegration.js, Report.js.
- **Source Reference:** `User.js, Report.js`
- **Follow-Up Question:** What is encryption-at-rest vs field-level encryption?

### Q128 [Database] How would you restore a accidentally deleted superadmin account safely?
- **Simple Answer:** Run scripts/bootstrap_superadmin.js with private env vars (SUPERADMIN_EMAIL, SUPERADMIN_PASSWORD), never hardcoding credentials in code.
- **Detailed Answer:** The script is idempotent: it restores role="superadmin", status="active", hospitalId=null, records an audit event, and supports --inspect (read-only) and --reset-password.
- **Vaidyasthana Example:** vaidyasthana-node-backend/scripts/bootstrap_superadmin.js
- **Source Reference:** `scripts/bootstrap_superadmin.js`
- **Follow-Up Question:** Why couldn’t you recover the deleted superadmin’s old password?

### Q129 [Database] After accidentally deleting User docs, older Appointment/Report docs still reference the old ObjectIds. What happens?
- **Simple Answer:** Those historical docs are preserved (no cascading delete), but a new User gets a brand-new _id — so queries matching the new _id won’t show the old orphaned records.
- **Detailed Answer:** Never bulk-delete Users in prod; use soft deactivation instead. To inspect or safely reassign orphaned docs, use read-only audit scripts first (like scripts/audit_and_reassign_reports.js).
- **Vaidyasthana Example:** scripts/audit_and_reassign_reports.js
- **Source Reference:** `scripts/audit_and_reassign_reports.js`
- **Follow-Up Question:** What MongoDB feature prevents deleting a parent doc if children reference it?

### Q130 [Architecture/System Design] How would you add multi-language translation without breaking medical accuracy?
- **Simple Answer:** Keep structured clinical values (numbers, units, drugs, dosage codes) untranslated and translate only UI chrome and patient educational copy with explicit disclaimer.
- **Detailed Answer:** Always show a notice when AI/machine translation is applied to medical advice so clinicians verify meaning.
- **Vaidyasthana Example:** Patient/UI level future enhancement.
- **Source Reference:** `vaidyasthana-frontend/src/App.js`
- **Follow-Up Question:** Why shouldn’t you auto-translate medication names?

### Q131 [Architecture/System Design] How do you design an API response format so frontend error handling stays predictable?
- **Simple Answer:** Return a consistent envelope: { success: boolean, message: string, code?: string, ...data } across controllers and errorHandler.js.
- **Detailed Answer:** Frontend checks err.response?.data?.message (or specific codes like SESSION_REVOKED, ACCOUNT_SUSPENDED) to display clear user feedback.
- **Vaidyasthana Example:** errorHandler.js, authMiddleware.js, authController.js.
- **Source Reference:** `errorHandler.js, authMiddleware.js`
- **Follow-Up Question:** Why use machine-readable error codes like SESSION_REVOKED alongside messages?

### Q132 [Cloud/Azure/AI] How would you measure Vaidyasthana API response times safely without fake numbers?
- **Simple Answer:** Use a non-destructive read-only benchmark script sending N requests to /api/health or mocked GET routes, logging p50/p95/p99 latency, min/max, and error rate.
- **Detailed Answer:** Run separately against local/staging (never flood production), record hardware/network region, and keep DB query time separate from cold-start and AI latency.
- **Vaidyasthana Example:** See PERFORMANCE_ANALYSIS.md for the exact optional benchmark script.
- **Source Reference:** `VAIDYASTHANA_INTERVIEW_HANDBOOK/PERFORMANCE_ANALYSIS.md`
- **Follow-Up Question:** Why is p95 latency more informative than average latency?

## Project-Specific (30)

### Q133 [Project-Specific] What is Vaidyasthana in 30 seconds?
- **Simple Answer:** Vaidyasthana is a multi-hospital healthcare SaaS platform connecting patients, doctors, and hospital teams in one web app.
- **Detailed Answer:** Built with React 19, Node/Express 5, MongoDB Atlas, and Azure AI, it lets a Platform Owner onboard isolated hospitals, hospital admins manage staff, patients book real-time slots & upload reports for AI-explained summaries, and doctors issue signed PDF prescriptions synced to medication reminders.
- **Vaidyasthana Example:** Live prototype hosted on Render across vaidyasthana-frontend and vaidyasthana-node-backend.
- **Source Reference:** `vaidyasthana-node-backend/src/app.js`
- **Follow-Up Question:** Who are the primary users?

### Q134 [Project-Specific] How many Mongoose models does Vaidyasthana have? Name the core ones.
- **Simple Answer:** 18 Mongoose models in src/models/.
- **Detailed Answer:** Core entities: User, Hospital, HospitalInvitation, Appointment, DoctorLeave, Report, Prescription, Medication, DoseEvent, FollowUp, Notification, PushSubscription, FamilyMember, Insurance, PhoneOtp, EmailIntegration, AuditLog, and Contact.
- **Vaidyasthana Example:** Every hospital-scoped collection links back via hospitalId ObjectId ref.
- **Source Reference:** `vaidyasthana-node-backend/src/models/`
- **Follow-Up Question:** Which collections are NOT tied to a hospitalId?

### Q135 [Project-Specific] How many roles are in src/config/permissions.js?
- **Simple Answer:** 10 role keys covering 9 functional roles plus legacy "admin" compatibility alias.
- **Detailed Answer:** superadmin, hospital_admin, admin (legacy), doctor, nurse, receptionist, lab_technician, pharmacist, billing_staff, and patient.
- **Vaidyasthana Example:** ROLE_PERMISSIONS maps each role to granular constants from PERMISSIONS (deny-by-default).
- **Source Reference:** `vaidyasthana-node-backend/src/config/permissions.js`
- **Follow-Up Question:** Which role can manage hospital subscriptions?

### Q136 [Project-Specific] What are the 4 background workers started in server.js?
- **Simple Answer:** appointmentExpiry (60s), medicationReminder (30s), missedAppointment (60s), and followUpReminder (60s).
- **Detailed Answer:** All 4 start after HTTP/Socket initialization and stop cleanly during SIGINT/SIGTERM graceful shutdown.
- **Vaidyasthana Example:** vaidyasthana-node-backend/server.js (lines 32–57).
- **Source Reference:** `vaidyasthana-node-backend/server.js`
- **Follow-Up Question:** Why does medicationReminder run every 30s instead of every 60s?

### Q137 [Project-Specific] Explain what bootstrap_superadmin.js does and its flags.
- **Simple Answer:** Idempotent CLI script to safely create or restore the superadmin account using env vars (never hardcoded passwords).
- **Detailed Answer:** Supports --inspect (read-only status check) and --reset-password (explicit forced reset). Restores role="superadmin", status="active", hospitalId=null, and prints a one-time generated password if SUPERADMIN_PASSWORD is omitted.
- **Vaidyasthana Example:** vaidyasthana-node-backend/scripts/bootstrap_superadmin.js
- **Source Reference:** `scripts/bootstrap_superadmin.js`
- **Follow-Up Question:** Why should it ensure hospitalId is null?

### Q138 [Project-Specific] Why did the superadmin once land on /hospital-admin saying "No hospital tenant associated"?
- **Simple Answer:** The account was routed as a hospital admin instead of using the real DB role="superadmin" to route to /admin.
- **Detailed Answer:** Fixing it required checking the actual DB role everywhere (never inferring from email), keeping superadmin hospitalId=null, adding route guards in HospitalAdminDashboard.js, and adding regression tests.
- **Vaidyasthana Example:** HospitalAdminDashboard.js, Navbar.js, authMiddleware.js.
- **Source Reference:** `vaidyasthana-frontend/src/pages/HospitalAdminDashboard.js`
- **Follow-Up Question:** What route does superadmin land on now?

### Q139 [Project-Specific] How did you fix the missing doctor ("Jeshu") in MITS College Hospital’s booking dropdown?
- **Simple Answer:** Traced doctor creation and GET /api/appointments/doctors filtering to ensure hospital-affiliated doctors with matching hospitalId appear without leaking other hospitals’ doctors.
- **Detailed Answer:** Also replaced generic "(Hospital)" suffix labels with the actual Hospital.name from MongoDB (or "Independent Practice" for independent doctors).
- **Vaidyasthana Example:** Verified by tests/mits_doctor_dropdown.test.js.
- **Source Reference:** `vaidyasthana-node-backend/tests/mits_doctor_dropdown.test.js`
- **Follow-Up Question:** How do independent doctors without a hospitalId appear?

### Q140 [Project-Specific] What does prescriptionPdfGenerator.js generate?
- **Simple Answer:** A clean A4 branded medical prescription PDF streamed directly via PDFKit.
- **Detailed Answer:** Includes hospital header (name, code, address, phone), 2-column doctor & patient details, vitals, structured medication table (dosage, route, frequency, timing, duration, instructions), follow-up date, and clinician sign-off.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/utils/prescriptionPdfGenerator.js
- **Source Reference:** `src/utils/prescriptionPdfGenerator.js`
- **Follow-Up Question:** Does AI auto-fill prescriptions in Vaidyasthana?

### Q141 [Project-Specific] What happens when the backend calls sendSms or sendWhatsAppMessage without API keys?
- **Simple Answer:** Both return { accepted: false, delivered: false, status: "skipped", provider: "NONE", error: "*_NOT_CONFIGURED" } — zero external network calls.
- **Detailed Answer:** Implemented with native Node.js fetch() targeting Twilio REST / generic SMS gateway and Meta Graph API v19.0.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/smsService.js and whatsAppService.js.
- **Source Reference:** `src/services/smsService.js`
- **Follow-Up Question:** Why return "skipped" instead of throwing an uncaught error?

### Q142 [Project-Specific] What does notificationService track per channel?
- **Simple Answer:** An array of channel entries on Notification: channel (in_app, email, push, sms, whatsapp), status (pending, sent, delivered, failed, retrying), provider, providerMessageId, sentAt, deliveredAt, attemptCount, and error.
- **Detailed Answer:** Enforces dedupKey deduplication, user preferences, hospital notificationSettings, and max 3 retry attempts.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/models/Notification.js and notificationService.js.
- **Source Reference:** `src/models/Notification.js`
- **Follow-Up Question:** Why track "sent" separately from "delivered"?

### Q143 [Project-Specific] How is the Navbar structured after the feat/premium-navbar redesign?
- **Simple Answer:** Sticky 68px translucent bar with brand left, centered text-only primary links (sliding framer-motion underline), and right actions (ghost bell with blue/teal 9+ badge + profile dropdown with logout).
- **Detailed Answer:** Patient sees 5 primary links + "More" dropdown (Timeline, Diet Plan, Insurance, Contact). Mobile (<900px) uses a full-height portaled slide-in drawer with 48px touch targets.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/components/Navbar.js and Navbar.css.
- **Source Reference:** `src/components/Navbar.js`
- **Follow-Up Question:** Why are there no View Profile or Settings items in the profile menu?

### Q144 [Project-Specific] Which route prefixes are aliased in src/app.js?
- **Simple Answer:** /upload aliases /api/reports, and /doctor aliases /api/doctor.
- **Detailed Answer:** On the frontend, App.js aliases /appointments → /appointment, /admin-dashboard → /admin, /medication-reminders → /medications, /health-timeline → /timeline, and /video-consultation/:id → /consultation/:id.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/app.js and vaidyasthana-frontend/src/App.js.
- **Source Reference:** `src/app.js`
- **Follow-Up Question:** What is the trade-off of keeping route aliases?

### Q145 [Project-Specific] What is the purpose of HealthTimeline and which collections feed it?
- **Simple Answer:** Gives patients and authorized doctors one chronological stream of health events (consultations, reports, abnormal biomarkers, milestones).
- **Detailed Answer:** timelineController.js aggregates across Appointment, Report (and related health records) with filtering by category/status.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/controllers/timelineController.js and src/pages/HealthTimeline.js.
- **Source Reference:** `src/controllers/timelineController.js`
- **Follow-Up Question:** How do doctors switch between associated patients on /timeline?

### Q146 [Project-Specific] What does DoctorAvailabilityService calculate?
- **Simple Answer:** Real-time bookable time slots across workingHours (default 08:00 AM–08:00 PM) and workingDays, excluding breaks, DoctorLeave ranges, and already-booked slots.
- **Detailed Answer:** Supports both full-day and partial-day leaves and weeklySchedule overrides per day.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/services/doctorAvailabilityService.js
- **Source Reference:** `src/services/doctorAvailabilityService.js`
- **Follow-Up Question:** Where is the slot duration configured?

### Q147 [Project-Specific] What is the role of FamilyMember in Vaidyasthana?
- **Simple Answer:** Lets a primary patient account manage dependent family members (children, parents, spouse) with permissions like canBookAppointments and canViewReports.
- **Detailed Answer:** Appointments and Reports support optional familyMemberId / familyMemberName so one account can track family care.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/models/FamilyMember.js and familyController.js.
- **Source Reference:** `src/models/FamilyMember.js`
- **Follow-Up Question:** How do you verify a user owns the familyMemberId they pass?

### Q148 [Project-Specific] What does the Insurance module actually do?
- **Simple Answer:** Stores and manages a patient’s health insurance policy details (provider, policy number, coverage type/amount, validUntil, emergency contact) with CRUD APIs.
- **Detailed Answer:** Important accuracy note: it does NOT process live insurer API claims, payments, or Razorpay transactions.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/models/Insurance.js and src/pages/InsurancePage.js.
- **Source Reference:** `src/models/Insurance.js`
- **Follow-Up Question:** What would it take to integrate real cashless insurance claims?

### Q149 [Project-Specific] What does the Contact module do?
- **Simple Answer:** Public inquiry form saving support questions to the Contact collection; admins view and resolve them via /api/admin/support.
- **Detailed Answer:** Tracks status (open/resolved), resolutionNotes, resolvedBy, resolvedAt, and ipAddress.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/models/Contact.js and contactController.js.
- **Source Reference:** `src/models/Contact.js`
- **Follow-Up Question:** Why should public POST /api/contact be rate-limited?

### Q150 [Project-Specific] How does UploadProgressCard improve perceived performance?
- **Simple Answer:** Shows real-time file preview and 6 distinct stages from "Preparing your report" through "Extracting text" and "AI is analyzing your report" to "Analysis complete", with retry on failure.
- **Detailed Answer:** Patients understand that cloud OCR + LLM analysis takes time instead of thinking the app froze.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/components/UploadProgressCard.js
- **Source Reference:** `src/components/UploadProgressCard.js`
- **Follow-Up Question:** Why handle error state with an explicit Retry button?

### Q151 [Project-Specific] What tests exist in the backend repo and how do you run them?
- **Simple Answer:** 24 test files in tests/*.test.js using Node’s built-in test runner (npm test runs node --test tests/*.test.js).
- **Detailed Answer:** Covers RBAC, multi-hospital isolation, prescriptions, doctor availability/leave, appointments, uploads, OAuth, Resend email, push, notifications, timeline, follow-ups, and forgot password.
- **Vaidyasthana Example:** vaidyasthana-node-backend/package.json and tests/.
- **Source Reference:** `vaidyasthana-node-backend/tests/`
- **Follow-Up Question:** Why use node:test instead of installing Jest on the backend?

### Q152 [Project-Specific] What is the purpose of AcceptInvitationPage.js?
- **Simple Answer:** Public onboarding page reached via /accept-invitation?token=... where invited Hospital Admins or staff verify their token, view hospital/role info, and set their own password.
- **Detailed Answer:** Calls GET /api/auth/invitation/:token then POST /api/auth/accept-invitation.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/pages/AcceptInvitationPage.js
- **Source Reference:** `src/pages/AcceptInvitationPage.js`
- **Follow-Up Question:** What should the page display if the token is expired or already used?

### Q153 [Project-Specific] How does HospitalAdminDashboard protect itself from wrong-role access?
- **Simple Answer:** A useEffect checks user.role: unauthenticated → /, superadmin/admin → /admin, doctor → /doctor-dashboard, other non-hospital_admin → /dashboard.
- **Detailed Answer:** And even if bypassed in DevTools, backend requireHospitalAdmin enforces role & non-null hospitalId on every API call.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/pages/HospitalAdminDashboard.js (lines 57–75).
- **Source Reference:** `src/pages/HospitalAdminDashboard.js`
- **Follow-Up Question:** Why have BOTH frontend redirect and backend middleware?

### Q154 [Project-Specific] What does consultationWindow.js calculate?
- **Simple Answer:** Computes whether a video consultation join button should be enabled based on the scheduled slot, current time, and allowed pre-join / end window.
- **Detailed Answer:** Shared concept between frontend hook (useConsultationTimer) and backend utils/consultationWindow.js so UI and server agree.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/utils/consultationWindow.js and backend src/utils/consultationWindow.js.
- **Source Reference:** `src/utils/consultationWindow.js`
- **Follow-Up Question:** Why enforce the join window on the backend too?

### Q155 [Project-Specific] What is appointmentSorting.js used for?
- **Simple Answer:** Deterministically orders and partitions appointments into upcoming (nearest first) and past (most recent first) groups across dashboards.
- **Detailed Answer:** Used consistently in PatientDashboard, DoctorDashboard, and Appointment pages.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/utils/appointmentSorting.js
- **Source Reference:** `src/utils/appointmentSorting.js`
- **Follow-Up Question:** Why keep sorting logic in a shared util instead of inline inside JSX?

### Q156 [Project-Specific] How does Home.js verify the logged-in user’s quick upload flow?
- **Simple Answer:** Selecting files calls reportsAPI.uploadReports with FormData + progress callback; polls getReportStatus every 1.5s; displays UploadProgressCard; refreshes recent uploads pills on completion.
- **Detailed Answer:** If logged out, clicking upload opens AuthModal ("login") instead of failing silently.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/components/Home.js
- **Source Reference:** `src/components/Home.js`
- **Follow-Up Question:** Why clear homePollTimerRef on component unmount?

### Q157 [Project-Specific] What does src/services/socket.js do on the frontend?
- **Simple Answer:** Manages a singleton Socket.IO client connection with auth token handshake so Navbar/NotificationDropdown, dashboards, and Appointment share one live socket.
- **Detailed Answer:** Avoids opening duplicate WebSocket connections from every component.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/services/socket.js
- **Source Reference:** `src/services/socket.js`
- **Follow-Up Question:** When must you reconnect or disconnect the socket?

### Q158 [Project-Specific] What happens in db.js on Windows specifically?
- **Simple Answer:** Sets public DNS servers (8.8.8.8, 1.1.1.1, 8.8.4.4) and forces IPv4 (family: 4) to prevent c-ares ECONNREFUSED/ENOTFOUND SRV lookup errors with MongoDB Atlas on Windows.
- **Detailed Answer:** On Linux (Render), it uses the platform’s native DNS resolver.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/config/db.js (lines 5–11, 57–59).
- **Source Reference:** `src/config/db.js`
- **Follow-Up Question:** Why does mongodb+srv:// rely on DNS SRV records?

### Q159 [Project-Specific] What does gmailOAuthController.js + EmailIntegration.js solve?
- **Simple Answer:** Provides a one-time OAuth 2.0 setup flow protected by GMAIL_SETUP_SECRET to authorize a Gmail sender and store its refresh token encrypted (AES-GCM) in MongoDB.
- **Detailed Answer:** Lets the backend send transactional email via the official Google Gmail HTTPS API without storing a user’s Gmail password.
- **Vaidyasthana Example:** vaidyasthana-node-backend/src/controllers/gmailOAuthService.js (and src/services/gmailOAuthService.js).
- **Source Reference:** `src/services/gmailOAuthService.js`
- **Follow-Up Question:** Why use OAuth 2.0 instead of basic Gmail password?

### Q160 [Project-Specific] What is the purpose of BMIPopup.js?
- **Simple Answer:** Lightweight client-side BMI calculator (weight / height²) opened from the floating button on Home, displaying category and an explicit screening disclaimer.
- **Detailed Answer:** Pure client computation — no backend API call required.
- **Vaidyasthana Example:** vaidyasthana-frontend/src/components/BMIPopup.js
- **Source Reference:** `src/components/BMIPopup.js`
- **Follow-Up Question:** Why show a screening disclaimer on BMI results?

### Q161 [Project-Specific] Why does the backend have a scripts/ directory with 17 utility scripts?
- **Simple Answer:** One-off operational scripts for bootstrapping superadmin, inspecting DB data, migrating schemas (working hours, DB name), and running targeted E2E verification checks.
- **Detailed Answer:** They are never imported by app.js/server.js — meant strictly for manual CLI execution by developers.
- **Vaidyasthana Example:** vaidyasthana-node-backend/scripts/
- **Source Reference:** `vaidyasthana-node-backend/scripts/`
- **Follow-Up Question:** Why should maintenance scripts support a read-only --inspect mode?

### Q162 [Project-Specific] Are there any uncommitted or partially wired features right now in the workspace?
- **Simple Answer:** Yes — Feature 4 (Notifications) has uncommitted changes across both repos (notificationController/Service/Model, smsService, whatsAppService, NotificationPreferencesModal, NotificationHistoryModal).
- **Detailed Answer:** Also, HospitalAdminDashboard’s Notification Logs tab was paused before applying, and SMS/WhatsApp remain inactive without provider credentials.
- **Vaidyasthana Example:** git status on vaidyasthana-node-backend and vaidyasthana-frontend.
- **Source Reference:** `vaidyasthana-frontend/src/components/NotificationDropdown.js`
- **Follow-Up Question:** Why is it important to disclose partial/unconfigured features honestly in an interview?

