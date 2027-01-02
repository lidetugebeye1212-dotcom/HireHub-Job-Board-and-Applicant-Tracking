# HireHub — Screen Planning and Low-Fidelity Wireframes

**Project:** HireHub — Job Board and Applicant Tracking System  
**Week:** 1, Day 6 — Screen planning and wireframes  
**Status:** Proposed UI structure for team and supervisor review  
**Related documents:** [Requirements Analysis](./requirements-analysis.md) · [User Roles and Workflows](./user-roles-and-workflows.md) · [Database ERD](./database-erd.md) · [System Architecture](./system-architecture.md) · [API Planning](./api-planning.md)

---

## 1. Purpose

This document translates the product scope, user roles, workflows, database design, and proposed API into a practical screen plan for the React application.

It defines the public and authenticated page structure, navigation for the four actors, screen purposes, low-fidelity layouts, form fields, UI states, and API dependencies.

These are planning wireframes, not final visual designs. Colors, typography, icons, spacing, and detailed component styling will be decided during UI design. A screen listed here does not mean it has already been implemented.

## 2. UI design principles

1. **Role-aware navigation:** show each user the navigation relevant to their role, while Laravel independently enforces every permission.
2. **Candidate privacy:** never expose another candidate's profile, CV, or application data.
3. **Recruitment clarity:** make job status, application stage, and next actions easy to understand.
4. **Human-controlled decisions:** the interface must not automatically rank, accept, or reject candidates.
5. **Consistent interaction:** reuse form controls, buttons, alerts, tables, pagination, and status labels.
6. **Responsive layouts:** support desktop, tablet, and mobile widths.
7. **Accessible forms:** provide visible labels, keyboard access, focus indicators, and field-level errors.
8. **Honest feedback:** handle loading, empty, success, validation, authorization, and server-error states.
9. **Progressive disclosure:** show essential information first and secondary details in labelled sections.
10. **No frontend-only security:** hiding a link or button is not authorization.

## 3. Application information architecture

### 3.1 Public routes

| Route | Screen | Purpose | Access |
|---|---|---|---|
| / | Home | Explain HireHub and direct visitors to job search or sign-in | Public |
| /jobs | Job listing | Search and filter published jobs | Public |
| /jobs/:jobId/apply | Apply for job | Answer job questions, confirm CV, submit application | Candidate |
| /jobs/:jobId | Job details | Read a published job and application information | Public |
| /login | Sign in | Authenticate an existing user | Public |
| /register | Candidate registration | Create a candidate account | Public |
| /unauthorized | Access denied | Explain unavailable access | Public |
| * | Not found | Explain that the page does not exist and link back to Home | Public |
| /notifications | Notifications | View own notifications and mark them as read | Signed-in user |

Public registration creates a candidate account only. A public form must not grant recruiter or administrator privileges.

### 3.2 Candidate routes

| Route | Screen | Main actions |
|---|---|---|
| /candidate/dashboard | Candidate dashboard | Review profile and recent applications |
| /candidate/profile | My profile | View and update own professional profile |
| /candidate/cv | CV management | Upload, replace, download, or remove own CV according to policy |
| /candidate/applications | My applications | View and filter own applications |
| /candidate/applications/:applicationId | Application details | Review job summary, status, and permitted history |
| /candidate/settings | Account settings | Manage account details and approved personal-data actions |

### 3.3 Recruiter routes

| Route | Screen | Main actions |
|---|---|---|
| /recruiter/dashboard | Recruiter dashboard | Review authorized company job and application summaries |
| /recruiter/jobs | Manage jobs | List and filter authorized company jobs |
| /recruiter/jobs/new | Create job | Create a job draft |
| /recruiter/jobs/:jobId/edit | Edit job | Update an authorized job |
| /recruiter/jobs/:jobId/questions | Job questions | Manage application questions |
| /recruiter/jobs/:jobId/applications | Job applicants | Review applications for one authorized job |
| /recruiter/applications/:applicationId | Application review | Review permitted candidate information and update status |
| /recruiter/company | Company profile | View or edit company information according to membership permission |
| /recruiter/company/new | Register company | Submit a company registration request (any signed-in user) |
| /recruiter/company/members | Company members | List, add, and deactivate members, if approved |

