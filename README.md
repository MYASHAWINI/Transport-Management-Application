# SBS Family – Smart Transport Management System

**Owners shown in the application:** ARUL · VENKATESH · GURU  
**Stack:** React 18 + Vite, Java 21 + Spring Boot 3, Spring Security/JWT, PostgreSQL 16.

This is an extensible full-stack project starter. It connects the React forms to Spring Boot REST endpoints and PostgreSQL. It is not represented as a certified, audited production system: real payment settlement, hardware, biometric identity matching, compliance/legal review, backups and deployment hardening must be completed and tested with the actual providers/devices.

## Modules implemented in this stage

- JWT sign-in and OWNER / MANAGER / CONDUCTOR roles.
- Owner-only creation/listing of OWNER, MANAGER and CONDUCTOR accounts (`/api/auth/users`); conductors are limited to fleet/staff/trip/attendance views and attendance entry, while finance, bookings, maintenance and admin functions are restricted to owner/manager.
- Fleet, staff, trips, tour bookings, collections, expenses, attendance, maintenance and compliance records.
- Fleet device registry for CCTV/NVR/GPS metadata and SIM recharge ledger.
- Live PostgreSQL dashboard totals; month-over-month, same-month-prior-year, year-over-year and daily comparison APIs.
- Monthly Excel upload for standardized column headers.
- Tour booking email notification when SMTP is enabled.
- Razorpay server-side order creation, checkout signature verification and signed webhook processing.
- UPI QR generation from the configured business VPA. UPI QR payment status is **not** automatically verified; reconcile it against the bank/provider before marking a booking paid.

## Requirements

- Java 21
- Maven 3.9+
- Node.js 20+
- Docker Desktop with Docker Compose

## Run with Docker Compose (recommended local setup)

1. Copy `.env.example` to `.env` in this project root.
2. Set a local DB password and a random JWT secret (at least 32 bytes). Keep provider secrets private.
3. Build and start the database, backend and Nginx-served frontend:

   ```bash
   docker compose up -d --build
   ```

4. Open `http://localhost:5173`. The frontend proxies `/api` requests to the backend. The backend is also available at `http://localhost:8080` for local API testing.

For hot-reload frontend development, run `cd frontend && npm install && npm run dev`; the Vite development server proxies `/api` to `http://localhost:8080`. For local backend development without Docker, start PostgreSQL separately, set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, then run `cd backend && mvn spring-boot:run`.

## First owner setup

While `APP_BOOTSTRAP_ENABLED=true`, make one request using Postman/curl:

```http
POST http://localhost:8080/api/auth/register-owner
Content-Type: application/json
```

```json
{
  "fullName": "SBS Family Owner",
  "email": "owner@sbsfamily.in",
  "password": "Use-A-Unique-Password-Here"
}
```

Sign in through the UI. Then set `APP_BOOTSTRAP_ENABLED=false` and restart the backend. Do not leave public owner registration enabled on a public server. An OWNER can create MANAGER and CONDUCTOR accounts from **User Access**.

## Payment setup

### Razorpay

Set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and `RAZORPAY_WEBHOOK_SECRET` on the backend only. Configure the Razorpay webhook URL as:

`https://YOUR_API_DOMAIN/api/payments/razorpay/webhook`

Subscribe to `payment.captured` and `payment.failed`. Use test-mode credentials first. The browser receives only the public key ID; the secret remains server-side. Test the checkout signature and webhook using Razorpay's official test environment before accepting real money.

### UPI QR

Set `UPI_VPA` to the business's verified UPI ID and `UPI_PAYEE_NAME` to the registered payee name. The app creates a dynamic UPI intent QR with the booking amount. A generic UPI QR does not provide a trusted payment callback to this application; staff must verify the bank credit and enter the UTR/reference in the reconciliation control. Never mark a booking paid merely because the QR was scanned.

## Email setup

Set `MAIL_ENABLED=true`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, and `MAIL_FROM`. Booking confirmation mail is attempted only when the customer supplied an email address. Email failure does not undo a saved booking.

## API reference

- `POST /api/auth/register-owner` (only while bootstrap enabled)
- `POST /api/public/bookings` (public tour enquiry; no price/payment confirmation until SBS Family quotes and confirms)
- `POST /api/auth/login`, `GET /api/auth/me`
- `GET/POST /api/auth/users` (OWNER only)
- `GET/POST/PUT/DELETE /api/buses`
- `GET/POST /api/staff`, `GET/POST /api/trips`
- `GET/POST /api/bookings`, `PUT /api/bookings/{id}/quote` (owner/manager quote confirmation)
- `GET/POST /api/finance/collections`, `GET/POST /api/finance/expenses`
- `GET/POST /api/attendance`, `/api/maintenance`, `/api/compliance`
- `GET/POST /api/devices`, `GET/POST /api/sim-recharges`
- `GET /api/dashboard/summary?from=2026-12-01&to=2026-12-31`
- `GET /api/dashboard/compare?year=2026&month=12`
- `GET /api/dashboard/year-compare?year=2026`
- `GET /api/dashboard/daily-compare?date=2026-12-15`
- `POST /api/import/monthly?year=2026&month=12` (multipart field `file`)
- `POST /api/payments/razorpay/order`, `POST /api/payments/razorpay/verify`
- `POST /api/payments/razorpay/webhook` (signed provider webhook)
- `POST /api/payments/upi/qr`, `POST /api/payments/upi/reconcile`, `GET /api/payments/transactions`

## Excel import format

The importer reads the first worksheet with a header row. Recognized headers (case-insensitive): `date`, `busNumber`, `route`, `driver`, `conductor`, `collection`, `expense`, `expenseCategory`, `notes`. Unrecognized workbooks must not be silently guessed. Your legacy workbook contains differently structured sheets; create and test a sheet-specific mapping/preview before migrating those records. This starter importer does not yet provide duplicate detection or transactional all-or-nothing import.

The public booking route is not rate-limited in this starter; add rate limiting, abuse monitoring and bot protection before exposing it publicly.

## Hardware and privacy boundaries

- **CCTV:** the registry stores camera/NVR metadata. Live playback requires the exact NVR/VMS vendor API, secure stream gateway, network configuration and user permissions. Never expose camera RTSP credentials in browser code.
- **Face / biometric attendance:** this release stores attendance events only. It does not perform face matching or claim to authenticate identity. Integrate a consent-based vendor/device with liveness detection, encrypted templates, access controls, retention policy and legal review.
- **SIM recharge:** this release is a SIM/recharge ledger. Automated recharge requires a contracted operator/aggregator API; do not store OTPs or telecom account passwords.

## Production deployment checklist

- Use managed PostgreSQL, TLS, private networking, automated backups and tested restore procedures.
- Replace all local secrets; store secrets in a secret manager; set `APP_BOOTSTRAP_ENABLED=false`.
- Set the exact production `FRONTEND_ORIGIN`; serve frontend and API over HTTPS.
- Use database migrations (Flyway/Liquibase) rather than relying on `ddl-auto=update` for production.
- Add audit logs, rate limiting, structured monitoring, alerting, dependency scanning, CSRF review for any cookie auth, and a disaster recovery plan.
- Review Indian payment, tax, data-protection, employment and transport regulations with qualified professionals before real-world operation.
