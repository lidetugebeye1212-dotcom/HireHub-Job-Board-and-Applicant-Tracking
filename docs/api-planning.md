# HireHub API Planning

**Project:** HireHub — Job Board and Applicant Tracking System  
**Week:** 1, Day 5 — API planning  
**Status:** Proposed API contract for team and supervisor review  
**Related documents:** [Requirements Analysis](./requirements-analysis.md) · [User Roles and Workflows](./user-roles-and-workflows.md) · [Database ERD](./database-erd.md) · [System Architecture](./system-architecture.md)

---

## 1. Purpose and scope

This document defines the proposed REST API contract between the React frontend and Laravel backend. It identifies resource groups, endpoint responsibilities, access rules, request and response conventions, validation expectations, and the API work required before implementation.

The API is a **proposal**, not a statement that every endpoint already exists. The team and supervisor must review the open decisions in Section 12 before treating this document as final.

The first release covers:

- Authentication and the current user's account.
- Candidate profiles and private CV documents.
- Public job discovery and recruiter job management.
- Company registration and administrator approval.
- Applications, application answers, and status history.
- Interviewer assignments and structured evaluations.
- Basic notification visibility.

Automatic candidate ranking, automated hiring decisions, payment processing, and interview calendar scheduling are outside this API plan.

## 2. API design principles

1. Use the versioned prefix **`/api/v1`** for application API endpoints.
2. Use resource-oriented URLs and standard HTTP methods.
3. Exchange JSON for ordinary requests and responses.
4. Use multipart form data for CV uploads.
5. Keep business rules, validation, and authorization in Laravel.
6. Use consistent response and error formats.
7. Paginate collection endpoints.
8. Validate ownership and company membership on every protected request.
9. Never expose password hashes, session secrets, private CV storage paths, or unnecessary personal information.
10. Use database transactions for operations that must succeed or fail together.
11. Do not introduce endpoints that automatically accept, reject, or rank candidates.
12. Treat this document as the API contract; update it when an approved implementation decision changes.

## 3. Base URL and route conventions

| Environment | Base URL |
|---|---|
| Local development | `http://localhost:8000/api/v1` |
| Production | `https://<approved-domain>/api/v1` |

The production domain is not yet selected. Replace the placeholder only after deployment topology is confirmed.

### 3.1 Naming rules

- Use plural nouns for collections: `/jobs`, `/applications`, `/companies`.
- Use a resource identifier for a single resource: `/jobs/{job}`.
- Use nested paths only when the child belongs to the parent resource, such as `/jobs/{job}/questions`.
- Use explicit action endpoints for workflow transitions that are not ordinary field updates, such as `/applications/{application}/status`.
- Use query parameters for filtering, sorting, and pagination.
- Use route-model binding only with authorization policies; finding a record is not proof that the requester may access it.
- The `{job}` URL parameter refers to the `job_postings` table and a `JobPosting` model: bind it explicitly (`Route::model('job', JobPosting::class)`) and do not create a model named `Job`, which is easily confused with Laravel queue jobs.

## 4. Authentication and session handling

HireHub uses **Laravel Sanctum cookie-based SPA authentication** for the first-party React frontend. The browser uses the session cookie and CSRF protection. Do not store bearer tokens in localStorage or sessionStorage for this first-party SPA flow.

### 4.1 Authentication sequence

1. The frontend requests the Sanctum CSRF cookie from `/sanctum/csrf-cookie` (outside the `/api/v1` application route group).
2. The frontend submits credentials to `POST /api/v1/auth/login`.
3. Laravel authenticates the user and establishes the session.
4. The frontend requests `GET /api/v1/auth/me` to load the authenticated account and permitted role information.
5. For state-changing requests, the browser sends the session cookie and CSRF token according to Sanctum configuration.
6. The frontend calls `POST /api/v1/auth/logout` to end the session.

The frontend must send requests with credentials enabled. The configured frontend origin, stateful domains, cookie settings, and CORS policy must agree. Production must use HTTPS and secure cookie settings.