While a company is **pending**, show a status banner and hide job creation and publishing. While it is **rejected**, show the review note and hide the same actions. Resubmission depends on open decision 3 in Section 12.

Recruiter pages must be scoped to active company membership. If multi-company membership is approved, a company switcher may be shown; Laravel must still verify membership on every request.

### 3.4 Interviewer routes

| Route | Screen | Main actions |
|---|---|---|
| /interviewer/dashboard | Interviewer dashboard | View pending and completed assignments |
| /interviewer/assignments | My assignments | List only assigned applications |
| /interviewer/assignments/:assignmentId | Assignment details | Read permitted candidate and job context |
| /interviewer/assignments/:assignmentId/evaluation | Evaluation form | Enter criterion scores and written reasons |
| /interviewer/assignments/:assignmentId/evaluation/view | Submitted evaluation | View own submitted evaluation |

Do not show another interviewer's scores before the current interviewer submits their own evaluation. Post-submission visibility remains subject to supervisor/team decision.

### 3.5 Administrator routes

| Route | Screen | Main actions |
|---|---|---|
| /admin/dashboard | Admin dashboard | Review platform-level summaries and pending work |
| /admin/companies | Company requests | List pending, approved, and rejected requests |
| /admin/companies/:companyId | Company review | Review company information and approve or reject |
| /admin/users | User management | Search and manage accounts within policy |
| /admin/audit-logs | Audit log | Review authorized platform activity |

Administrator screens should expose only information required for the administrative task, not unrestricted private candidate data.

## 4. Shared page layout and navigation

### 4.1 Public layout

- Header: HireHub logo/name, Jobs link, Sign in, and Register.
- Main content: page-specific content.
- Footer: project information and useful links.

### 4.2 Authenticated portal layout

- Header: HireHub identity, current user's name, notification entry when implemented, and account menu.
- Sidebar or responsive navigation: links for the current user's authorized portal.
- Main content: page title, optional breadcrumb, primary action, and page content.
- Feedback region: page-level success and error messages.
- Mobile: sidebar becomes a menu or compact navigation.

A user with multiple approved roles may need a role/portal selector. This depends on the role model decision and must not rely on an untrusted frontend role value.

## 5. Low-fidelity wireframes

The diagrams show layout and information hierarchy only. They are not pixel-perfect mockups.

### 5.1 Public home page

~~~text
+------------------------------------------------------------------+
| HireHub                         Jobs        Sign in    Register   |
+------------------------------------------------------------------+
|                                                                  |
|              Find a role where you can grow                      |
|        Search published opportunities on HireHub                 |
|                                                                  |
|     [ Job title or keyword                 ] [ Search ]           |
|                                                                  |
|                 [ Browse all jobs ]                              |
|                                                                  |
+------------------------------------------------------------------+
| How HireHub works                                                |
| [Discover jobs]       [Apply]           [Track progress]          |
+------------------------------------------------------------------+
| Footer: About | Help | Privacy                                   |
+------------------------------------------------------------------+
~~~

Primary behavior:
- Search submits to the public job listing.
- Browse all jobs opens /jobs.
- Sign in and Register open their public routes.
- Do not display private candidate or company information.

### 5.2 Job listing page

