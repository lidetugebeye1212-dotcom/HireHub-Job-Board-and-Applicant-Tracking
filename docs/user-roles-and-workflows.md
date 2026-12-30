# HireHub — User Roles, Use Cases, and Workflows

**Project:** HireHub: Job Board and Applicant Tracking System  
**Document:** User Roles, Use Cases, and Workflows  
**Status:** Week 1 — Day 2 planning draft  
**Related document:** [Requirements Analysis](./requirements-analysis.md)

---

## 1. Purpose

This document describes who uses HireHub, what each user is allowed to do, and how the main recruitment workflows move from one step to another.

It is a design document, not an implementation specification. Items marked **To confirm** must be agreed by the project team and supervisor before implementation.

## 2. System Actors

HireHub has four main actors.

| Actor | Main responsibility | Main area |
|---|---|---|
| Candidate | Find jobs, maintain profile, apply, and track applications | Candidate portal |
| Recruiter | Manage company jobs and process applications | Recruiter portal |
| Interviewer | Evaluate candidates assigned to them | Interview portal |
| Administrator | Approve companies and manage the platform | Admin portal |

### 2.1 Candidate

A candidate is a registered user who is looking for a job.

The candidate can:

- Register and sign in.
- Create and update their own profile.
- Upload and manage their CV.
- Search and filter published jobs.
- Read job details and application questions.
- Submit an application to an eligible job.
- View their own applications and current statuses.
- Access or request deletion of their own data according to the agreed policy.

The candidate cannot:

- Publish or edit jobs.
- View another candidate's private profile, CV, or applications.
- Change their own application status.
- View internal interviewer evaluations unless the product policy explicitly allows it.

### 2.2 Recruiter

A recruiter is a user authorized to represent a company.

The recruiter can:

- View and manage the authorized company's profile, where permitted.
- Create and edit the company's job drafts.
- Publish and close the company's jobs.
- Configure job-specific application questions.
- View applications for the company's jobs.
- Review candidate application information and CVs when authorized.
- Move applications through permitted hiring stages.
- Assign interviewers if the team confirms this permission.
- View application status history.
- Trigger candidate notifications through the agreed workflow.

The recruiter cannot:

- Manage another company's jobs or applications.
- Access candidate information unrelated to an authorized recruitment purpose.
- Change administrator-only company approval settings.
- See or modify an interviewer's private evaluation before the permitted visibility point.

### 2.3 Interviewer

An interviewer is a user assigned to evaluate one or more applications.

The interviewer can:

- Sign in and view their assigned interviews or applications.
- Read the candidate information needed for the assigned evaluation.
- Complete the agreed evaluation form.
- Provide scores and written reasons.
- Submit their evaluation.
- View their own submitted evaluation.

The interviewer cannot:

- View applications that are not assigned to them.
- Change job details or company settings.
- Change the application's hiring status unless separately authorized.
- View another interviewer's score before submitting their own evaluation.

**To confirm:** Whether interviewers can see other submitted evaluations after they submit their own.

### 2.4 Administrator

An administrator manages platform-level operations.

The administrator can:

- View company registration requests.
- Approve or reject company registration requests.
- Manage platform accounts and roles within the agreed policy.
- Investigate platform issues.
- Review platform-level records when necessary and authorized.

The administrator should not access private candidate information without a legitimate administrative reason.

---

## 3. Role and Permission Matrix

Legend: **Yes** = permitted for the role, subject to resource ownership and validation. **No** = not permitted by default. **Conditional** = requires an explicit assignment or supervisor/team decision.

| Action | Candidate | Recruiter | Interviewer | Administrator |
|---|---:|---:|---:|---:|
| Register/sign in | Yes | Yes | Yes | Yes |
| Manage own candidate profile | Yes | No | No | Conditional |
| Upload/manage own CV | Yes | No | No | No |
| Search published jobs | Yes | Yes | Conditional | Yes |
| Create/edit company job | No | Yes | No | Conditional |
| Publish/close company job | No | Yes | No | Conditional |
| Apply to a job | Yes | No | No | No |
| View own applications | Yes | No | No | Conditional |
| View applications for authorized company | No | Yes | Conditional | Conditional |
| Change application status | No | Yes | No by default | Conditional |
| View assigned application | No | Conditional | Yes | Conditional |
| Submit interview evaluation | No | No | Yes | No |
| Approve a company | No | No | No | Yes |
| View status history | Own only | Authorized company only | Assigned context only | Conditional |
| Manage platform roles | No | No | No | Yes |

**Security note:** This matrix describes product permissions. The backend must enforce every permission and verify ownership or assignment on each request. Hiding a button in React is not sufficient authorization.

---

## 4. Use Cases

### 4.1 Candidate Use Cases

