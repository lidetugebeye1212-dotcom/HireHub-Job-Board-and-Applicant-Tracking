# HireHub Backend

Laravel 12 API backend for the HireHub job board and applicant tracking system.

## Requirements

- PHP 8.2+
- Composer 2
- MySQL 8+

Node.js and npm are used only for the separate React frontend; they are not required to install, test, or run this backend API.

## Setup

From the repository root:

```powershell
Set-Location backend
composer install
Copy-Item .env.example .env
php artisan key:generate
```

On macOS/Linux, use `cd backend` and `cp .env.example .env` instead of the PowerShell commands.

Create a MySQL database named `hirehub`. Update `.env` with the correct database credentials.

Run migrations:

```sh
php artisan migrate
```

Start the API server:

```sh
php artisan serve
```

The API is available at `http://localhost:8000`.

## Authentication

HireHub uses **Laravel Sanctum cookie-based SPA authentication** for its first-party React frontend. The browser does not store bearer tokens. State-changing requests require a valid CSRF token obtained through the Sanctum CSRF-cookie endpoint. The local React origin is `http://localhost:5173`.

## Tests and formatting

```sh
composer validate --strict
vendor/bin/pint --test
php artisan test
```

Format changed PHP files with:

```sh
vendor/bin/pint
```

## Environment and security

- Keep local credentials in `.env`; never commit that file.
- Use a dedicated least-privilege MySQL user outside local development.
- Set `APP_DEBUG=false` in staging and production.
- Configure the production frontend origin, HTTPS-only cookies, session domain, and private CV storage before deployment.
- Use fake data only.
