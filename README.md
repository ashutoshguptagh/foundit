# FoundIt --- Campus Lost & Found

FoundIt is a campus-focused Lost and Found web application that helps
students report lost or found belongings, browse listings, and submit
claim requests. Administrators can review claims and manage listings.

## Features

### Student

-   Register and log in.
-   View a student dashboard with listing and claim information.
-   Report lost or found items with title, description, category,
    location, date, and optional photo.
-   Browse, search, and filter active listings.
-   View item details and submit claim requests.
-   Track claim status.

### Admin

-   View dashboard summary, registered users, listings, and claims.
-   Approve or reject claims.
-   Delete listings when required.
-   Approval marks the item as claimed and rejects other pending claims
    for it.

### Security

-   Password hashing with `bcryptjs`.
-   JWT authentication.
-   Role-based admin route protection.
-   Users cannot claim their own listings.
-   Duplicate claims for the same item by the same user are prevented.

## Technology Stack

  Layer            Technology
  ---------------- ---------------------------------------
  Frontend         HTML5, CSS3, Vanilla JavaScript
  Backend          Node.js, Express.js
  Database         MongoDB Atlas, Mongoose
  Authentication   JWT, bcryptjs
  Image upload     Multer (local uploads in development)

## Project Structure

``` text
FoundIt/
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── css/
│   ├── js/
│   ├── student/
│   └── admin/
├── backend/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── scripts/
│   ├── uploads/
│   ├── server.js
│   └── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Prerequisites

-   [Node.js LTS](https://nodejs.org/)
-   npm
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

Replace `YOUR_USERNAME` with your GitHub username. If you already have
the project locally, open its root directory in a terminal.

### 2. Install backend dependencies

``` bash
cd backend
npm install
```

### 3. Configure environment variables

Create `backend/.env` using `.env.example` as a reference.

``` env
PORT=5000
MONGODB_URI=mongodb+srv://<db-user>:<db-password>@<cluster-host>/foundit_db?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d

ADMIN_NAME=FoundIt Administrator
ADMIN_EMAIL=admin@foundit.com
ADMIN_PASSWORD=replace_with_a_strong_admin_password
```

**Important:** - Use a MongoDB Database Access user, not your Atlas
website login. - Replace all placeholders with your own values. -
URL-encode special characters in the database password when required. -
Never commit `.env`, database credentials, JWT secrets, or admin
passwords. - Configure Atlas Network Access to allow your backend host.

### 4. Create or update the admin account

From the `backend` directory:

``` bash
npm run seed:admin
```

The admin seed script uses the admin environment variables. Public
student registration should not allow users to select the admin role.

### 5. Start the backend

``` bash
npm run dev
```

Check `backend/package.json` for available scripts if `dev` is not
defined. The production start command is commonly:

``` bash
npm start
```

Open the local application URL configured by the server, commonly:

``` text
http://localhost:5000
```

If Express does not serve the frontend in your version, run the
`frontend` folder with a local static server and configure its API base
URL to point to the backend.

## Environment Variables

  Variable           Description
  ------------------ ---------------------------------------------------
  `PORT`             Backend port (commonly `5000`)
  `MONGODB_URI`      MongoDB connection string, targeting `foundit_db`
  `JWT_SECRET`       Secret used to sign JWTs
  `JWT_EXPIRES_IN`   Token lifetime (example: `1d`)
  `ADMIN_NAME`       Seeded administrator name
  `ADMIN_EMAIL`      Seeded administrator email
  `ADMIN_PASSWORD`   Seeded administrator password

## API Overview

The API is generally available under `/api`.

### Authentication

  Method   Endpoint               Description
  -------- ---------------------- ----------------------------
  POST     `/api/auth/register`   Register a student
  POST     `/api/auth/login`      Log in
  GET      `/api/auth/me`         Get the authenticated user

### Items

  -----------------------------------------------------------------------
  Method                  Endpoint                Description
  ----------------------- ----------------------- -----------------------
  GET                     `/api/items`            Browse/search/filter
                                                  listings

  GET                     `/api/items/:id`        Get item details

  POST                    `/api/items`            Create a listing
                                                  (authenticated;
                                                  multipart image field
                                                  `image`)

  DELETE                  `/api/items/:id`        Delete an item
                                                  (permission rules
                                                  apply)
  -----------------------------------------------------------------------

### Claims

  Method   Endpoint           Description
  -------- ------------------ ---------------------------
  POST     `/api/claims`      Submit a claim
  GET      `/api/claims/my`   Get current user's claims

### Admin

  Method   Endpoint                  Description
  -------- ------------------------- -------------------
  GET      `/api/admin/summary`      Dashboard summary
  GET      `/api/admin/users`        List users
  GET      `/api/admin/items`        List/manage items
  GET      `/api/admin/claims`       List claims
  PATCH    `/api/admin/claims/:id`   Review a claim

### Categories

  Method   Endpoint            Description
  -------- ------------------- ---------------------
  GET      `/api/categories`   Get item categories

Protected endpoints require an authentication token as expected by the
backend middleware. Check the route/controller implementation for exact
request bodies and response formats.

## Database Models

-   **User:** name, email, password hash, role (`student` or `admin`)
-   **Item:** title, description, type (`LOST` or `FOUND`), category,
    location, date, image path, status (`ACTIVE`, `CLAIMED`, or
    `CLOSED`), and poster
-   **Claim:** item, claimant, message, status (`PENDING`, `APPROVED`,
    or `REJECTED`), reviewer, and review timestamp
-   **Category:** category name

Collections are created as data is inserted. Default categories may be
initialized when the categories endpoint is first used, depending on the
backend implementation.

## Deployment

A typical deployment uses: - Static hosting for the frontend - A Node.js
web service for the backend - MongoDB Atlas for the database

Deployment checklist: 1. Push the project to a Git repository. 2. Deploy
the backend from the `backend` directory. 3. Add required environment
variables in the hosting provider. 4. Configure MongoDB Atlas network
access. 5. Set the frontend API base URL to the deployed backend URL. 6.
Configure backend CORS to allow the deployed frontend origin. 7. Test
registration, login, item creation, image upload, claim submission, and
admin review.

### Uploaded image storage

The development setup stores images locally in `backend/uploads`. Free
web-service hosts may use ephemeral storage, so uploaded files can
disappear after restart or redeploy. For production, use persistent
object storage and save the image URL in MongoDB.

## Troubleshooting

### MongoDB authentication failed

-   Verify the Database Access username and password.
-   URL-encode special characters in the password.
-   Confirm the database name in the URI.
-   Check Atlas Network Access settings.

### Frontend cannot reach the backend

-   Verify the frontend API base URL.
-   Confirm the backend is running.
-   Check CORS for the frontend origin.
-   Inspect browser Developer Tools → Network and Console.

### Admin login fails

-   Verify admin environment variables.
-   Run `npm run seed:admin` from the backend directory.
-   Confirm the admin exists in the database specified by `MONGODB_URI`.

### Uploaded images disappear

Local uploads may not persist on ephemeral hosting. Use object storage
for production.

## Contributing

Contributions, bug reports, and feature suggestions are welcome.

1.  Fork the repository.
2.  Create a feature branch.
3.  Make and test your changes.
4.  Submit a pull request with a clear description.

Do not commit credentials, private user data, or uploaded item photos.

## Roadmap

Potential future improvements: - Email verification and password reset -
Notifications for claim updates - Persistent cloud image storage - Admin
audit logs - Improved moderation and reporting - Automated matching of
lost and found listings

## License

No license has been specified yet. Add a `LICENSE` file and update this
section before distributing the project as open source.