### 4.2 Authentication endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Create a candidate account |
| POST | `/auth/login` | Public | Start an authenticated session |
| POST | `/auth/logout` | Authenticated | End the current session |
| GET | `/auth/me` | Authenticated | Return the current user and permitted roles |
| PATCH | `/auth/me` | Authenticated | Update the signed-in user's own name |

The code currently provides this as `GET /api/v1/user`. Rename that route to `/auth/me` and update its tests in the authentication endpoints pull request, before the frontend depends on it.

Registration is candidate registration in the initial proposal. Recruiter onboarding and company membership must follow the company approval process; public registration must not grant recruiter or administrator privileges.

Password reset and email verification endpoints should be added only after the team confirms the required account lifecycle and mail workflow.

## 5. Proposed endpoint catalogue

The tables below describe the proposed first-release API. “Candidate”, “Recruiter”, “Interviewer”, and “Administrator” refer to the roles and resource-level permissions described in the role workflow document.

### 5.1 Candidate profile and CV

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/candidate/profile` | Candidate | Read own profile |
| PATCH | `/candidate/profile` | Candidate | Create or update own profile fields |
| POST | `/candidate/cv` | Candidate | Upload or replace own CV |
| GET | `/candidate/cv` | Candidate | Get CV metadata |
| GET | `/candidate/cv/download` | Candidate | Download own CV through an authorized response |
| DELETE | `/candidate/cv` | Candidate | Delete own current CV, subject to retention policy |

CV upload must validate file type, size, and content; use private storage; generate a safe server-side storage name; and never return a public storage URL. Allowed extensions and maximum size must be confirmed and configured centrally.

### 5.2 Companies and company membership

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/recruiter/dashboard` | Authorized Recruiter | Job and application counts for an authorized company |
| GET | `/admin/dashboard` | Administrator | Pending company requests and platform counts |
| POST | `/companies` | Authenticated company representative | Submit a company registration request |
| GET | `/companies/{company}` | Authorized company member; Administrator | Read permitted company details |
| PATCH | `/companies/{company}` | Authorized company administrator | Update permitted company details |
| GET | `/companies/{company}/members` | Authorized company administrator | List company members |
| POST | `/companies/{company}/members` | Authorized company administrator | Invite or add a member, if approved |
| PATCH | `/companies/{company}/members/{member}` | Authorized company administrator | Change membership role or active state |
| GET | `/admin/companies` | Administrator | List company requests |
| PATCH | `/admin/companies/{company}/approval` | Administrator | Approve or reject a company |

A company request also creates a membership for the person who submits it, so they can read its status. Recruiter features stay disabled until approval. `GET /auth/me` returns the user's company memberships.

The exact company onboarding and membership-invitation process is still to be confirmed. A company with pending or rejected approval must not publish jobs.

### 5.3 Jobs and job questions

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/jobs` | Public | List published, open jobs |
| GET | `/jobs/{job}` | Public, if published and visible | Read a published job |
| GET | `/recruiter/jobs` | Authorized Recruiter | List jobs for an authorized company |
| POST | `/recruiter/jobs` | Authorized Recruiter | Create a draft job |
| GET | `/recruiter/jobs/{job}` | Authorized Recruiter | Read an owned/authorized job |
| PATCH | `/recruiter/jobs/{job}` | Authorized Recruiter | Update editable job fields |
| POST | `/recruiter/jobs/{job}/publish` | Authorized Recruiter | Publish a valid draft |
| POST | `/recruiter/jobs/{job}/close` | Authorized Recruiter | Close a job |
| GET | `/jobs/{job}/questions` | Public, if job is visible | Read application questions |
| POST | `/recruiter/jobs/{job}/questions` | Authorized Recruiter | Add a job question |
| PATCH | `/recruiter/jobs/{job}/questions/{question}` | Authorized Recruiter | Update a question |
| DELETE | `/recruiter/jobs/{job}/questions/{question}` | Authorized Recruiter | Delete a question, subject to application history |

Public job queries must never expose draft, closed, rejected, or otherwise unpublished vacancies. Job edits after applications exist may need restrictions to preserve fairness and historical accuracy.

### 5.4 Applications and status workflow

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/jobs/{job}/applications` | Candidate | Apply to an eligible job |
| GET | `/candidate/applications` | Candidate | List own applications |
| GET | `/candidate/applications/{application}` | Owning Candidate | Read own application |
| GET | `/recruiter/applications` | Authorized Recruiter | List applications for authorized company jobs |
| GET | `/recruiter/applications/{application}` | Authorized Recruiter | Read an authorized application |
| PATCH | `/applications/{application}/status` | Authorized Recruiter | Move application to a permitted status |
| GET | `/applications/{application}/history` | Candidate (own, limited view); authorized Recruiter; Administrator as permitted | Read permitted status history |

