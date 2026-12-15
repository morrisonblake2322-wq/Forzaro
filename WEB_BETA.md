# Forzaro 5.5 — private web beta

## Test on Windows now (independent of Android Studio)
Install Node.js 22+, extract this ZIP, open a terminal in the extracted folder and run `node server.mjs`. Visit http://127.0.0.1:8080. No npm install or credentials are required for local web mode. Use synthetic data and a test password. To run automated HTTP checks, stop the server and run `npm run test:smoke`.

## Hosted staging (not public production)
1. Create a fresh Supabase test project and run schema.sql in the SQL editor once. Set email confirmation and the exact staging HTTPS site and allowed redirect URL.
2. Choose a Docker-capable hosting provider, configure a private service with HTTPS and an access restriction that does not interfere with app bearer tokens or authentication redirects. Do not invite testers until the restriction is verified. Deploy the included Dockerfile. Set HOST=0.0.0.0, PORT to the hosting port, PUBLIC_ORIGIN to the exact HTTPS origin, SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY as environment variables. Store service role credentials as server-only secrets if testing deletion. Never commit .env or secret keys. Keep AI and Stripe credentials unset initially.
3. Check /health and open the site. Verify registration, confirmation, login, password reset, separate user data, synchronization and deletion using disposable accounts. /health only checks that the server is running; it does not verify upstream services.
4. Verify access restrictions, data isolation, backup and recovery, mobile layouts and account removal before expanding the beta. Test on Android and iPhone. Review SECURITY_CHECKLIST.md. No real payments or sensitive data yet.
5. Only after those checks, separately configure OpenAI with a supported model and Stripe test-mode credentials. Native billing and cloud integration are not ready.

## Current verification
15 HTTP smoke checks passed locally, including callback URL routing, static assets, missing secret/source routes, and rejection of unauthenticated or cross-origin sensitive requests. This is not a penetration test or a live cloud test. Docker image building, hosted deployment, browser tests and Android compilation remain unverified.