~~~text
+------------------------------------------------------------------+
| HireHub                         Jobs        Sign in    Register   |
+------------------------------------------------------------------+
| Find jobs                                                        |
| [ Search keywords                         ] [ Search ]           |
+----------------------+-------------------------------------------+
| Filters              | Results                   Sort [ v ]      |
| Employment type      | +---------------------------------------+ |
| [ ] Full-time        | | Job title                 Company     | |
| [ ] Part-time        | | Location | Type | Published date      | |
| [ ] Contract         | | Short description                     | |
| Country [       v ]  | | [ View details ]                      | |
| City    [         ]  | +---------------------------------------+ |
| [ ] Remote           | +---------------------------------------+ |
| Skill   [         ]  | | Job title                 Company     | |
| Salary min [      ]  | | Location | Type | Published date      | |
| Salary max [      ]  | | Short description                     | |
| Currency [      v ]  | | [ View details ]                      | |
|                      | +---------------------------------------+ |
|                      |              [ 1 ] [ 2 ] [ Next ]         |
+----------------------+-------------------------------------------+
~~~

Primary behavior:
- All filters live in the sidebar, which becomes a collapsible panel on mobile.
- Sort options are Newest first (default) and Oldest first, using `sort=-published_at` and `sort=published_at`.
- Search, filters, sorting, and pagination use only supported API query parameters.
- Only published, open, non-expired jobs appear.
- A no-results state explains how to broaden the search.
- Each result links to its job details page.

### 5.3 Job details page

~~~text
+------------------------------------------------------------------+
| HireHub                         Jobs        Sign in    Register   |
+------------------------------------------------------------------+
| [Back to jobs]                                                   |
| Backend Developer                                                |
| Company name | City, Country | Employment type                   |
|                                                                  |
| Job description                                                  |
| ...                                                              |
| Requirements                                                     |
| - ...                                                            |
| Application deadline: [date]                                     |
| Application questions                                            |
| - Question 1                                                     |
| - Question 2                                                     |
|                         [ Apply for this job ]                    |
+------------------------------------------------------------------+
~~~

The Apply action requires a signed-in candidate. A visitor is directed to sign-in. The page must clearly communicate when a job is no longer accepting applications and must not expose recruiter-only information.

#### Apply for job

~~~text
+------------------------------------------------------------------+
| [Back to job]                                                    |
| Apply: Backend Developer | Company name | Deadline: [date]       |
+------------------------------------------------------------------+
| Question 1 *      [________________________________]             |
| Question 2        [________________________________]             |
| Current CV: [filename]                       [ Manage CV ]       |
|                                  [ Cancel ] [ Submit application ] |
+------------------------------------------------------------------+
~~~

Required questions are marked with `*`. The page handles these cases:

| Case | Behavior |
|---|---|
| Visitor not signed in | Go to sign-in, then return to this page |
| Candidate has no CV | Link to CV management; whether a CV is mandatory must be confirmed |
| Job closed or past deadline | Explain that applications are closed and disable submission |
| Already applied (409) | Explain this and link to the existing applications list |

### 5.4 Candidate dashboard

~~~text
+------------------------------------------------------------------+
| HireHub | Candidate Portal             Notifications   Account   |
+----------------------+-------------------------------------------+
| Dashboard            | Welcome back, [Candidate]                 |
| Find jobs            |                                           |
| My profile           | Profile completeness                      |
| My CV                | [----------------------       ]          |
| My applications      |                                           |
| Account settings     | Recent applications                       |
|                      | +---------------------------------------+ |
|                      | | Job             Company       Status   | |
|                      | | Backend Dev     Company A     Review   | |
|                      | | QA Engineer     Company B     New      | |
|                      | +---------------------------------------+ |
|                      | [ View all applications ]                 |
+----------------------+-------------------------------------------+
~~~

Show only the signed-in candidate's profile and applications. Profile completeness is informational; do not invent a score if no calculation is agreed. Status labels use server-provided status values.

### 5.5 Candidate profile and CV