The backend must enforce the unique constraint on `(job_posting_id, candidate_id)`, verify the job is published/open and not past its deadline, validate required answers, and create the application and initial history record in a database transaction.

Initial statuses from the requirements and ERD are:

- `new`
- `review`
- `interview`
- `offer`
- `refused`

The server must validate each status transition. The client must not be allowed to set arbitrary status values by directly editing request data. Candidate withdrawal and reopening are not included until approved.

### 5.5 Interview assignments and evaluations

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/applications/{application}/interviewer-assignments` | Authorized Recruiter, if assignment permission is approved | Assign an interviewer |
| GET | `/interviewer/assignments` | Interviewer | List own assignments |
| GET | `/interviewer/assignments/{assignment}` | Assigned Interviewer | Read assigned evaluation context |
| POST | `/interviewer/assignments/{assignment}/evaluation` | Assigned Interviewer | Submit own evaluation |
| GET | `/interviewer/assignments/{assignment}/evaluation` | Assigned Interviewer | Read own submitted evaluation |
| GET | `/applications/{application}/evaluations` | Authorized users only, subject to visibility policy | Read evaluations when permitted |

An interviewer must only access assigned applications. Before submitting their own evaluation, an interviewer must not see other interviewers' scores. Whether submitted evaluations become visible to other interviewers or recruiters must be confirmed before implementation.

### 5.6 Notifications

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/notifications` | Authenticated user | List own notifications |
| PATCH | `/notifications/{notification}/read` | Notification owner | Mark own notification as read |

Email delivery is a backend side effect. API responses must not expose mail credentials or internal delivery configuration. Notification delivery logs and retention need a team decision.

### 5.7 Candidate data access and deletion (FR-10)

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/candidate/data-export` | Candidate | Download own data |
| POST | `/candidate/deletion-request` | Candidate | Request deletion of own data |

Both endpoints act only on the authenticated candidate. Permanent deletion must not be implemented until the retention rules are agreed (see Section 12).

### 5.8 Platform administration (FR-11)

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/admin/users` | Administrator | List user accounts |
| PATCH | `/admin/users/{user}` | Administrator | Suspend an account or change its roles |
| GET | `/admin/audit-logs` | Administrator | Read the audit log of important actions |

Company approval endpoints are listed in Section 5.2. Administrative changes that affect important records must be recorded in the audit log. Entries are stored in the `audit_logs` table described in the database design.

## 6. Request and response conventions

### 6.1 JSON request

Example candidate profile update:

```http
PATCH /api/v1/candidate/profile
Accept: application/json
Content-Type: application/json
```

```json
{
  "headline": "Junior Backend Developer",
  "summary": "Interested in building reliable web APIs.",
  "phone": "+251900000000",
  "experience_summary": "Academic and personal software projects."
}
```

The phone number is illustrative only. Use synthetic data in development and documentation examples.

### 6.2 Successful response

Use a consistent top-level `data` object for a single resource:

```json
{
  "data": {
    "id": 42,
    "headline": "Junior Backend Developer",
    "summary": "Interested in building reliable web APIs.",
    "updated_at": "2027-01-01T10:00:00Z"
  }
}
```

