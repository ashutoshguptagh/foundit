# QwikQueue -- Antigravity Competition Prompts

Use these three prompts in sequence to demonstrate the development of
QwikQueue: backend implementation, Supabase integration, and
production-readiness checks.

------------------------------------------------------------------------

## Prompt 1 -- Build the Backend

You are a senior Python FastAPI backend developer.

Build the backend for my project **QwikQueue -- Smart Queue Management
System**.

### Technology Stack

-   Python FastAPI
-   REST APIs
-   Supabase PostgreSQL
-   Supabase Authentication
-   Python Supabase SDK

### Requirements

First inspect my existing project directory. Do not overwrite or delete
existing working code.

Implement the essential backend features:

1.  Authentication APIs for admin registration, login, logout and
    profile.
2.  Queue token generation with customer name, service type, token
    number and status.
3.  Token statuses: `waiting`, `serving`, `completed` and `skipped`.
4.  APIs to fetch waiting tokens, call the next token and update token
    status.
5.  Customer API to check token status without login.
6.  Dashboard statistics for total, waiting, serving and completed
    tokens.
7.  Service management APIs.

Organize the backend using this structure:

``` text
backend/
  app/
    main.py
    config.py
    database.py
    auth.py
    dependencies.py
    routers/
      auth.py
      tokens.py
      dashboard.py
      services.py
  requirements.txt
  .env.example
  README.md
```

Keep the implementation simple, beginner-friendly and modular.

Add input validation, error handling, CORS configuration and Swagger
documentation.

Do not add unnecessary features such as payments, WhatsApp or AI.

Implement the core backend first. Do not claim anything is tested unless
you actually test it.

------------------------------------------------------------------------

## Prompt 2 -- Connect Supabase Database

Now integrate my existing QwikQueue FastAPI backend with Supabase
PostgreSQL and Supabase Authentication.

First inspect the existing backend and reuse the working code. Do not
rebuild the project from scratch or overwrite working features.

### Requirements

1.  Connect FastAPI to Supabase using environment variables.
2.  Create the required PostgreSQL tables:
    -   `admin_profiles`
    -   `services`
    -   `queue_tokens`
3.  Add primary keys, foreign keys, constraints and indexes.
4.  Implement secure Supabase JWT verification using JWKS.
5.  Protect all admin-only APIs.
6.  Allow customers to generate queue tokens without registration.
7.  Generate unique token numbers for each organization and date.
8.  Prevent duplicate token numbers using database constraints and safe
    transaction logic.
9.  Store all queue data permanently in Supabase.
10. Implement proper database error handling.

Create the SQL schema and Supabase setup instructions.

Use `.env` for credentials and update `.env.example` with placeholder
values.

Never expose the Supabase service role key in frontend code or API
responses.

Make sure the existing API structure remains compatible with a plain
HTML, CSS and JavaScript frontend.

Test the database connection, authentication and token generation after
integration.

------------------------------------------------------------------------

## Prompt 3 -- Production Readiness & Testing

Now make my existing QwikQueue Smart Queue Management System backend
production-ready.

First inspect the complete existing project, database schema and current
implementation.

Do not rewrite working code. Fix only actual issues and missing
requirements.

Perform the following tasks:

1.  Review all authentication and authorization flows.
2.  Verify Supabase JWT validation and token expiration handling.
3.  Check that all admin APIs are properly protected.
4.  Review database constraints and token number concurrency.
5.  Validate all request and response models.
6.  Add proper HTTP status codes and meaningful error messages.
7.  Review CORS, environment variables and secret handling.
8.  Ensure no credentials or service role keys are committed.
9.  Add a health check API.
10. Review API documentation and README.
11. Test admin registration, login and protected endpoints.
12. Test customer token generation and status checking.
13. Test calling next token, completing and skipping tokens.
14. Test dashboard statistics.
15. Test relevant failure cases and fix bugs discovered during testing.

Prepare the project for deployment on a suitable Python hosting
platform.

Provide: - Final project structure - Updated `requirements.txt` -
`.env.example` - Supabase SQL setup - Local development instructions -
Production deployment instructions

Run the available tests and verify the application starts successfully.

At the end, provide a concise report of implemented features, tests
passed, remaining issues and deployment requirements.

Do not claim the project is production-ready unless the relevant checks
have actually been completed.
