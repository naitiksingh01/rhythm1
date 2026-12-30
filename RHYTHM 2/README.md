# RHYTHM — Habit OS
Original habit tracker for the FSD Review 1 requirements.

## Run the demo
Serve the dist directory: `python3 -m http.server 8080 --directory dist`. Open http://localhost:8080. The refreshed login screen opens first for new visitors. Choose Explore demo workspace to load browser-local sample habits; no credentials needed. The sign-out button returns to login.

## Connect the real cloud backend
1. Create a MongoDB Atlas database and database user with access to the rhythm database. Keep the MongoDB URI private.
2. Create a Supabase project. Enable Email/Password authentication and configure the confirmation email settings. Obtain the project URL and public anon key.
3. In backend, copy .env.example to .env, set MONGODB_URI, SUPABASE_URL, SUPABASE_ANON_KEY and CLIENT_ORIGINS to the exact allowed frontend origin(s).
4. Run `npm install` then `npm start` in backend. Use a Node host (for example Render) for production, with the environment variables set securely. Run `npm test` to check streak and completion rules.
5. In RHYTHM Settings, save the backend API URL (without /api), then sign out. Register or sign in. Cloud data is scoped to the Supabase user id in every MongoDB operation. Supabase manages passwords and issues JWTs; Express validates tokens through Supabase Auth. For cloud sessions, token expiry requires signing in again.
6. Set the production Supabase email confirmation URL to the frontend origin and configure the backend CORS origin. Demo and cloud data are separate.

## API
- POST /api/auth/register: name, email, password
- POST /api/auth/login: email, password
- GET /api/habits
- POST /api/habits: name, category, frequency, goal, created (YYYY-MM-DD)
- PATCH /api/habits/:id
- DELETE /api/habits/:id
- POST /api/habits/:id/checkin: date, done
- GET /api/habits/:id/stats
- GET /api/analytics
- GET /health

Protected endpoints require Authorization: Bearer TOKEN. MongoDB uses Mongoose for persistence, atomic addToSet for unique check-ins and an aggregation pipeline for totals. Supabase replaces custom bcrypt/JWT issuance. Server streak logic is tested independently. The browser calculates charts and streaks from fetched dates for immediate feedback.

## Implementation notes
The static browser frontend is custom HTML/CSS/JavaScript rather than the proposed React/Chart.js/Axios stack. Daily and weekday schedules, current/longest streaks, completion analytics, historical check-ins, heatmap, CSV export, Pomodoro, dark mode, profile settings and sample workspace are implemented. Real authentication/data persistence require provisioned Supabase and MongoDB services. No cloud credentials are included. Backend integration requires deployment and live verification.
