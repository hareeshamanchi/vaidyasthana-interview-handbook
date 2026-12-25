# Performance & Response-Time Analysis

> **Honesty notice:** End-to-end production response times, throughput, and concurrency benchmarks have **NOT** been formally measured yet. No synthetic latency numbers are invented here.

## Key Performance Concepts (Interview Basics)
- **Response Time:** Total time from client sending a request until the full response arrives.
- **Latency:** Delay before data transfer starts (network RTT, DNS, TLS, cold starts).
- **Throughput:** Successful requests/operations completed per second (RPS).
- **Concurrent Users:** Active users hitting the system simultaneously.
- **DB Query Time:** Time MongoDB spends executing a query (check via `.explain("executionStats")`).
- **AI Processing Time:** External OCR (Azure Document Intelligence) + LLM (Azure OpenAI) wall-clock time (typically seconds, handled asynchronously).

## Architecture-Level Observations from Source Code
- **Frontend Production Bundle (measured from CRA `npm run build` on `feat/premium-navbar`):**
  - `main.*.js`: **288.65 kB gzipped**
  - `main.*.css`: **58.68 kB gzipped**
  - `453.*.chunk.js`: **1.77 kB gzipped**
- **Async Upload UX:** `Home.js` polls `GET /api/reports/:id/status` every **1500 ms** (max 80 polls) so OCR/LLM latency does not block the HTTP POST request.
- **Document Intelligence Polling:** `documentIntelligenceService.js` overrides the SDK default 5 s poll interval to `updateIntervalInMs: 1000` to cut idle wait.
- **Streaming PDFs:** `prescriptionPdfGenerator.js` pipes PDFKit directly to Express `res` instead of buffering the full PDF in RAM.
- **Compound Indexes Present:** `Notification` (`{ userId: 1, isRead: 1, createdAt: -1 }`, `{ hospitalId: 1, createdAt: -1 }`), `User` (`{ role: 1, status: 1 }`, `{ role: 1, verificationStatus: 1 }`, `{ status: 1, createdAt: -1 }`), `Appointment` (partial unique slot index), `PhoneOtp` (TTL index).

## Potential Bottlenecks to Know for Interviews
1. **Per-request DB lookup in `protect()`:** Adds 1 indexed `User.findById()` per protected call (mitigate later with short-TTL Redis cache invalidated on `tokenVersion` bump).
2. **Multer `memoryStorage()` (25 MB limit):** Multiple simultaneous large PDFs spike RAM (mitigate with streaming/direct Azure SAS PUT uploads).
3. **4 In-Process `setInterval` Workers:** Run on every replica if horizontally scaled (mitigate with BullMQ + Redis or leader lock).
4. **Render Free/Cold Start:** First request after idle spin-down can experience cold-start latency.
5. **Unbounded Lists:** Ensure large admin/history queries always enforce `page`/`limit` pagination and field projections.

## Safe Optional Local Benchmark Script (Read-Only `/api/health`)
```js
// Save locally as bench_health.js and run ONLY against localhost or staging!
const target = process.argv[2] || "http://localhost:5000/api/health";
const runs = 20;
(async () => {
  const times = [];
  for (let i = 0; i < runs; i++) {
    const t0 = performance.now();
    const res = await fetch(target);
    await res.text();
    times.push(performance.now() - t0);
  }
  times.sort((a, b) => a - b);
  const avg = times.reduce((a, b) => a + b, 0) / times.length;
  console.log({ runs, minMs: times[0].toFixed(1), p50Ms: times[Math.floor(runs * 0.5)].toFixed(1), p95Ms: times[Math.floor(runs * 0.95)].toFixed(1), maxMs: times[runs - 1].toFixed(1), avgMs: avg.toFixed(1) });
})();
```
