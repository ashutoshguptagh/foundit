# FoundIt --- Campus Lost & Found

🌐 Live Demo: https://foundit-52mu.onrender.com

Screenshots:
<img width="1900" height="870" alt="image" src="https://github.com/user-attachments/assets/58fba26a-9bc7-451c-a7d7-700e5ddd93b9" />

<img width="1896" height="867" alt="image" src="https://github.com/user-attachments/assets/1461ce12-e905-44ea-bd11-f534a230942b" />


<img width="1916" height="871" alt="image" src="https://github.com/user-attachments/assets/367fbc2e-f371-4ed1-9c8c-8a5af3d51309" />


**FoundIt** is a campus-focused Lost & Found web application where
students can report lost or found belongings, browse listings, and
submit claims. Administrators can review claims and manage listings.

## Features

### Student

-   Register and log in.
-   View listing and claim information on the dashboard.
-   Report lost or found items with title, description, category,
    location, date, and optional photo.
-   Browse, search, and filter active listings.
-   View item details, submit claims, and track claim status.

### Admin

-   View dashboard summary, users, listings, and claims.
-   Approve or reject claims and delete listings when required.
-   Approval marks the item as claimed and rejects other pending claims
    for that item.

### Security

-   Password hashing with `bcryptjs`.
-   JWT authentication and role-based admin protection.
-   Users cannot claim their own listings.
-   Duplicate claims for the same item by the same user are prevented.

## Technology Stack

  Layer            Technology
  ---------------- -------------------------------------------
  Frontend         HTML5, CSS3, Vanilla JavaScript
  Backend          Node.js, Express.js
  Database         MongoDB Atlas, Mongoose
  Authentication   JWT, bcryptjs
  Image uploads    Multer (local storage during development)

## Project Structure

``` text
FoundIt/
├── backend/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── scripts/
│   ├── uploads/
│   └── server.js
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── css/
│   ├── js/
│   ├── student/
│   └── admin/
├── .env
├── .env.example
├── .gitignore
├── AGENTS.md
├── package.json
├── package-lock.json
├── prompts.md
└── README.md
```

> The current project uses the root-level `package.json` and
> `package-lock.json`. Run npm commands from the repository root.

## Prerequisites

