# HireHub — Requirements Analysis

**Project:** HireHub: Job Board and Applicant Tracking System  
**Project type:** Web application  
**Internship:** OliSD, DEC-2026 batch  
**Document:** Requirements Analysis  
**Status:** Week 1 planning — draft for team and supervisor review

---

## 1. Project Overview

HireHub is a web-based job board and applicant tracking system (ATS). It helps candidates discover jobs and submit applications, while helping companies organize recruitment in one place.

The system will support the recruitment process from publishing a vacancy through reviewing applications, interviewing candidates, recording evaluations, and communicating decisions.

This document describes the business problem, users, scope, functional requirements, quality requirements, constraints, and decisions that must be confirmed before implementation.

## 2. Business Problem

Small and growing companies may receive job applications through email and other disconnected channels. This can cause:

- Candidate applications and CVs to become difficult to organize or get lost.
- Recruiters to spend significant time tracking applicants manually.
- Candidates to have little visibility into their application progress.
- Different interviewers to evaluate candidates inconsistently.
- Hiring teams to lack a reliable history of recruitment decisions.

HireHub aims to provide a centralized, traceable, and consistent recruitment workflow.

## 3. Project Objectives

1. Allow candidates to find and apply for published job opportunities.
2. Give candidates one profile and a reusable CV for their applications.
3. Help recruiters create and manage job vacancies and applications.
4. Provide a clear hiring pipeline with application status history.
5. Allow interviewers to submit structured scores with explanations.
6. Notify candidates when relevant application updates occur.
7. Protect candidate information and enforce role-based access.
8. Keep recruitment decisions under human control; the system must not automatically accept or reject candidates.

## 4. Stakeholders and System Actors

### 4.1 Candidate

A person looking for a job and applying through HireHub.

Candidate capabilities:

- Register, sign in, and manage their account.
- Create and update a candidate profile.
- Upload and manage a CV.
- Browse, search, and filter published jobs.
- View job details and job-specific application questions.
- Apply for a job.
- View their own applications and current statuses.
- Review the history or updates available for their own applications.
- Download or request deletion of their own personal data, subject to the confirmed retention and audit policy.

### 4.2 Recruiter

A company representative responsible for managing vacancies and applications.

Recruiter capabilities:

- Access only the company and recruitment data they are authorized to manage.
- Create job vacancies as drafts.
- Edit, publish, and close their company's jobs.
- Set job descriptions, requirements, deadlines, and job-specific questions.
- View applications submitted to authorized company jobs.
- Review candidate profiles and CVs where permitted.
- Move applications through the hiring pipeline.
- Send or trigger candidate status notifications.
- View application status history.

### 4.3 Interviewer

A person assigned to evaluate candidates during the interview stage.

Interviewer capabilities:

- View candidates and applications assigned to them.
- Access the information needed for their assigned evaluation.
- Complete standardized evaluation questions.
- Submit scores and written reasons for those scores.
- View their own submitted evaluations.

**Evaluation privacy rule:** Interviewers must not see other interviewers' scores before submitting their own evaluation. The exact visibility rules after submission should be confirmed with the supervisor.

### 4.4 Administrator

A platform administrator responsible for platform-level management.

Administrator capabilities:

- Manage platform users and roles as authorized.
- Review and approve companies before they use recruiter features.
- Manage or investigate platform-level issues.
- Maintain appropriate platform oversight without unnecessarily accessing private candidate information.

## 5. Project Scope

### 5.1 In Scope — Required Features

- User authentication and role-based authorization.
- Company management and company approval.
- Candidate profile management.
- Secure CV upload and access.
- Job creation, editing, publishing, and closing.
- Job search and filtering.
- Job-specific application questions.
- Job applications and duplicate-application prevention.
- Application status pipeline.
- Application status history and audit information.
- Interviewer assignment and structured evaluation.
- Candidate email notifications.
- Candidate access to their own application status.
- Basic administration.

### 5.2 Nice-to-Have Features

These features may be considered after the required workflow is working:

- Anonymizing candidate names during initial application review.
- Saved job searches.
- Interview calendar or scheduling support.

### 5.3 Out of Scope

- Automatic hiring, rejection, or ranking decisions made by the system.
- Use of real candidate data or real CVs during development and testing.
- Paid job posting or payment processing.
- Features not agreed by the team or supervisor.

Development and demonstrations must use fictional test users, companies, jobs, and CV files.

## 6. Functional Requirements

Functional requirements describe what the system must do.

### FR-01: Authentication and Account Access

- Users must be able to register and sign in using the agreed authentication method.
- The system must distinguish Candidate, Recruiter, Interviewer, and Administrator roles.
- Protected operations must require an authenticated user.
- Users must not gain permissions merely by changing frontend data or request parameters.
- Account and role changes must be restricted to authorized operations.

### FR-02: Company Management

- A company must have a profile containing its agreed basic information.
- A company must be approved by an administrator before its recruiter features are enabled.
- Recruiters must only manage companies they are authorized to represent.
- Company access must be checked by the backend for every protected operation.

### FR-03: Job Management