~~~text
+------------------------------------------------------------------+
| Candidate Portal > My profile                                    |
+------------------------------------------------------------------+
| Professional profile                                             |
| Full name       [name, read-only]  Edit in Account settings      |
| Headline        [________________________________]               |
| Phone           [________________________________]               |
| Summary         [________________________________]               |
| Skills          [________________________________]               |
| Experience summary [_____________________________]               |
|                                      [ Cancel ] [ Save profile ] |
+------------------------------------------------------------------+
| CV document                                                      |
| Current file: [filename]                                         |
| File type / size: [metadata]                                     |
| [ Choose file ]                          [ Upload / Replace ]    |
| [ Download my CV ]                         [ Remove CV ]          |
+------------------------------------------------------------------+
~~~

Profile fields map to the candidate profile API. Show accepted CV formats and maximum size only after confirmation. CV downloads must use the authorized backend endpoint; never expose a public storage path.

### 5.6 Recruiter dashboard

~~~text
+------------------------------------------------------------------+
| HireHub | Recruiter Portal             Company [ v ]    Account  |
+----------------------+-------------------------------------------+
| Dashboard            | Recruiter overview                        |
| Company profile      |                                           |
| Manage jobs          | [Published jobs] [Drafts] [Applications]  |
|                      |                                           |
|                      | Recent activity                           |
|                      | +---------------------------------------+ |
|                      | | Job             New   Review Interview | |
|                      | | Backend Dev      8      4       2       | |
|                      | | QA Engineer      3      1       0       | |
|                      | +---------------------------------------+ |
|                      | [ Manage jobs ] [ Review applications ]   |
+----------------------+-------------------------------------------+
~~~

Dashboard counts must come from authorized company data. Omit metrics not supplied by the API rather than showing fabricated values.

### 5.7 Recruiter create/edit job

~~~text
+------------------------------------------------------------------+
| Recruiter Portal > Manage jobs > Create job                      |
+------------------------------------------------------------------+
| Job information                                                  |
| Title             [________________________________]             |
| Description       [________________________________]             |
| Requirements      [________________________________]             |
| Required skills   [________________________________] [ Add ]     |
| Country           [________________] City [________________]     |
| Employment type   [ v ]       Remote? [ ]                         |
| Salary minimum    [________]  Salary maximum [________]           |
| Currency          [ v ]       Application deadline [ date ]      |
| Application questions                                            |
| [ Add question ]                                                 |
| 1. [Question text________________________] [Type v] [Required x] |
|                              [ Save draft ] [ Publish ]           |
+------------------------------------------------------------------+
~~~

Save draft and publish are separate actions. Publishing requires backend confirmation of company approval, recruiter authorization, and valid job data. Editing a published job may be restricted after applications exist. Question changes must preserve application-history integrity.

### 5.8 Recruiter application review

~~~text
+------------------------------------------------------------------+
| Recruiter Portal > Applications                                  |
+------------------------------------------------------------------+
| Job: Backend Developer     Status [All v]     Search [________]  |
+------------------------------------------------------------------+
| Candidate       Applied       Status       Action                 |
| Candidate A     02 Jan        New          [ Review ]             |
| Candidate B     01 Jan        Interview    [ Review ]             |
| Candidate C     30 Dec        Review       [ Review ]             |
+------------------------------------------------------------------+
| Application detail                                               |
| Candidate profile summary       Application answers              |
| Authorized CV action            Status history                   |
| Change status [ v ]   Note [____________________________]        |
|                                           [ Update status ]       |
| Interview assignments (if enabled by approved policy)            |
+------------------------------------------------------------------+
~~~

Recruiters see only applications for authorized company jobs. CV access is checked by the backend. Status changes follow permitted transitions and show actor, old status, new status, timestamp, and permitted note.

### 5.9 Interviewer assignments and evaluation

