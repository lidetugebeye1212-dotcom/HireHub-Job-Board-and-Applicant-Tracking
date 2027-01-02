# HireHub Database ERD and Data Design

**Project:** HireHub — Job Board and Applicant Tracking  
**Week:** 1, Day 3 — Database design  
**Status:** Proposed design for team and supervisor review  
**Database:** MySQL

## 1. Design goals

The database must support candidate profiles and CVs, company job postings, applications, job-specific questions, hiring stages, interviewer assignments, structured evaluations, and application history.

The design also aims to:
- Prevent duplicate applications to the same job.
- Keep company data isolated from other companies.
- Store private CV files outside public web access.
- Record who changed an application status and when.
- Support a user having more than one platform role where approved by the team.

This is a proposed logical design. Confirm the open questions in Section 8 before implementing migrations.

## 2. Main entities

| Entity | Purpose |
|---|---|
| users | Authentication identity and basic account information |
| roles | Platform-level role definitions such as candidate and administrator |
| user_roles | Many-to-many mapping between users and platform roles |
| companies | Employer/company profile and approval state |
| company_memberships | Connects users to companies and defines their company-level permissions |
| candidate_profiles | Candidate's professional profile and private CV metadata |
| job_postings | Job posts owned by a company |
| job_skills | Skills required by a particular job |
| job_questions | Questions configured for a particular job |
| applications | Candidate's application to a job |
| application_answers | Candidate's answers to job-specific questions |
| application_status_history | Audit trail of application status changes |
| interviewer_assignments | Assigns an interviewer to an application |
| evaluation_criteria | Standard criteria used to evaluate applicants |
| interview_evaluations | One submitted evaluation for an interviewer assignment |
| evaluation_scores | Score and written reason for each evaluation criterion |
| notifications | Records notification events and delivery state, if email tracking is implemented |
| audit_logs | Records important administrative actions |

## 3. Entity attributes

Types below are logical MySQL-oriented suggestions. Exact lengths, indexes, and Laravel migration types should be finalized during implementation.

### users
- id — BIGINT, primary key
- name — VARCHAR
- email — VARCHAR, unique
- password — VARCHAR (hashed)
- email_verified_at — nullable timestamp
- remember_token — nullable
- created_at, updated_at

### roles
- id — BIGINT, primary key
- name — VARCHAR, unique (candidate, administrator, or other approved platform roles)
- created_at, updated_at

### user_roles
- id — BIGINT, primary key
- user_id — FK to users.id
- role_id — FK to roles.id
- created_at
- Unique constraint: (user_id, role_id)

### companies
- id — BIGINT, primary key
- name — VARCHAR
- description — TEXT, nullable
- website — VARCHAR, nullable
- country — VARCHAR
- approval_status — ENUM or constrained string: pending, approved, rejected
- reviewed_by — nullable FK to users.id
- reviewed_at — nullable timestamp
- created_at, updated_at

### company_memberships
- id — BIGINT, primary key
- company_id — FK to companies.id
- user_id — FK to users.id
- membership_role — VARCHAR or constrained value (for example recruiter or company_admin)
- is_active — BOOLEAN
- created_at, updated_at
- Unique constraint: (company_id, user_id)

### candidate_profiles
- id — BIGINT, primary key
- user_id — FK to users.id, unique
- phone — nullable VARCHAR
- headline — nullable VARCHAR
- summary — nullable TEXT
- skills — nullable TEXT or a normalized skills relation if advanced skill filtering is required
- experience_summary — nullable TEXT
- cv_storage_path — nullable VARCHAR (private storage key, not a public URL)
- cv_original_filename — nullable VARCHAR
- cv_mime_type — nullable VARCHAR
- cv_size_bytes — nullable BIGINT
- created_at, updated_at

### job_postings
- id — BIGINT, primary key
- company_id — FK to companies.id
- created_by — FK to users.id
- title — VARCHAR
- description — TEXT
- requirements — nullable TEXT
- country — VARCHAR
- city — nullable VARCHAR
- is_remote — BOOLEAN
- employment_type — nullable VARCHAR
- salary_min — nullable DECIMAL
- salary_max — nullable DECIMAL
- salary_currency — nullable CHAR(3)
- status — draft, published, or closed
- published_at — nullable timestamp
- application_deadline — nullable timestamp
- created_at, updated_at

