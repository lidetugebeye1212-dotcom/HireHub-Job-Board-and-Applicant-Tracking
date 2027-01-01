# HireHub — Job Board and Applicant Tracking

HireHub is a job board and applicant tracking system designed to help companies publish vacancies, receive candidate applications, and manage hiring stages with clear evaluation and status history.

> **Project status:** Internship project in active development. The current repository contains planning documents and the initial application foundations; not all product features are implemented yet.

## Technology stack

- **Backend:** Laravel 12, PHP 8.2+
- **Frontend:** React 19, Vite, Tailwind CSS 4
- **Database:** MySQL
- **Authentication:** Laravel Sanctum cookie-based SPA authentication
- **Local email testing:** Mailpit
- **Backend quality:** PHPUnit and Laravel Pint
- **Frontend quality:** Oxlint and Vite production build

## Repository structure

```text
HireHub-Job-Board-and-Applicant-Tracking/
├── backend/       # Laravel API
├── frontend/      # React + Vite application
├── docs/          # Requirements, workflows, ERD and architecture
└── .github/       # Pull request template and CI workflows
```

## Documentation

- [Requirements analysis](docs/requirements-analysis.md)
- [User roles and workflows](docs/user-roles-and-workflows.md)
- [Database ERD](docs/database-erd.md)
- [System architecture](docs/system-architecture.md)

## Local development

### Prerequisites

- PHP 8.2 or later and Composer
- Node.js 22.12+ and npm
- MySQL 8+
- Git

### Backend

Open a terminal in the repository root:

```powershell
cd backend
composer install
Copy-Item .env.example .env
php artisan key:generate
```

Create a MySQL database named `hirehub`, then configure the database credentials in `backend/.env`.

Run the migrations and start Laravel:

```powershell
php artisan migrate
php artisan serve
```

The API is available at `http://localhost:8000`.

### Frontend

Open a second terminal from the repository root:

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
npm run dev
```

The Vite development server runs at `http://localhost:5173`.

The frontend uses a Vite development proxy for `/api` and `/sanctum` requests. Keep the API base URL empty in local development when using this proxy.

### Email testing

Configure Laravel's local SMTP settings to use Mailpit. Do not use real candidate information or production credentials during development.

## Quality checks

From `backend/`:

```powershell
composer install
vendor/bin/pint --test
php artisan test
```

From `frontend/`:

```powershell
npm ci
npm run lint
npm run build
```

The GitHub Actions workflow runs backend and frontend checks on pull requests to `main`.

## Contribution workflow

1. Create a focused branch from `main`.
2. Make one coherent change.
3. Run the relevant checks locally.
4. Commit using a clear Conventional Commit message.
5. Push the branch and open a pull request to `main`.
6. Request a review and wait for approval before merging.

Do not push feature work directly to `main`.

## Security and data

Use synthetic data only. Never commit `.env` files, passwords, API keys, real candidate CVs, or other personal data. CV documents must remain in private storage and be served only through authorized backend endpoints.

## License

This repository is an internship project and is **proprietary**. No permission is granted to copy, redistribute, or use the source code outside the project without written authorization from the project owner and relevant project stakeholders.