For collections, return `data` and pagination metadata:

```json
{
  "data": [],
  "meta": {
    "current_page": 1,
    "per_page": 15,
    "total": 0,
    "last_page": 1
  },
  "links": {
    "first": "...",
    "last": "...",
    "prev": null,
    "next": null
  }
}
```

Exact Laravel resource serialization and pagination link format should be implemented consistently across endpoints.

### 6.3 Validation error response

Laravel validation failures should return HTTP 422 with field-specific messages:

```json
{
  "message": "The given data was invalid.",
  "errors": {
    "title": [
      "The title field is required."
    ]
  }
}
```

Do not return stack traces, SQL details, filesystem paths, or secret configuration values to clients.

## 7. HTTP methods and status codes

| Status | Meaning | Typical use |
|---|---|---|
| 200 | OK | Successful read or update |
| 201 | Created | Account, job, application, or evaluation created |
| 204 | No Content | Successful deletion or action with no response body |
| 400 | Bad Request | Malformed request where applicable |
| 401 | Unauthorized | Missing or invalid authenticated session |
| 403 | Forbidden | Authenticated user lacks permission |
| 404 | Not Found | Resource does not exist or is intentionally hidden |
| 409 | Conflict | Duplicate application or conflicting workflow state |
| 422 | Unprocessable Content | Validation or business-rule failure |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Unexpected server failure; no sensitive internals returned |

Use 404 rather than disclosing a resource's existence when the security policy requires hiding cross-company or private records.

## 8. Filtering, sorting, and pagination

Collection endpoints should support a consistent query convention where relevant.

Example:

```http
GET /api/v1/jobs?search=backend&country=Ethiopia&remote=true&page=1&per_page=15&sort=-published_at
```

Proposed query parameters:

| Parameter | Purpose | Example |
|---|---|---|
| `search` | Search job title and approved searchable text | `search=backend` |
| `country` | Filter by country | `country=Ethiopia` |
| `city` | Filter by city | `city=Addis%20Ababa` |
| `remote` | Filter remote jobs | `remote=true` |
| `employment_type` | Filter employment type | `employment_type=full_time` |
| `skill` | Filter by required skill; repeat as `skill[]` to match any of several | `skill=laravel` |
| `salary_min` | Lowest wanted salary, when salary is public | `salary_min=10000` |
| `salary_max` | Highest wanted salary, when salary is public | `salary_max=30000` |
| `currency` | Required with either salary filter | `currency=ETB` |
| `page` | Page number | `page=1` |
| `per_page` | Page size, with a server-side maximum | `per_page=15` |
| `sort` | Approved sort field/direction | `sort=-published_at` |

A job matches a salary filter when its salary range overlaps the requested range in the same currency. Jobs without salary information are left out when a salary filter is used. Job create and update requests accept a `skills` list, and job responses return it.

Only explicitly supported filter and sort fields may be accepted. Never pass raw client-provided sort columns into SQL. The server should enforce a reasonable maximum page size (proposed maximum: 100).

## 9. Authorization and security requirements

- Require authentication for all private routes.
- Apply Laravel policies or gates to every resource operation.
- Check company membership, active membership state, and membership permission before recruiter access.
- Check interviewer assignment before exposing an application or evaluation.
- Scope candidate application queries to the authenticated candidate.
- Do not trust a `user_id`, `company_id`, `candidate_id`, or role supplied by the browser without server-side authorization.
- Do not allow public registration to assign administrator or recruiter roles.
- Validate file upload size, extension, MIME type, and storage location.
- Store CV files on a private disk and stream downloads only after authorization.
- Apply rate limits to login, registration, password reset, and other abuse-sensitive endpoints.
- Use HTTPS in production, secure session cookies, correct CSRF handling, and a restrictive credentialed CORS allowlist.
- Use database transactions for application creation plus answers/history and for status changes plus history.
- Log security-relevant actions without logging passwords, session cookies, CSRF tokens, or full CV contents.
- Use synthetic candidate, company, and CV data in local development and tests.

