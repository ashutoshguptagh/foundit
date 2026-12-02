# FoundIt --- Full Project AI Prompts

Use these prompts in Antigravity, Cursor, or another AI coding
assistant. Run them one at a time from the FoundIt project root. Review
the proposed changes and test before accepting them.

------------------------------------------------------------------------

## Prompt 1 --- Build and Complete the Full FoundIt Application

``` text
You are a senior full-stack developer. Work on my existing project named FoundIt, a campus Lost and Found web application.

Before changing anything:
1. Read the root README.md and AGENTS.md if present.
2. Inspect the existing frontend and backend structure and understand the current implementation.
3. Keep existing working functionality. Do not rewrite the project unnecessarily.
4. If a required feature is already implemented, verify it and improve only if needed.

Required technology stack:
- Frontend: HTML5, CSS3, Vanilla JavaScript only.
- Backend: Node.js, Express.js.
- Database: MongoDB Atlas with Mongoose.
- Authentication: JWT and bcryptjs.
- Image upload: Multer during development.
- Do not use React, Angular, Vue, or a frontend framework.
- Avoid unnecessary dependencies.

Implement or complete the following:

STUDENT FEATURES
- Student registration and login with validation.
- Student dashboard with summary counts and recent activity/listings.
- Create LOST and FOUND listings with title, description, category, location, date, and optional image.
- Browse active listings with search and filters for type/category.
- Item details page.
- Submit a claim request with a message.
- My Claims page showing claim status.
- Prevent users from claiming their own listings.
- Prevent duplicate claims for the same item by the same user.

ADMIN FEATURES
- Separate protected admin dashboard.
- Admin summary counts for users, listings, lost/found items, and pending claims.
- View, search, and manage item listings.
- View registered users.
- Review claims and approve or reject them.
- When a claim is approved, mark the item as claimed and reject other pending claims for that item.
- Only authorized admin users can access admin APIs and pages.

BACKEND
- Use clear routes, controllers, models, and middleware.
- Validate request data and handle errors consistently.
- Use secure password hashing and JWT authentication.
- Ensure public registration cannot assign the admin role.
- Use environment variables for secrets and database configuration.
- Keep API responses consistent and understandable.

FRONTEND
- Maintain a clean, modern, responsive campus-oriented UI.
- Make all pages work on desktop, tablet, and mobile.
- Use accessible labels, keyboard-friendly controls, loading states, empty states, and user-friendly error messages.
- Ensure navigation and links work across all pages.
- Keep API calls centralized in the existing API helper if available.

DELIVERABLES
- Implement changes in the existing files and create only necessary files.
- Update README.md with accurate setup instructions and API documentation.
- Update AGENTS.md if present so it reflects the actual architecture and features.
- Do not claim a feature is complete unless you implemented and verified it.
- At the end, summarize changed files, completed features, setup commands, and any remaining work.
```

------------------------------------------------------------------------

## Prompt 2 --- Full Project Audit, Testing, and Bug Fixing

``` text
Act as a senior QA engineer and full-stack debugging specialist for my FoundIt project.

First read README.md and AGENTS.md if present. Inspect the actual codebase before making changes. Do not assume the project structure or invent files.

Project stack:
- HTML, CSS, Vanilla JavaScript
- Node.js and Express
- MongoDB Atlas and Mongoose
- JWT and bcryptjs
- Multer for development image uploads

Perform a complete end-to-end audit:

1. FRONTEND
- Check every HTML page, navigation link, form, button, and script reference.
- Check responsive layouts at widths around 320px, 375px, 390px, 430px, tablet, and desktop.
- Check for console errors, broken routes, missing elements, and incorrect API calls.
- Verify validation, loading indicators, empty states, and error messages.
- Check that mobile cards are compact and the mobile menu button is aligned to the left if this design is already required.

2. AUTHENTICATION AND AUTHORIZATION
- Test registration, login, logout, and current-user retrieval.
- Verify password hashing and JWT handling.
- Confirm students cannot access admin APIs.
- Confirm public registration cannot create admin accounts.
- Check token expiry and invalid-token handling.

3. ITEMS AND CLAIMS
- Test creating LOST and FOUND items.
- Test listing, searching, filtering, item details, and image upload.
- Test claim submission and My Claims.
- Verify users cannot claim their own item.
- Verify duplicate claims are blocked.
- Test admin approval and rejection.
- Verify approval marks the item as claimed and rejects other pending claims.
- Check deletion permissions and invalid item IDs.

4. DATABASE AND API
- Inspect Mongoose schemas, validation, indexes, and relationships.
- Check missing fields, invalid input, duplicate email, and database connection failures.
- Verify environment variables are handled safely.
- Check API status codes and error responses.
- Check CORS and production configuration.

5. SECURITY AND DEPLOYMENT READINESS
- Look for hardcoded secrets, unsafe role assignment, exposed credentials, and sensitive data in responses.
- Check file upload type/size validation.
- Check path handling and authorization for uploaded files.
- Identify limitations of local uploads on ephemeral hosting.
- Do not expose `.env` or credentials in logs or commits.

Make fixes for confirmed problems while preserving the existing architecture and UI. Do not perform unrelated redesigns or add large dependencies without a clear reason.

Run available tests, linting, and build checks. If a test cannot be run because credentials, external services, or configuration are unavailable, state that clearly and provide the exact manual test steps.

At the end provide:
- Bugs found and fixed
- Files changed
- Tests run and results
- Remaining risks or manual checks
- A concise acceptance checklist for student and admin workflows
```