| ID | Use case | Description | Expected result |
|---|---|---|---|
| C-01 | Register account | Candidate creates an account | Candidate account is created |
| C-02 | Sign in | Candidate authenticates | Candidate reaches candidate portal |
| C-03 | Manage profile | Candidate creates or updates profile | Own profile is saved |
| C-04 | Upload CV | Candidate uploads a CV | CV is securely stored and associated with candidate |
| C-05 | Search jobs | Candidate searches and filters open jobs | Matching published jobs are displayed |
| C-06 | View job | Candidate opens a job detail page | Job information and questions are displayed |
| C-07 | Apply for job | Candidate submits answers and application | One application is created |
| C-08 | Track application | Candidate views application status | Own current status is displayed |
| C-09 | Manage personal data | Candidate downloads or requests deletion of data | Request is handled under the data policy |

### 4.2 Recruiter Use Cases

| ID | Use case | Description | Expected result |
|---|---|---|---|
| R-01 | Sign in | Recruiter authenticates | Recruiter portal is displayed |
| R-02 | Create job draft | Recruiter creates a vacancy | Draft job is saved |
| R-03 | Edit job | Recruiter updates an authorized job | Job changes are saved |
| R-04 | Publish job | Recruiter publishes a valid draft | Job becomes visible to candidates |
| R-05 | Close job | Recruiter closes an open job | New applications are prevented |
| R-06 | Review applications | Recruiter views applications for an authorized job | Authorized applications are displayed |
| R-07 | Update status | Recruiter moves an application to a permitted stage | Status and history are saved |
| R-08 | Assign interviewer | Recruiter or authorized user assigns interviewer | Interviewer receives an assignment |
| R-09 | Notify candidate | System sends an update notification | Notification attempt is recorded |

### 4.3 Interviewer Use Cases

| ID | Use case | Description | Expected result |
|---|---|---|---|
| I-01 | Sign in | Interviewer authenticates | Interview portal is displayed |
| I-02 | View assignments | Interviewer opens assigned applications | Only assigned applications are shown |
| I-03 | Evaluate candidate | Interviewer completes evaluation criteria | Scores and reasons are entered |
| I-04 | Submit evaluation | Interviewer submits evaluation | Evaluation is saved with evaluator and time |
| I-05 | View own evaluation | Interviewer views their submitted evaluation | Their own evaluation is displayed |

### 4.4 Administrator Use Cases

| ID | Use case | Description | Expected result |
|---|---|---|---|
| A-01 | Sign in | Administrator authenticates | Admin portal is displayed |
| A-02 | Review company | Administrator checks a company request | Company details are displayed |
| A-03 | Approve company | Administrator approves a company | Company becomes approved |
| A-04 | Reject company | Administrator rejects a company request | Company is not enabled for recruiter operations |
| A-05 | Manage platform access | Administrator manages permitted platform accounts/roles | Authorized change is recorded |

---

## 5. Main Workflows

### 5.1 Company Registration and Approval Workflow

1. A company representative submits a company registration request.
2. The system stores the company with a pending approval state.
3. An administrator reviews the submitted information.
4. The administrator approves or rejects the request.
5. If approved, authorized recruiter access for that company can be enabled.
6. If rejected, recruiter operations remain unavailable and the outcome is recorded.

**Business rule:** A recruiter must not publish jobs for a company that has not been approved.

**To confirm:** Whether the company representative creates their user account before or during company registration, and whether a rejected request can be edited and resubmitted.

### 5.2 Job Publishing Workflow

1. An authorized recruiter signs in.
2. The recruiter creates a job draft.
3. The recruiter enters job details, requirements, deadline, and optional salary/location information.
4. The recruiter configures job-specific application questions.
5. The recruiter reviews the draft.
6. The recruiter publishes the job.
7. The system validates the recruiter permission and job data.
8. The job becomes searchable if it is published and open.
9. The recruiter may later edit or close the job, subject to the agreed rules.

**Business rule:** A candidate cannot apply to a draft, closed, or expired job.

### 5.3 Candidate Application Workflow

1. The candidate signs in.
2. The candidate searches for a job.
3. The candidate opens the job details.
4. The candidate checks the requirements and application deadline.
5. The candidate completes the job-specific questions.
6. The candidate confirms or selects their stored CV, according to the agreed CV design.
7. The candidate submits the application.
8. The backend checks that the job is open and that the candidate has not already applied.
9. If valid, the system creates the application with the initial status **New**.
10. The candidate receives confirmation and can track the application.

If validation fails, the system returns a clear error and does not create a duplicate or invalid application.

### 5.4 Application Review and Hiring Workflow

1. A recruiter signs in.
2. The recruiter opens an authorized job.
3. The recruiter reviews its applications.
4. The recruiter opens an application and reviews permitted candidate information.
5. The recruiter decides the next human-controlled recruitment step.
6. The recruiter updates the application status to a permitted stage.
7. The system records the old status, new status, actor, and timestamp.
8. The system triggers the relevant candidate notification.
9. The candidate can see the updated status in their own account.