- Authorized recruiters must be able to create jobs in draft status.
- Recruiters must be able to edit their authorized jobs.
- Recruiters must be able to publish and close jobs.
- A job may include a title, description, required skills, location, country, remote-work option, salary information, and application deadline where provided.
- Only published and currently open jobs should appear in normal candidate job search results.
- The system must prevent applications to jobs that are closed or past their application deadline.

### FR-04: Job Search and Filtering

Candidates must be able to search published jobs using relevant criteria, including:

- Keywords.
- Skills.
- Country or location.
- Remote-work option.
- Salary range, when salary information is available.

Search results must not expose draft or closed jobs as open opportunities.

### FR-05: Candidate Profile and CV

- Candidates must be able to create and update their own profile.
- A candidate must be able to upload a CV for use in applications.
- The system should allow the candidate to reuse the stored CV when applying to different jobs.
- CV files must not be publicly accessible through guessable or unrestricted URLs.
- Only the candidate and authorized recruitment users should access a CV for a legitimate recruitment purpose.
- File type, size, storage, and replacement rules must be defined during technical design.

### FR-06: Job Application

- A candidate must be able to apply to an eligible published job.
- The application must be associated with the candidate and the selected job.
- The candidate must be able to answer questions configured for that job.
- The system must prevent the same candidate from submitting duplicate applications to the same job.
- The backend must validate application eligibility even if a request is sent outside the frontend.
- The candidate must be able to see their own submitted applications.

### FR-07: Hiring Pipeline and Application Status

The required application stages are:

1. New
2. Review
3. Interview
4. Offer
5. Refused

- Authorized recruiters must be able to move applications through the agreed stages.
- The system must validate status changes on the backend.
- A candidate must be able to see the current status of their own application.
- A status update must record who made the change, the previous status, the new status, and the timestamp.
- The system must not silently overwrite or remove status history.

The exact permitted transitions, including whether an application can move backward or be reopened, must be confirmed by the team. The initial expected path is New → Review → Interview → Offer or Refused.

### FR-08: Interviewer Assignment and Evaluation

- Authorized users must be able to assign interviewers to applications.
- Interviewers must only access evaluations assigned to them.
- The evaluation form must use standardized questions or criteria agreed by the team.
- Interviewers must provide a score and a reason or explanation for each required evaluation.
- The system must record the evaluator and submission time.
- Interviewers must not see other interviewers' scores before submitting their own evaluation.

### FR-09: Notifications

- The system must send an email notification when a candidate-relevant application update occurs, according to the agreed notification rules.
- Email delivery must be testable in the development environment using Mailpit.
- A failed email delivery must not corrupt the application or status-history data.
- Notification events and their retry or failure behavior should be defined during implementation.

### FR-10: Candidate Data Access and Deletion

- Candidates must be able to access and download their own data as supported by the application.
- Candidates must be able to request or initiate deletion of their own data according to the agreed policy.
- The system must not allow one candidate to access or delete another candidate's data.
- The team must define how deletion interacts with legal, operational, and audit-history requirements before implementing permanent deletion.

### FR-11: Administration

- Administrators must be able to approve or reject company registration requests.
- Administrators must be able to manage platform-level access and investigate issues within their authorized scope.
- Administrative actions that affect important records should be auditable.

## 7. Non-Functional Requirements

### 7.1 Security and Authorization

- Enforce authorization on the backend for every protected resource and action.
- Apply role-based access control and company-level data isolation.
- Candidates may access only their own profile, CV, and applications.
- Recruiters may access only data belonging to companies they are authorized to manage.
- Interviewers may access only their assigned evaluations and permitted application information.
- Validate and safely store uploaded files.
- Keep secrets and credentials out of source control.
- Use secure password handling and the agreed authentication mechanism.
- Do not rely on frontend route protection as the only security control.

### 7.2 Privacy and Fairness

- Use fictional data in development, testing, and demonstrations.
- Do not request age, religion, family status, or a candidate photograph as part of the recruitment workflow.
- Do not make automatic hiring or rejection decisions.
- Restrict personal data to users who need it for an authorized purpose.
- Keep a traceable record of important recruitment status changes.

### 7.3 Reliability and Data Integrity

- Prevent duplicate applications for the same candidate and job.
- Preserve application and evaluation relationships correctly.
- Validate input on the server.
- Handle invalid requests and failures with clear responses.
- Ensure a notification failure does not undo a valid recruitment status change.

### 7.4 Usability and Compatibility

- Provide clear navigation for each role.
- Display useful validation and error messages.
- Make the interface responsive for common desktop, tablet, and mobile screen sizes.
- Keep candidate and recruiter workflows understandable and consistent.

### 7.5 Maintainability and Testing

- Organize backend and frontend code into understandable modules.
- Use consistent naming and formatting.
- Test important business rules, authorization, and API behavior.
- Include automated backend tests and browser-level tests where practical.
- Document setup, environment variables, and how to run the application.

## 8. Agreed Technology Direction

The project brief proposes the following technology stack:

