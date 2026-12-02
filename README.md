# FoundIt – Lost and Found Platform

A simple full-stack campus lost-and-found application built with HTML, CSS, Vanilla JavaScript, Node.js, Express, and MongoDB Atlas.

## Requirements
- Node.js 20 or newer
- MongoDB Atlas account
- npm

## 1. Install
```bash
npm install
```

## 2. Configure MongoDB Atlas
1. Create a free MongoDB Atlas cluster.
2. Create a database user and password.
3. In Network Access, add your current IP address. For temporary development only, `0.0.0.0/0` allows access from anywhere; restrict this before production.
4. Copy the Node.js connection string.
5. Copy `.env.example` to `.env` and replace the values. URL-encode special characters in the database password.
6. Use a long, random JWT_SECRET. Never commit `.env`.

## 3. Create the admin account
Set ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD in `.env`, then run:
```bash
npm run seed:admin
```
The script creates or updates the configured admin account.

## 4. Run
```bash
npm run dev
```
Open http://localhost:5000

## Main API routes
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me`
- GET `/api/items`
- POST `/api/items` (multipart form, image field: `image`)
- GET `/api/items/:id`
- DELETE `/api/items/:id`
- POST `/api/claims`
- GET `/api/claims/my`
- GET `/api/admin/claims`
- PATCH `/api/admin/claims/:id`
- GET `/api/admin/summary`
- GET `/api/admin/users`
- GET `/api/categories`

## Notes
- The first version stores uploaded images on the server in `backend/uploads`. This is suitable for local development, but use object storage (such as S3 or Cloudinary) for production deployments with ephemeral filesystems.
- JWT is stored in `localStorage` for this learning MVP. For a production application, consider secure, httpOnly cookies, CSRF protection, email verification, password reset, audit logging, and stronger moderation controls.
- Claim approval is an admin action in this starter. Arrange a safe handover process; do not expose private contact details publicly.
