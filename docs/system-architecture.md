# HireHub System Architecture

**Project:** HireHub — Job Board and Applicant Tracking  
**Week:** 1, Day 4 — System architecture  
**Status:** Proposed architecture for team and supervisor review

## 1. Architecture goals

HireHub will use a client-server architecture:
- React provides the browser user interface.
- Laravel exposes the backend REST API and owns business rules.
- MySQL stores persistent application data.
- Private file storage holds uploaded CV documents.
- Mailpit captures outgoing email during local development.

The browser must never connect directly to MySQL. All business operations and authorization checks happen in Laravel. The API uses Sanctum cookie-based SPA authentication, with CSRF protection for state-changing requests.

## 2. Technology stack

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React + Vite | Pages, forms, search, dashboards, client-side interactions |
| Styling | Tailwind CSS | Responsive user interface |
| Backend | Laravel 12 / PHP | REST API, validation, business logic, authorization |
| Authentication | Laravel Sanctum | Cookie-based first-party SPA authentication using secure session cookies and CSRF protection |
| Database | MySQL | Users, companies, jobs, applications, evaluations, history |
| CV storage | Laravel filesystem, private disk | Secure CV upload and download |
| Email | Laravel Mail + Mailpit locally | Application and hiring status notifications |
| Backend tests | PHPUnit or Pest | API, business logic, permissions, and data integrity tests |
| Frontend tests | Playwright | Browser-level user workflows |

Use the versions and dependencies already configured in the repository unless the supervisor approves a change.

## 3. High-level architecture

```mermaid
flowchart TB
    Browser[User Browser]
    React[React + Vite Frontend]
    API[Laravel REST API]
    Auth[Authentication and Authorization]
    Services[Application Services and Business Rules]
    DB[(MySQL Database)]
    Files[(Private CV File Storage)]
    Mail[Laravel Mail]
    Mailpit[Mailpit - Local Development]

    Browser --> React
    React -->|HTTPS JSON API requests| API
    API --> Auth
    Auth --> Services
    Services --> DB
    Services --> Files
    Services --> Mail
    Mail --> Mailpit
```

## 4. Main components and responsibilities

### 4.1 React frontend

The frontend is responsible for:
- Displaying public job search and job details.
- Providing registration and login interfaces.
- Showing candidate profile and CV upload forms.
- Showing candidate applications and their current status.
- Providing recruiter job management and applicant pipeline screens.
- Providing interviewer assignment and evaluation screens.
- Showing administrator company approval screens.
- Calling Laravel API endpoints and presenting validation errors.

The frontend is not responsible for enforcing security. It can hide actions that a user cannot perform, but Laravel must independently verify every permission.

Suggested frontend feature areas:
- auth
- jobs
- candidate
- recruiter
- applications
- interviews
- admin
- shared components and API client

### 4.2 Laravel backend

The backend is the system's trusted application layer. It is responsible for:
- Authentication and role/permission checks.
- Validating request data.
- Applying job and application business rules.
- Preventing duplicate applications.
- Checking company membership and tenant access.
- Checking interviewer assignments.
- Managing CV upload and authorized download.
- Recording application status history.
- Saving structured interviewer evaluations.
- Sending notification emails.

Keep controllers focused on HTTP concerns. Put reusable business operations in service classes or another consistent application-layer pattern agreed by the team. Use Laravel Form Requests for validation and Policies/Gates for authorization.

### 4.3 MySQL database

MySQL stores structured data described in `database-erd.md`. Laravel's Eloquent models and migrations provide the application data-access layer.

The React browser must not receive database credentials and must not connect directly to MySQL.

### 4.4 Private CV storage

CV files must be stored on a private filesystem disk or an approved private object-storage service. Store only file metadata and the storage key in MySQL.

A candidate downloads their CV through an authenticated and authorized Laravel endpoint. Recruiter access must be checked against the company that owns the job/application. Validate file type, size, and upload errors on the server.

### 4.5 Email notifications

Laravel triggers email notifications for relevant events, such as application submission and application status updates. In local development, Mailpit captures messages so developers can inspect them without sending real emails.

A production email provider and delivery configuration must be selected later with the supervisor. Never commit SMTP passwords or API keys.

## 5. Typical request flow: candidate applies for a job