------------------------------------------------------------------------

## Prompt 3 --- Production Deployment and Final Project Preparation

``` text
Act as a senior DevOps and application security engineer. Prepare my existing FoundIt project for a reliable production deployment without changing its technology stack.

Read README.md and AGENTS.md first. Inspect the real project and deployment configuration before editing.

Project stack:
- Frontend: HTML, CSS, Vanilla JavaScript
- Backend: Node.js, Express
- Database: MongoDB Atlas with Mongoose
- Authentication: JWT and bcryptjs
- Image upload: currently Multer/local uploads unless the project has already been changed

Deployment target:
- Frontend may be deployed to Netlify, Vercel, or another static hosting provider.
- Node.js backend may be deployed to Render or another Node hosting provider.
- MongoDB Atlas is the database.

Tasks:

1. PRODUCTION CONFIGURATION
- Ensure the backend listens on process.env.PORT and on an appropriate host.
- Verify npm start and npm run dev scripts.
- Separate local and production environment configuration.
- Ensure frontend API base URL can be configured for production.
- Ensure no localhost API URL is hardcoded in production code.
- Configure CORS using explicit allowed origins from environment variables.
- Support the deployed frontend origin and local development origins without allowing unintended origins.

2. SECRETS AND DATABASE
- Use environment variables for MongoDB URI, JWT secret, and admin seed credentials.
- Verify `.env` is excluded from Git.
- Provide a safe `.env.example` with placeholders only.
- Confirm the backend connects to the intended database name.
- Do not print or expose secrets.
- Do not delete or migrate existing database records without explicit approval.

3. IMAGE STORAGE
- Review current Multer upload handling.
- Explain whether uploaded files persist on the selected host.
- If local storage is ephemeral, prepare a clean storage abstraction for a cloud object/image storage provider, but do not invent API keys or make external account changes.
- Validate file type and size.
- Store image URLs/paths safely in MongoDB.

4. DEPLOYMENT DOCUMENTATION
- Update README.md with exact build/start commands based on the actual package.json.
- Document environment variables for frontend and backend.
- Document CORS setup, MongoDB Atlas Network Access, and deployment steps.
- Add health-check guidance if a health endpoint exists or can be safely added.
- Document free-tier limitations such as service sleeping, cold starts, and ephemeral filesystem where relevant.

5. FINAL VALIDATION
- Check frontend production API URL.
- Check backend start command.
- Check CORS configuration.
- Check environment variable names match the code.
- Verify deployment does not require secrets in source code.
- Run tests and available build checks.

Do not claim deployment is live unless you actually deploy it with authorized tools. Do not commit secrets or modify production data.

At the end, provide:
- Exact deployment settings for the selected hosting configuration
- Environment variable names (values must remain private)
- Files changed
- Validation results
- Remaining manual steps the project owner must perform
```

------------------------------------------------------------------------

## How to use

1.  Save this file as `prompts.md` in the FoundIt project root, beside
    `README.md`.
2.  Open the project in Antigravity.
3.  Run Prompt 1 first, then Prompt 2, then Prompt 3.
4.  Review changes and test the application after each prompt.
5.  Keep `README.md` and `AGENTS.md` updated as the project changes.