-   [Node.js LTS](https://nodejs.org/) and npm
-   [MongoDB Atlas](https://www.mongodb.com/atlas) or a local MongoDB
    server
-   Git (optional)

Check installation:

``` bash
node --version
npm --version
```

## Getting Started

### 1. Clone the repository

``` bash
git clone https://github.com/YOUR_USERNAME/FoundIt.git
cd FoundIt
```

Replace `YOUR_USERNAME` with your GitHub username. If the project is
already on your computer, open the FoundIt root folder.

### 2. Install dependencies

``` bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root, using `.env.example` as a
template:

``` env
PORT=5000
MONGODB_URI=mongodb+srv://<db-user>:<db-password>@<cluster-host>/foundit_db?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d

ADMIN_NAME=FoundIt Administrator
ADMIN_EMAIL=admin@foundit.com
ADMIN_PASSWORD=replace_with_a_strong_admin_password
```

**Configuration notes:** - Use a MongoDB **Database Access** user, not
your Atlas website login. - Replace all placeholders with your own
values. - URL-encode special characters in the database password when
needed. - Never commit `.env`, database credentials, JWT secrets, or
admin passwords. - Configure Atlas **Network Access** to allow the
backend host.

### 4. Create the admin account

Run from the project root:

``` bash
npm run seed:admin
```

The seed script uses the admin environment variables. Student
registration must not allow users to select the `admin` role.

### 5. Run locally

Development:

``` bash
npm run dev
```

Production start:

``` bash
npm start
```

The app commonly runs at `http://localhost:5000`. Use the URL and port
printed by your server if they differ. If Express does not serve the
frontend in your setup, run `frontend` with a local static server and
set its API base URL to the backend.

## Environment Variables

  Variable           Description
  ------------------ ----------------------------------------------------
  `PORT`             Backend port; Render provides a port in production
  `MONGODB_URI`      MongoDB connection string for `foundit_db`
  `JWT_SECRET`       Secret used to sign JWTs
  `JWT_EXPIRES_IN`   Token lifetime, for example `1d`
  `ADMIN_NAME`       Admin name used by the seed script
  `ADMIN_EMAIL`      Admin email used by the seed script
  `ADMIN_PASSWORD`   Admin password used by the seed script

## Application Workflow

1.  A student registers and logs in.
2.  A student creates a lost or found listing.
3.  Students browse and search listings.
4.  A student submits a claim for an item they do not own.
5.  An administrator reviews the claim.
6.  If approved, the item is marked as claimed and other pending claims
    for it are rejected.

## API Reference

The API is generally available under `/api`. Protected endpoints require
authentication. Check the corresponding route/controller for exact
request bodies and response formats.

### Authentication

  Method   Endpoint               Description
  -------- ---------------------- ----------------------------
  `POST`   `/api/auth/register`   Register a student
  `POST`   `/api/auth/login`      Log in
  `GET`    `/api/auth/me`         Get the authenticated user

### Items

  -----------------------------------------------------------------------
  Method                  Endpoint                Description
  ----------------------- ----------------------- -----------------------
  `GET`                   `/api/items`            Browse, search, and
                                                  filter listings

  `GET`                   `/api/items/:id`        Get item details

  `POST`                  `/api/items`            Create listing;
                                                  authenticated,
                                                  multipart image field
                                                  `image`

  `DELETE`                `/api/items/:id`        Delete an item, subject
                                                  to permission rules
  -----------------------------------------------------------------------

### Claims

  Method   Endpoint           Description
  -------- ------------------ ---------------------------
  `POST`   `/api/claims`      Submit a claim
  `GET`    `/api/claims/my`   Get current user's claims

### Admin

  Method    Endpoint                  Description
  --------- ------------------------- -------------------
  `GET`     `/api/admin/summary`      Dashboard summary
  `GET`     `/api/admin/users`        List users
  `GET`     `/api/admin/items`        List/manage items
  `GET`     `/api/admin/claims`       List claims
  `PATCH`   `/api/admin/claims/:id`   Review a claim

### Categories

  Method   Endpoint            Description
  -------- ------------------- ---------------------
  `GET`    `/api/categories`   Get item categories

## Database Models

-   **User:** name, email, password hash, role (`student` or `admin`)
-   **Item:** title, description, type (`LOST` or `FOUND`), category,
    location, date, image path, status (`ACTIVE`, `CLAIMED`, or
    `CLOSED`), poster
-   **Claim:** item, claimant, message, status (`PENDING`, `APPROVED`,
    or `REJECTED`), reviewer, review timestamp
-   **Category:** category name

Collections are created as data is inserted. Default categories may be
initialized by the categories endpoint, depending on the backend
implementation.

## Deployment

Recommended architecture:

-   **Frontend:** static hosting (for example, Vercel)
-   **Backend:** Node.js/Express Web Service on Render
-   **Database:** MongoDB Atlas

### Render backend settings

Because `package.json` is in the repository root, use:

  Setting          Value
  ---------------- -------------------------------
  Root Directory   Leave blank (repository root)
  Build Command    `npm install`
  Start Command    `npm start`

Add backend environment variables in Render's **Environment** settings.
Do not upload or commit your local `.env` file.

### Frontend API URL and CORS

Set the frontend API base URL to the deployed Render backend, including
`/api` if expected by your frontend, for example:

``` text
https://YOUR-BACKEND.onrender.com/api
```

Configure backend CORS to allow the exact deployed frontend origin, such
as:

``` text
https://YOUR-FRONTEND.vercel.app
```

The backend must read any configured CORS environment variable for it to
take effect. Redeploy after changing hosting environment variables.

### MongoDB Atlas

-   Verify the Database Access username and password.
-   Confirm the URI targets `foundit_db`.
-   Allow the deployed backend through Atlas Network Access.
-   Keep the connection string private.

### Deployment checklist

-   [ ] Push the project to a Git repository.
-   [ ] Deploy the backend as a Render Node.js Web Service.
-   [ ] Add backend environment variables in Render.
-   [ ] Configure Atlas Network Access.
-   [ ] Set the frontend API URL to the Render backend.
-   [ ] Configure CORS for the frontend origin.
-   [ ] Test registration, login, listing creation, image upload, claim
    submission, and admin review.

### Image storage

Multer currently stores development uploads locally in
`backend/uploads`. Free hosting may use ephemeral storage, so images can
disappear after a restart or redeploy. For production, use persistent
object storage and save the image URL in MongoDB.

## Security Recommendations

-   Keep `.env` out of version control.
-   Use a strong, unique JWT secret and admin password.
-   Never expose MongoDB credentials in frontend code.
-   Restrict admin routes to authorized admins.
-   Allow only trusted frontend origins through CORS.
-   Use persistent cloud storage for production uploads.

## Troubleshooting

### MongoDB connection failed

-   Check Atlas Database Access credentials.
-   URL-encode special characters in the password.
-   Verify cluster host and database name in the URI.
-   Check Atlas Network Access.

### Frontend cannot connect to backend

-   Verify the API base URL and backend service status.
-   Check CORS configuration.
-   Inspect browser Developer Tools → Network and Console.

### Admin login fails

-   Verify admin environment variables.
-   Run `npm run seed:admin` from the project root.
-   Confirm the admin exists in the database specified by `MONGODB_URI`.

### Uploaded images disappear

Local uploads may not persist on ephemeral hosting. Use persistent
object storage for production.

## Roadmap

Potential future enhancements:

-   Email verification and password reset
-   Claim status notifications
-   Persistent cloud image storage
-   Admin audit logs
-   Improved moderation and reporting
-   Automated matching of lost and found listings
