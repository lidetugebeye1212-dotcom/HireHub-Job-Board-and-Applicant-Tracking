# HireHub Backend API

Laravel 12 REST API for the HireHub job board and applicant-tracking platform.

## Stack

- PHP 8.2+
- Laravel 12
- Laravel Sanctum 4 (cookie-based SPA authentication)
- MySQL
- PHPUnit and Laravel Pint

The React application is maintained separately in the repository's `frontend/` directory. The backend does not include a second Vite, Blade, or Tailwind frontend.

## Local setup

1. Install PHP 8.2+, Composer, and MySQL.
2. From this directory, install PHP dependencies:

   ```bash
   composer install
   ```

3. Create the environment file and application key:

   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

   On Windows Command Prompt, use `copy .env.example .env` instead of `cp`.

4. Configure the database connection and frontend origin in `.env`.
5. Run database migrations:

   ```bash
   php artisan migrate
   ```

6. Start the API:

   ```bash
   php artisan serve
   ```

The local API is normally available at `http://127.0.0.1:8000`. The health endpoint is `/up`, and versioned API routes use the `/api/v1` prefix.

## SPA authentication

The React SPA uses Sanctum's stateful, cookie-based authentication. Configure `FRONTEND_URL`, `SANCTUM_STATEFUL_DOMAINS`, and session settings for the local frontend origin. The frontend must request `/sanctum/csrf-cookie` before sending state-changing authentication requests and must send credentials with API requests.

Do not store session or access tokens in browser local storage.

## Quality checks

Run the backend test suite and formatter check:

```bash
php artisan test
vendor/bin/pint --test
```

## Project structure

- `app/Http/Controllers/Api/V1` — versioned API controllers
- `app/Http/Resources` — API response resources
- `app/Models` — Eloquent models
- `database/migrations` — schema migrations
- `routes/api.php` — API route definitions
- `tests/Feature` — feature tests