| Layer / Purpose | Technology |
|---|---|
| Backend | Laravel 12 / PHP |
| Frontend | React |
| Styling | Tailwind CSS |
| Database | MySQL |
| API authentication | Laravel Sanctum (present in the initial backend setup; confirm final auth design) |
| Email testing | Mailpit |
| Backend testing | Pest or PHPUnit |
| Browser testing | Playwright |

The current repository has Laravel backend scaffolding and a React/Vite frontend. The team should confirm any changes to the stack with the supervisor before implementation.

## 9. Main Business Rules

1. Only authenticated and authorized users can perform protected actions.
2. A recruiter can manage only jobs and applications belonging to an authorized company.
3. A candidate can apply only to a published, open job before its deadline.
4. A candidate cannot apply more than once to the same job.
5. A candidate can view only their own applications and personal information.
6. An interviewer can submit evaluations only for assigned applications.
7. An interviewer cannot see other interviewers' scores before submitting their own evaluation.
8. Application status changes must be recorded with actor, old status, new status, and timestamp.
9. A status change must not automatically decide whether a candidate is hired.
10. Development and demonstration data must be fictional.

## 10. Acceptance Criteria

The first usable release should meet these high-level checks:

- A user can sign in and access only the features permitted for their role.
- An administrator can approve a company.
- An authorized recruiter can create a draft job and publish it.
- A candidate can find an open job using search or filters.
- A candidate can create a profile, upload a CV, and apply to an open job.
- A second application by the same candidate to the same job is rejected safely.
- An authorized recruiter can review an application and update its status.
- Each status change is stored with the responsible user, old status, new status, and timestamp.
- An assigned interviewer can submit a structured evaluation with scores and reasons.
- An interviewer cannot view another interviewer's score before submitting their own.
- Candidate-relevant status updates can be delivered through the email notification workflow.
- A candidate cannot access another candidate's profile, CV, or application by changing an ID or URL.
- A recruiter cannot access another company's applications without authorization.
- The application can be demonstrated using fictional data.

## 11. Constraints and Assumptions

- The planned project duration is eight weeks.
- The project team consists of four interns.
- The project is at an intermediate level.
- The initial implementation should prioritize the required features before nice-to-have features.
- The technology stack is based on the project brief and existing repository setup.
- Real candidate data must not be used.
- Final details not specified in the brief must be agreed with the supervisor and team rather than assumed.

## 12. Open Questions for Supervisor and Team

The following decisions need confirmation before the related features are designed or implemented:

1. **Team responsibilities:** Who owns backend, frontend, database/design, testing, and integration tasks?
2. **Recruiter and interviewer roles:** Can one user hold both roles?
3. **Company approval:** What information and conditions are required for administrator approval?
4. **Interviewer assignment:** Who can assign interviewers, and can an application have multiple interviewers?
5. **Evaluation criteria:** What exact questions, scoring scale, and weighting should be used?
6. **Score visibility:** After an interviewer submits their own score, can they see other submitted scores?
7. **Status transitions:** Which transitions are allowed, and can applications be reopened or moved backward?
8. **Deletion and audit history:** What information must be permanently deleted, anonymized, or retained when a candidate requests deletion?
9. **CV handling:** What file types and maximum file size are allowed, and where will files be stored?
10. **Email delivery:** Which email service will be used outside local development with Mailpit?
11. **Authentication:** What login and account-verification flow is required?
12. **Anonymized review:** Is anonymous candidate review required for the first release or only a future enhancement?

## 13. Suggested Eight-Week Delivery Plan

| Week | Focus | Expected outcome |
|---|---|---|
| 1 | Requirements and design | Requirements, role workflows, ERD, architecture, API plan, and screen plan |
| 2 | Foundation | Authentication, roles, and company management |
| 3 | Job management | Create, edit, publish, close, search, and filter jobs |
| 4 | Candidate applications | Candidate profiles, CV handling, and applications |
| 5 | Hiring workflow | Application pipeline, status history, and notifications; midpoint demo |
| 6 | Interview evaluation | Interviewer assignment, scoring, and explanations |
| 7 | Quality | Authorization checks, privacy, automated tests, and responsive UI |
| 8 | Delivery | Deployment, documentation, user guide, and final presentation |

This plan is a planning baseline and may be adjusted after task allocation and supervisor feedback.

## 14. Definition of Key Terms

- **ATS (Applicant Tracking System):** Software used to organize and manage job applications and recruitment stages.
- **Candidate:** A person who applies for a job.
- **Recruiter:** A company representative who manages job vacancies and applications.
- **Interviewer:** A person assigned to evaluate a candidate.
- **Application:** A candidate's submission for a particular job.
- **Hiring pipeline:** The stages an application passes through during recruitment.
- **Status history:** A record of application status changes, including who changed the status and when.
- **Company isolation:** Ensuring a company user cannot access another company's protected recruitment data.

---

**Next Week 1 activities:** Define role workflows and use cases, design the database ERD, document the system architecture, plan the API endpoints, and sketch the main screens.

**Review note:** This is a requirements-analysis draft based on the project brief. The open questions above should be resolved with the supervisor and team before implementation decisions are finalized.
