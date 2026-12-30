# RHYTHM | FSD review checklist

## GitHub
1. Extract this ZIP. Open the RHYTHM folder in VS Code.
2. Create a new empty GitHub repository called rhythm-habit-tracker.
3. Open Terminal in the extracted RHYTHM folder and run:
   git init
   git add .
   git commit -m "Initial FSD habit tracker"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/rhythm-habit-tracker.git
   git push -u origin main
4. Never commit backend/.env. The included .gitignore excludes it.

## Local demo
From the project root:
   python3 -m http.server 8080 --directory dist
Open http://localhost:8080. The redesigned login is the first screen; choose Explore demo workspace to open the sample dashboard. Use sign-out to return.

## Real cloud stack
MongoDB Atlas: create a database deployment, database user, and appropriately restricted network access. Copy its MongoDB URI.
Supabase: create a project, enable email/password Auth, configure email confirmation, copy project URL and anon key.
On macOS, in the project root:
   cd backend
   cp .env.example .env
Edit .env using VS Code: set MONGODB_URI, SUPABASE_URL, SUPABASE_ANON_KEY, and CLIENT_ORIGINS=http://localhost:8080.
   npm install
   npm test
   npm start
In RHYTHM > Settings set API URL to http://localhost:3001. Sign out; create an account, confirm email if required, then sign in.
Create a habit, check it, refresh, then inspect the MongoDB habits collection and the Supabase Auth users list to prove persistence.
For deployment use a Node-compatible web service with root directory backend and start command npm start. Add .env variables through deployment environment settings; use the deployed frontend origin in CLIENT_ORIGINS. Set API URL to the deployed HTTPS backend.

## Demo order (3–5 minutes)
1. Explain why a visible record of habit consistency matters.
2. Register/login (show live authentication only after real services work).
3. Create a habit and choose category, schedule and goal.
4. Check it in, undo, edit, and demonstrate persistence after refresh.
5. Show current and longest streak, analytics, calendar, and CSV export.
6. Show Postman requests and server/source structure.
7. Show focus timer as an extra feature.

## Viva
- REST API: HTTP endpoints for CRUD and check-ins.
- JWT: Supabase issues an access token; Express validates it and scopes queries by user ID.
- MongoDB: Mongoose model stores habits, user IDs, and date arrays; aggregation calculates counts.
- Streak: consecutive scheduled dates with check-ins; weekdays skip weekends.
- Idempotency: MongoDB addToSet prevents duplicate check-ins.
- CORS: restricts browser requests to approved frontend origins.
- Demo vs cloud: demo stores sample data in localStorage; cloud uses actual database and Supabase Auth.

## Important
The current frontend is custom HTML/CSS/JS, not React/Chart.js/Axios as proposed in Review 1. Supabase handles passwords and JWT issuance instead of a custom bcrypt module. Explain these changes honestly and confirm your teacher accepts them. The updated frontend passed render smoke tests (login/signup, demo, check-in, analytics and logout); five server-side streak/analytics unit tests passed. The live backend must be provisioned and tested before presenting real cloud authentication and persistence. GitHub repository is not yet created.