~~~text
+------------------------------------------------------------------+
| Interviewer Portal > My assignments                              |
+------------------------------------------------------------------+
| Pending                                                         |
| Candidate       Job                 Assigned       Action         |
| Candidate A     Backend Developer   02 Jan         [ Evaluate ]   |
+------------------------------------------------------------------+
| Evaluation form                                                  |
| Candidate and job context (permitted information only)           |
| Criterion 1: [Score v]                                           |
| Reason: [____________________________________________________]   |
| Criterion 2: [Score v]                                           |
| Reason: [____________________________________________________]   |
| Overall comments:                                                |
| [____________________________________________________________]  |
|                                      [ Save draft ] [ Submit ]   |
+------------------------------------------------------------------+
~~~

Show only assignments belonging to the signed-in interviewer. Use approved criteria and score ranges. If draft evaluations are not supported by the backend, do not show Save draft. After submission, show the interviewer's own evaluation.

### 5.10 Administrator company review

~~~text
+------------------------------------------------------------------+
| Admin Portal > Company requests                                  |
+------------------------------------------------------------------+
| Status [Pending v]   Search [____________________]               |
+------------------------------------------------------------------+
| Company          Submitted       Status       Action              |
| Example Ltd      02 Jan          Pending      [ Review ]          |
+------------------------------------------------------------------+
| Company details                                                  |
| Name, website, country, submitted representative                 |
| Review note [________________________________________________]   |
|                                      [ Reject ] [ Approve ]      |
+------------------------------------------------------------------+
~~~

Approval and rejection require administrator permission and confirmation. Show the result only after server confirmation. Rejection-note requirements follow the approved workflow.

### 5.11 Company registration

~~~text
+------------------------------------------------------------------+
| HireHub                              Notifications      Account  |
+------------------------------------------------------------------+
| Register your company                                            |
| Company name      [________________________________]             |
| Description       [________________________________]             |
| Website           [________________________________]             |
| Country           [________________________________]             |
|                                      [ Cancel ] [ Submit ]       |
+------------------------------------------------------------------+
| Request status: Pending | Approved | Rejected                    |
+------------------------------------------------------------------+
~~~

The person must be signed in. After submission, show the pending status. Recruiter navigation appears only after an administrator approves the company. Resubmission after rejection depends on the onboarding decision in Section 12.

### 5.12 Notifications

~~~text
+------------------------------------------------------------------+
| Notifications                                                    |
+------------------------------------------------------------------+
| (new)  Application status changed          [date] [ Mark read ]  |
|        Interview assignment                [date]                |
+------------------------------------------------------------------+
~~~

Show only the signed-in user's notifications, with an empty state when there are none.

## 6. Form and field planning

| Screen/form | Fields | Main validation and behavior |
|---|---|---|
| Candidate registration | Name, email, password, confirmation | Required fields, unique valid email, password policy; server assigns candidate role |
| Login | Email, password | Required fields, generic failure message, backend rate limiting |
| Candidate profile | Headline, phone, summary, skills, experience summary (name is read-only) | Backend length/format rules; own profile only |
| CV upload | File | Approved type and size; private storage; clear upload errors |
| Account settings | Name | Required; updates the signed-in user only |
| Job search | Keyword, skill, country, city, remote, employment type, salary range, currency | Supported filters; preserve filters across pagination |
| Company registration | Name, description, website, country | Name and country required, valid website; one submission at a time |
| Job create/edit | Title, description, requirements, skills, location, remote, type, salary, deadline | Required fields, salary minimum not greater than maximum, valid deadline |
| Job questions | Text, type, required flag, order | Supported types; question belongs to selected job |
| Job application | Required questions and CV selection/confirmation | Job open; required answers present; duplicate prevented |
| Application status | New status, optional note | Server validates permission and transition |
| Interview evaluation | Criterion scores, reasons, overall comment | Assigned interviewer only; score range and required reasons |
| Company review | Decision, review note | Administrator only; valid pending-state transition |

Do not hardcode field lengths, CV limits, score ranges, or status transitions until the backend contract and supervisor decisions confirm them.

## 7. Shared UI components

