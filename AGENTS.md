# FoundIt — Antigravity Project Context

Read this file before making changes. It summarizes the project so you do not need to rediscover its architecture on every task.

## Goal
FoundIt is a campus Lost and Found platform. Students report lost/found items, browse/search listings, and submit claims. Admins review claims and manage listings and student accounts.

## Stack and architecture
- Frontend: multipage HTML5, CSS3, Vanilla JavaScript. Do not introduce React, Angular, Vue, Next.js, TypeScript, or another frontend framework unless explicitly requested.
- Backend: Node.js + Express.js REST API.
- Database: MongoDB Atlas + Mongoose.
- Authentication: JWT + bcryptjs.
- Uploads: Multer; files currently stored in `backend/uploads`.
- Development: npm + nodemon.

## Repository layout
```text
FoundIt/
├── frontend/
│   ├── index.html, login.html, register.html
│   ├── student/              # student pages
│   ├── admin/                # admin pages
│   ├── css/style.css         # shared styles
│   └── js/                   # page scripts and shared API helper
├── backend/
│   ├── config/db.js
│   ├── models/               # User, Item, Claim, Category
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── scripts/createAdmin.js
│   ├── uploads/
│   └── server.js
├── .env                      # secrets; never commit or expose
├── .env.example
├── package.json
└── README.md
```

## Implemented functionality

### Student
- Register/login.
- Dashboard with listing counts and recent listings.
- Create LOST or FOUND listings with title, description, category, location, date and optional image.
- Browse/search/filter active listings.
- View item details.
- Submit a claim and view own claim statuses.

### Admin
- Admin provisioned by `npm run seed:admin`.
- Dashboard summary: students, listings, lost/found and pending claims.
- Review and approve/reject claims.
- View/delete listings.
- View registered students.

## API routes
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/items`
- `GET /api/items/:id`
- `POST /api/items` (authenticated; multipart image field: `image`)
- `DELETE /api/items/:id`
- `POST /api/claims`
- `GET /api/claims/my`
- `GET /api/admin/summary`
- `GET /api/admin/users`
- `GET /api/admin/items`
- `GET /api/admin/claims`
- `PATCH /api/admin/claims/:id`
- `GET /api/categories`

## Data model summary
- `User`: name, email, password hash, role (`student` or `admin`).
- `Item`: title, description, type (`LOST` or `FOUND`), category, location, date, image path, status (`ACTIVE`, `CLAIMED`, `CLOSED`), postedBy.
- `Claim`: item, claimant, message, status (`PENDING`, `APPROVED`, `REJECTED`), reviewer and review timestamp.
- `Category`: name.

Users cannot claim their own items. Duplicate claims for the same item/user are blocked by a unique compound index. Approving a claim marks the item `CLAIMED` and rejects its other pending claims.

## Setup and commands
Requirements: Node.js 20+ and access to a MongoDB Atlas cluster.

```bash
npm install
```

Copy `.env.example` to `.env`, then set:
- `MONGODB_URI` (Atlas URI with database name `foundit`)
- `JWT_SECRET` (long random secret)
- `JWT_EXPIRES_IN` (for example `1d`)
- `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`

Run:
```bash
npm run seed:admin
npm run dev
```
Open `http://localhost:5000`.

Never print, request, commit, or hardcode `.env` values. Do not ask the user to paste database passwords or full secret connection strings into chat. For Atlas `bad auth`, check the Atlas Database Access username/password (not Atlas website login), hostname, password URL encoding and Network Access IP allowlist.

## Development rules
1. Inspect relevant current files before editing; this context may not include later changes.
2. Preserve the multipage HTML/CSS/Vanilla JS architecture and existing conventions.
3. Reuse `frontend/js/api.js` for API calls, token handling, role checks, escaping and date formatting.
4. Reuse `frontend/css/style.css`; avoid duplicate page styles.
5. Keep API logic in Express routes/controllers and schemas in Mongoose models. Validate on the server.
6. Protect private routes with `protect`; admin routes with `protect` + `adminOnly`.
7. Never trust a client-supplied role. Public registration must create students only. Admin provisioning remains in the seed script unless explicitly redesigned.
8. Escape user-generated content before inserting it into HTML. Do not insert unescaped database content with `innerHTML`.
9. Do not expose student private details or hidden ownership-verification details publicly.
10. Keep changes focused. Avoid unrelated rewrites and unnecessary dependencies.
11. Run relevant checks after edits. Report files changed, tests/commands run and remaining manual steps.
12. If a requirement is ambiguous, ask one focused question.

## Known MVP limitations / future work
- JWT is stored in `localStorage`; production should consider secure httpOnly cookies, CSRF protection and session hardening.
- Uploads are local; production may require Cloudinary/S3/object storage and cleanup.
- Email verification, password reset, notifications, audit logs, moderation workflows and automated matching are not implemented.
- Current UI is an MVP, not a completed production accessibility/security audit.
- Categories are lazily seeded when the category collection is empty.

Do not claim future features already exist. Implement them only when requested.

## Response style
Be concise and implementation-focused. Do not repeat this entire project description in every task. Explain only relevant changes, decisions, commands and test results.