### job_skills
- id — BIGINT, primary key
- job_posting_id — FK to job_postings.id
- name — VARCHAR (stored trimmed and lowercase)
- created_at, updated_at
- Unique constraint: (job_posting_id, name)
- Index: name, for skill search

### job_questions
- id — BIGINT, primary key
- job_posting_id — FK to job_postings.id
- question_text — TEXT
- question_type — approved type such as text or long_text
- is_required — BOOLEAN
- display_order — INTEGER
- created_at, updated_at

### applications
- id — BIGINT, primary key
- job_posting_id — FK to job_postings.id
- candidate_id — FK to users.id
- status — new, review, interview, offer, or refused
- applied_at — timestamp
- created_at, updated_at
- Unique constraint: (job_posting_id, candidate_id)

### application_answers
- id — BIGINT, primary key
- application_id — FK to applications.id
- job_question_id — FK to job_questions.id
- answer_text — TEXT
- created_at, updated_at
- Unique constraint: (application_id, job_question_id)

### application_status_history
- id — BIGINT, primary key
- application_id — FK to applications.id
- changed_by — FK to users.id
- old_status — nullable status (null for initial status)
- new_status — status
- note — nullable TEXT
- changed_at — timestamp

### interviewer_assignments
- id — BIGINT, primary key
- application_id — FK to applications.id
- interviewer_id — FK to users.id
- assigned_by — FK to users.id
- assigned_at — timestamp
- assignment_status — pending, completed, or cancelled
- created_at, updated_at
- Unique constraint: (application_id, interviewer_id), unless repeat assignments are explicitly required

### evaluation_criteria
- id — BIGINT, primary key
- name — VARCHAR
- description — nullable TEXT
- maximum_score — DECIMAL
- is_active — BOOLEAN
- created_at, updated_at

### interview_evaluations
- id — BIGINT, primary key
- interviewer_assignment_id — FK to interviewer_assignments.id, unique
- overall_comment — nullable TEXT
- submitted_at — nullable timestamp
- created_at, updated_at

### evaluation_scores
- id — BIGINT, primary key
- interview_evaluation_id — FK to interview_evaluations.id
- evaluation_criterion_id — FK to evaluation_criteria.id
- score — DECIMAL
- reason — TEXT
- created_at, updated_at
- Unique constraint: (interview_evaluation_id, evaluation_criterion_id)

### notifications
- id — BIGINT, primary key
- user_id — FK to users.id
- application_id — nullable FK to applications.id
- event_type — VARCHAR
- channel — VARCHAR (email)
- delivery_status — queued, sent, or failed
- sent_at — nullable timestamp
- failure_reason — nullable TEXT
- created_at, updated_at

### audit_logs
- id — BIGINT, primary key
- actor_id — nullable FK to users.id
- action — VARCHAR (for example company.approved or user.suspended)
- subject_type — VARCHAR
- subject_id — BIGINT
- changes — nullable JSON (no passwords, secrets, or CV contents)
- created_at
- Entries are append-only: the application does not update or delete them

## 4. ER diagram