Initial proposed stages:

- New
- Review
- Interview
- Offer
- Refused

The expected high-level path is **New → Review → Interview → Offer or Refused**. Exact transition rules, including withdrawal, reopening, and moving backward, must be confirmed.

### 5.5 Interview Evaluation Workflow

1. An authorized user assigns an interviewer to an application.
2. The system records the assignment.
3. The interviewer signs in.
4. The interviewer opens the assigned application.
5. The interviewer completes the standardized evaluation criteria.
6. The interviewer enters scores and reasons.
7. The interviewer submits the evaluation.
8. The system saves the evaluation with the interviewer identity and submission time.
9. Before submission, the interviewer cannot see other interviewers' scores.
10. After submission, visibility follows the policy confirmed by the team.

**Important:** Scores support human evaluation. The system must not automatically accept or reject a candidate based on scores.

### 5.6 Candidate Data Access and Deletion Workflow

1. The candidate signs in.
2. The candidate opens the personal data area.
3. The candidate requests a download or deletion action.
4. The backend verifies that the request concerns the signed-in candidate's own data.
5. The system processes the request according to the approved retention and audit policy.
6. The system reports the result to the candidate.

**To confirm:** Whether deletion is immediate, scheduled, or handled as anonymization where audit records must be retained.

---

## 6. Application Status Lifecycle

The following diagram shows the initial proposed lifecycle. It is a business-level view, not the final transition validation rules.

```mermaid
flowchart TD
    A[Candidate submits application] --> B[New]
    B --> C[Review]
    C --> D[Interview]
    D --> E[Offer]
    D --> F[Refused]
    C --> F
    B --> F
```

Notes:

- **New** is assigned when a valid application is created.
- **Review** means the recruiter is reviewing the application.
- **Interview** means the candidate is progressing to an interview stage.
- **Offer** means the company has decided to make an offer.
- **Refused** means the application will not proceed.
- The system must record every status change.
- Whether an application can be reopened or moved backward remains **to confirm**.

---

## 7. End-to-End System Context

This diagram shows how the four actors interact with the HireHub application. It does not prescribe the final deployment architecture.

```mermaid
flowchart LR
    C[Candidate] --> H[HireHub Web Application]
    R[Recruiter] --> H
    I[Interviewer] --> H
    A[Administrator] --> H
    H --> DB[(Application Database)]
    H --> FS[(Private CV Storage)]
    H --> EM[Email Service]
```

The backend is responsible for validating requests, enforcing permissions, applying business rules, and coordinating database, file-storage, and email operations.

---

## 8. Important Workflow Rules

1. A user must be authenticated before accessing protected features.
2. A candidate can access only their own profile, CV, and applications.
3. A recruiter can access only companies and applications they are authorized to manage.
4. Only an approved company can use recruiter job-management features.
5. Only published, open, and non-expired jobs accept applications.
6. A candidate can submit only one application per job.
7. A new valid application starts with status **New**.
8. Only authorized users can change application statuses.
9. Every status change must store the actor, old status, new status, and timestamp.
10. Interviewers can evaluate only assigned applications.
11. Interviewers cannot see other interviewers' scores before submitting their own.
12. The system supports human decisions; it does not automatically hire or reject candidates.
13. CVs and personal data must be protected from unauthorized access.
14. Development and demonstration must use fictional data.

---

## 9. Decisions to Confirm

| # | Question | Why it matters |
|---|---|---|
| 1 | Can one user be both recruiter and interviewer? | Determines role and permission design |
| 2 | Who assigns interviewers? | Determines assignment permissions and workflow |
| 3 | Can an application have multiple interviewers? | Affects evaluation data model |
| 4 | Can interviewers see other scores after submitting their own? | Defines evaluation privacy |
| 5 | Which application status transitions are allowed? | Defines backend validation |
| 6 | Can candidates withdraw applications? | May require another status and workflow |
| 7 | Can rejected companies correct details and resubmit? | Defines company approval workflow |
| 8 | What happens to audit records after candidate deletion? | Defines retention and privacy behavior |
| 9 | Can recruiters edit a published job after applications arrive? | Affects candidate fairness and job history |
| 10 | Which user creates the company record? | Defines registration and onboarding flow |

---

## 10. Week 1 Day 2 Completion Checklist

- [x] Identify the four main system actors.
- [x] Describe each actor's responsibilities.
- [x] Create an initial role and permission matrix.
- [x] List the main use cases for each actor.
- [x] Describe company approval, job publishing, application, hiring, evaluation, and data workflows.
- [x] Document the proposed application status lifecycle.
- [x] Identify decisions requiring supervisor/team confirmation.

**Next Week 1 activity:** Day 3 — Database Entity Relationship Diagram (ERD). The ERD will translate these actors and workflows into database entities, attributes, primary keys, foreign keys, and relationships.
