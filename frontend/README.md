# HireHub Frontend

React 19 and Vite frontend for the HireHub job board and applicant tracking system.

## Requirements

- Node.js 20 or later (Node 22.12+ recommended for the current Vite toolchain)
- npm

## Setup

From this directory:

```powershell
npm ci
Copy-Item .env.example .env
npm run dev
```

The Vite development server runs at `http://localhost:5173`.

## Environment

`VITE_API_URL` is the optional public API base URL. In local development, the Vite proxy forwards `/api` and `/sanctum` to Laravel, so this value can remain empty.

Every `VITE_*` value is included in the browser bundle. Never put passwords, tokens, private keys, or other secrets in frontend environment variables.

## Quality checks

```powershell
npm run lint
npm run build
```

## Authentication architecture

The planned first-party authentication uses Laravel Sanctum cookie-based SPA authentication. Do not store bearer tokens, passwords, or user objects in browser localStorage or sessionStorage. The API client and authentication flows are being added in a separate change.