| Component | Responsibility |
|---|---|
| AppLayout | Shared authenticated shell |
| PublicLayout | Public header and footer |
| RoleNavigation | Role-aware navigation links |
| PageHeader | Page title, breadcrumb, and primary action |
| Button | Consistent primary, secondary, and destructive actions |
| TextInput / TextArea / Select | Accessible labelled controls |
| FormField | Label, hint, required indicator, and field error |
| Alert | Page-level success, warning, and error messages |
| StatusBadge | Consistent application, job, and company status |
| DataTable | Responsive data with loading and empty states |
| Pagination | Collection navigation |
| SearchFilters | Reusable search and filter controls |
| ConfirmDialog | Confirmation for destructive or consequential actions |
| FileUpload | CV selection, validation feedback, and progress |
| LoadingState | Loading indicator or skeleton |
| EmptyState | Helpful no-data explanation and next action |
| ErrorState | Safe error message and retry action |

Use semantic HTML and native form behavior where possible. Shared components must retain visible labels and keyboard accessibility.

## 8. Required UI states

| State | Expected UI behavior |
|---|---|
| Initial loading | Show progress or skeleton; prevent duplicate submissions |
| Empty collection | Explain that there are no records and show a relevant next action |
| Search has no results | Explain no records match and allow clearing filters |
| Success | Show concise confirmation and update displayed data |
| Validation error (422) | Show field-specific messages and preserve safe input |
| Unauthenticated (401) | Redirect to sign-in or show expired-session message |
| Forbidden (403) | Show access-denied message without exposing protected data |
| Not found (404) | Show a not-found page or resource message |
| Conflict (409) | Explain duplicate/conflicting action and refresh relevant data |
| Too many requests (429) | Explain there were too many attempts and when to try again; keep form values; do not retry automatically |
| Server/network error | Show safe message and retry; never expose stack traces |
| File upload in progress | Show progress and prevent duplicate uploads |
| Session expired | Explain sign-in is required; protect unsaved work where practical |

## 9. API dependencies by screen

The paths below follow the proposed [API planning document](./api-planning.md). They are dependencies, not proof that every endpoint is implemented. The current-user endpoint is planned as GET /api/v1/auth/me; the existing backend route must be aligned with this contract before frontend AuthContext depends on it.

| Screen | Planned API resources |
|---|---|
| Sign in | POST /api/v1/auth/login |
| Registration | POST /api/v1/auth/register |
| Authenticated app bootstrap | GET /api/v1/auth/me |
| Sign out | POST /api/v1/auth/logout |
| Public job listing | GET /api/v1/jobs |
| Job details | GET /api/v1/jobs/{job} and GET /api/v1/jobs/{job}/questions |
| Candidate profile | GET/PATCH /api/v1/candidate/profile |
| Candidate CV | POST/GET/DELETE /api/v1/candidate/cv and authorized download endpoint |
| Candidate applications | GET /api/v1/candidate/applications |
| Candidate application details | GET /api/v1/candidate/applications/{application} and GET /api/v1/applications/{application}/history |
| Candidate dashboard | Built from the candidate profile and applications list endpoints |
| Account settings | PATCH /api/v1/auth/me, GET /api/v1/candidate/data-export, POST /api/v1/candidate/deletion-request |
| Interviewer assignment by recruiter | POST /api/v1/applications/{application}/interviewer-assignments |
| Company members | GET/POST /api/v1/companies/{company}/members and PATCH /api/v1/companies/{company}/members/{member} |
| Submit application | POST /api/v1/jobs/{job}/applications |
| Recruiter jobs | GET/POST /api/v1/recruiter/jobs and GET/PATCH /api/v1/recruiter/jobs/{job} |
| Recruiter job actions | Publish, close, and job-question endpoints from the API plan |
| Recruiter applications | GET /api/v1/recruiter/applications, GET /api/v1/recruiter/applications/{application}, PATCH /api/v1/applications/{application}/status |
| Interviewer assignments | GET /api/v1/interviewer/assignments and assignment detail |
| Interview evaluation | Evaluation create/read endpoints from the API plan |
| Company administration | GET /api/v1/admin/companies and company approval endpoint |
| Company registration and profile | POST /api/v1/companies and GET/PATCH /api/v1/companies/{company} |
| Recruiter dashboard | GET /api/v1/recruiter/dashboard |
| Admin dashboard | GET /api/v1/admin/dashboard |
| Admin audit log | GET /api/v1/admin/audit-logs |
| Admin user management | GET /api/v1/admin/users and PATCH /api/v1/admin/users/{user} |
| Notifications | GET /api/v1/notifications and mark-as-read endpoint |