## 10. Validation rules to plan

| Resource/action | Validation expectations |
|---|---|
| Registration | Valid name and email; unique email; strong password; server assigns only candidate role |
| Login | Required credentials; generic failure response; rate limiting |
| Candidate profile | Field lengths and formats; candidate can update only own profile |
| CV upload | Approved file types, size limit, safe storage name, private storage |
| Company request | Required company fields; normalized website/email values where used |
| Job create/update | Required title and description; valid salary range; valid deadline; approved employment type |
| Job publish | Company approved; recruiter authorized; required job fields complete |
| Job questions | Supported question type; bounded text length; valid order; required flag |
| Application | Job open and not expired; no duplicate; all required answers supplied; question belongs to that job |
| Status change | Allowed transition; recruiter authorized for job's company; status history written atomically |
| Interview assignment | Interviewer exists and is eligible; application is in a permitted stage; no duplicate active assignment |
| Evaluation | Assigned interviewer; allowed score range; required reasons/comments; one evaluation per assignment unless policy changes |

Exact field lengths, allowed CV formats/size, score ranges, and status transitions must be agreed before implementation.

## 11. API implementation and test plan

Implement the API in small resource groups. For each endpoint, cover:

1. Successful request by an authorized user.
2. Unauthenticated request (401).
3. Authenticated but unauthorized request (403 or policy-approved 404).
4. Invalid input (422).
5. Missing resource (404).
6. Duplicate or conflicting operation (409 where appropriate).
7. Ownership and cross-company isolation.
8. Database side effects and transaction rollback where relevant.

Priority order:

1. Authentication and current-user endpoint.
2. Candidate profile and private CV handling.
3. Public job listing and job details.
4. Recruiter job CRUD, publish, and close.
5. Candidate application submission and candidate application list.
6. Recruiter application review and status history.
7. Interview assignment and evaluation.
8. Company approval and notification endpoints, aligned with approved onboarding and notification decisions.

Use Laravel feature tests for API behavior and authorization. Use the frontend API client to verify cookie credentials, CSRF handling, JSON parsing, and validation error presentation. API tests must use synthetic records and isolated test data.

## 12. Open decisions requiring team/supervisor confirmation

1. Is candidate registration the only public registration path, with recruiter access granted through approved company membership?
2. Who creates the initial company record and who can invite or add company members?
3. Can one user hold multiple roles, including recruiter and interviewer?
4. Which company membership roles are required (for example, company administrator and recruiter)?
5. Who is allowed to assign interviewers?
6. What are the exact permitted application status transitions, including withdrawal or reopening?
7. What CV file types and maximum file size are accepted, and can previous CV versions be retained?
8. What evaluation criteria, score range, and score visibility rules apply?
9. Can recruiters edit a published job after applications have been received?
10. What password reset and email verification behavior is required for the first release?
11. Which notification events are delivered by email, and what notification history should candidates see?
12. What are the approved pagination defaults and maximum page size?
13. What happens to a candidate's applications, evaluations, and history when the account is deleted, and what must be retained for legal or audit reasons?

## 13. Day 5 completion checklist

- [x] Confirm the API version prefix `/api/v1` from the architecture document.
- [x] Identify the API resource groups from requirements, roles, workflows, and ERD.
- [x] Draft endpoint methods, paths, purposes, and access levels.
- [x] Document Sanctum cookie-based SPA authentication flow.
- [x] Define request, response, validation-error, and HTTP status conventions.
- [x] Plan filtering and pagination.
- [x] Identify authorization, privacy, and file-upload requirements.
- [x] Define an implementation and API test sequence.
- [ ] Review the proposed API contract with the team/supervisor.
- [ ] Resolve open decisions before treating the contract as final.
- [ ] Compare the approved contract with Laravel routes and update this document during implementation.

**Next activity:** Week 1, Day 6 — Screen planning and wireframes. Use the approved roles and workflows to map pages, navigation, form fields, loading/empty/error states, and API dependencies for each portal.