1. Candidate opens the job details page in React.
2. React requests job information from the Laravel API.
3. Laravel checks that the job is published and returns allowed public details.
4. Candidate submits the application form and answers.
5. React sends the application request to Laravel.
6. Laravel authenticates the user and verifies candidate permission.
7. Laravel validates the job, deadline, required answers, and CV/profile requirements.
8. Laravel checks the unique candidate-job application rule.
9. Laravel creates the application, answers, and initial status history in a database transaction.
10. Laravel triggers an application confirmation notification.
11. Laravel returns a success response; React displays the application confirmation and updated status.

## 6. Typical request flow: recruiter reviews an application

1. Recruiter opens the company hiring board.
2. React requests applications for a selected job.
3. Laravel authenticates the recruiter and checks active membership and permission for the job's company.
4. Laravel returns only authorized application data.
5. Recruiter requests a status change.
6. Laravel validates the requested transition and authorization.
7. Laravel updates the application and inserts a status-history row in one transaction.
8. Laravel triggers the appropriate notification.
9. React refreshes the application stage and displays the result.

## 7. API communication conventions

- All application API routes use the confirmed versioned prefix `/api/v1`.
- Exchange JSON for ordinary API requests and responses.
- Use multipart form data for CV uploads.
- Use standard HTTP methods: GET, POST, PATCH/PUT, DELETE.
- Return suitable HTTP status codes, including 200/201 for success, 401 for unauthenticated requests, 403 for forbidden actions, 404 for unavailable resources, and 422 for validation errors.
- Keep response structures consistent.
- Validate all input on the backend.
- Do not return password hashes, private storage paths, secrets, or unnecessary personal data.
- Add pagination to job and application lists.
- Use database transactions for operations that must succeed or fail together.

## 8. Security boundaries

| Boundary | Required control |
|---|---|
| Browser to API | HTTPS in deployed environments; validate requests |
| API authentication | Sanctum-based authentication configured consistently |
| API authorization | Policies/Gates and server-side role checks |
| Company data | Check company membership and permission for every relevant resource |
| Interview evaluations | Restrict access to assigned interviewer and approved visibility rules |
| CV files | Private storage and authorized download endpoint |
| Database | Credentials only in environment configuration; least-privilege DB account |
| Secrets | Keep .env out of Git; commit only safe example configuration |
| User input | Server-side validation, safe output handling, and upload validation |

## 9. Development and deployment environments

### Local development

- Run the React development server.
- Run the Laravel development server.
- Use a local MySQL database.
- Configure Laravel Mail to deliver to Mailpit.
- Keep local environment secrets in ignored `.env` files.
- Use fake data only.

### Production (future deployment)

A production deployment will need:
- HTTPS-enabled frontend and backend hosting.
- Production MySQL with backups and restricted access.
- Private file storage for CVs.
- A production email provider.
- Correct CORS and cookie/session configuration.
- Secure environment variables.
- Logging, error monitoring, and a backup/restore plan.

The actual hosting provider and deployment topology are not selected in this document.

## 10. Confirmed architecture decisions and remaining questions

### API versioning decision

The API prefix is **`/api/v1`**. Laravel routes are grouped under the `v1` prefix in `backend/routes/api.php`; future breaking API changes should use a new versioned prefix.

### Authentication decision

HireHub uses **Laravel Sanctum cookie-based SPA authentication** for its first-party React frontend. The frontend and API will use the session cookie and CSRF protection; the browser must not store bearer tokens in localStorage or sessionStorage. State-changing authentication requests must obtain the Sanctum CSRF cookie first. Laravel enables Sanctum's stateful API middleware, and CORS must allow only the configured frontend origin with credentials.

### Remaining questions

1. Will frontend and backend be hosted on the same top-level domain in production?
2. Which private file storage will be used for CVs?
3. Which production email provider will be used?
4. Will notifications be sent synchronously at first, or should a queue worker be configured?
5. What are the team's module ownership and code-review responsibilities?

## 11. Day 4 completion checklist

- [x] Identify frontend, backend, database, file storage, and email components.
- [x] Define each component's responsibilities.
- [x] Document how the components communicate.
- [x] Describe candidate application and recruiter review request flows.
- [x] Document security boundaries.
- [x] Document local and future production environments.
- [ ] Confirm architecture decisions with the supervisor/team.