```mermaid
erDiagram
    USERS ||--o{ USER_ROLES : has
    ROLES ||--o{ USER_ROLES : assigned
    USERS ||--o{ COMPANY_MEMBERSHIPS : joins
    COMPANIES ||--o{ COMPANY_MEMBERSHIPS : has
    USERS ||--o| CANDIDATE_PROFILES : owns
    COMPANIES ||--o{ JOB_POSTINGS : publishes
    USERS ||--o{ JOB_POSTINGS : creates
    JOB_POSTINGS ||--o{ JOB_SKILLS : requires
    JOB_POSTINGS ||--o{ JOB_QUESTIONS : defines
    JOB_POSTINGS ||--o{ APPLICATIONS : receives
    USERS ||--o{ APPLICATIONS : submits
    APPLICATIONS ||--o{ APPLICATION_ANSWERS : contains
    JOB_QUESTIONS ||--o{ APPLICATION_ANSWERS : answered_by
    APPLICATIONS ||--o{ APPLICATION_STATUS_HISTORY : records
    USERS ||--o{ APPLICATION_STATUS_HISTORY : changes
    APPLICATIONS ||--o{ INTERVIEWER_ASSIGNMENTS : assigned_for
    USERS ||--o{ INTERVIEWER_ASSIGNMENTS : interviews
    INTERVIEWER_ASSIGNMENTS ||--o| INTERVIEW_EVALUATIONS : produces
    INTERVIEW_EVALUATIONS ||--o{ EVALUATION_SCORES : contains
    EVALUATION_CRITERIA ||--o{ EVALUATION_SCORES : scored_by
    USERS ||--o{ NOTIFICATIONS : receives
    APPLICATIONS ||--o{ NOTIFICATIONS : relates_to
    USERS |o--o{ AUDIT_LOGS : performs
```

## 5. Important relationships and constraints

1. One user can have multiple platform roles through user_roles.
2. One company can have multiple members; a user can belong to multiple companies through company_memberships.
3. A candidate user has at most one candidate profile.
4. A company can publish many jobs; each job belongs to exactly one company.
5. A job can define many questions.
6. A candidate can submit many applications, and a job can receive many applications.
7. A candidate can apply only once to a particular job: enforce UNIQUE(job_posting_id, candidate_id) in the database.
8. Each application answer must refer to a question belonging to the same job as the application. Enforce this in backend validation and consider a database-safe design during implementation.
9. Every status transition creates an application_status_history record in the same database transaction as the application update.
10. Company members may access only records belonging to companies where they have the required active membership and permission. Enforce this on the server for every request.
11. Interviewers may access only applications assigned to them. Do not expose another interviewer's evaluation before the approved visibility point.
12. Store CVs in private file storage. The database stores the storage key and metadata, not a publicly accessible file URL.
13. A job can require many skills; each skill name appears only once per job.
14. Important administrative actions create an audit_logs entry in the same database transaction as the change.

## 6. Application lifecycle

Allowed business flow:

`new → review → interview → offer`

A candidate may instead be moved to `refused` from an allowed stage. The backend must validate transitions; the database status field alone does not enforce workflow rules.

Whenever status changes, save:
- application_id
- changed_by
- old_status
- new_status
- changed_at
- optional note

## 7. Data integrity, security, and privacy

- Use foreign keys and appropriate indexes for all relationship columns.
- Use unique constraints for email, user-role pairs, company membership pairs, candidate profile user_id, application (job_posting_id, candidate_id), and evaluation uniqueness.
- Hash passwords using Laravel's supported password hashing.
- Validate salary ranges (salary_min must not exceed salary_max) and evaluation score limits in backend validation.
- Authorize access on the backend; hiding a button in React is not security.
- Never expose private CV storage paths as public URLs. Serve downloads through an authorized backend endpoint.
- Do not collect age, religion, family status, or candidate photos.
- Use fake candidate and company data during development and testing.
- Define how account deletion affects applications and audit history before implementing deletion. Do not silently delete audit records needed for accountability.

## 8. Decisions to confirm

1. Can one user be both recruiter and interviewer, or candidate and another role?
2. Can a recruiter belong to multiple companies? Can one company have multiple recruiters?
3. What exact evaluation criteria and score range should be used?
4. When can interviewers see other interviewers' submitted scores?
5. Should candidates be able to replace their CV, and must old CV versions be retained?
6. What should account deletion do to applications and status history?
7. Should notification delivery logs be retained, and for how long?
8. Job skills are proposed as job_skills rows. Should candidate profile skills stay as simple text for the first release, and how long should audit log entries be retained?

## 9. Day 3 completion checklist

- [x] Identify core entities and their purpose.
- [x] Define primary keys and foreign keys.
- [x] Define relationships and cardinalities.
- [x] Document uniqueness and integrity constraints.
- [x] Document privacy and authorization considerations.
- [ ] Review the proposed model with the team/supervisor.
- [ ] Resolve open questions before creating migrations.