For Sanctum SPA authentication, use credentialed requests and obtain the CSRF cookie before state-changing authentication requests. Do not store bearer tokens in localStorage or sessionStorage.

## 10. Responsive and accessibility requirements

- Start with a mobile-friendly content layout and expand to multi-column layouts at larger breakpoints.
- On small screens, convert wide tables into stacked cards or an intentional horizontally scrollable region.
- Do not rely on color alone to communicate status; include readable text.
- Every input must have a programmatically associated label.
- Connect field errors to the relevant input.
- All actions must be keyboard reachable and have visible focus styles.
- Use descriptive button text such as “Publish job” rather than “OK”.
- Use confirmation dialogs for destructive or consequential actions.
- Respect reduced-motion preferences.
- Maintain readable contrast and text sizes.
- Announce important asynchronous success/error messages to assistive technology.

## 11. Suggested implementation order

1. Establish shared layouts, route handling, and reusable UI primitives.
2. Implement public home, job listing, and job detail screens using synthetic data or confirmed API endpoints.
3. Implement authentication screens and authenticated app bootstrap after the /auth/me route contract is settled.
4. Implement candidate profile, CV, and application screens.
5. Implement recruiter job management and application review.
6. Implement interviewer assignments and evaluation.
7. Implement administrator company approval and platform management.
8. Add responsive refinements, accessibility checks, and end-to-end workflow tests.

Use clearly identified mock data only where an API is not available. Isolate mocks and remove them before integration.

## 12. Decisions requiring team/supervisor confirmation

1. Can one user hold multiple roles, and how should portal switching work?
2. Can a recruiter manage multiple companies, and what membership roles are required?
3. What are the final company onboarding and rejection/resubmission steps?
4. What are the final job fields, employment types, salary visibility rules, and edit restrictions after applications arrive?
5. Which CV formats and maximum file size are accepted? Can previous CV versions be retained?
6. What are the final application status transitions, including withdrawal and reopening?
7. Who can assign interviewers, and can an application have multiple interviewers?
8. What are the approved evaluation criteria and score ranges?
9. When can interviewers and recruiters view submitted evaluations?
10. Which profile, company, and account settings can each role edit?
11. Which notification events and channels are included in the first release?
12. Which screens and data are required for the first supervisor demonstration?

## 13. Day 6 completion checklist

- [x] Map public screens and routes.
- [x] Map Candidate, Recruiter, Interviewer, and Administrator screens.
- [x] Define role-aware navigation and shared page layouts.
- [x] Create low-fidelity wireframes for the main workflows.
- [x] Identify primary form fields and validation expectations.
- [x] Define loading, empty, success, validation, authorization, and error states.
- [x] Map screens to proposed API resources.
- [x] Document responsive and accessibility requirements.
- [ ] Review the screen plan and wireframes with the team/supervisor.
- [ ] Confirm open product decisions before detailed visual design.
- [ ] Produce high-fidelity mockups after review and approval.

**Next activity:** Week 1, Day 7 — Review planning outputs with the team/supervisor, resolve outstanding decisions, and prepare the first implementation backlog.
