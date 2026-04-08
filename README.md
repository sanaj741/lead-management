# Lead Management

Simple Laravel 12 + Inertia.js + React lead management module for the machine test.

## Features

- Authentication with login and registration
- Lead CRUD with validation
- Search by name and email
- Status filter
- Created-date sorting
- Pagination
- Delete confirmation
- Basic delete policy ownership check
- Session-backed filters so they are not passed in the URL

## Setup

1. Install dependencies:
   - `composer install`
   - `npm install`
2. Configure `.env` and database settings.
3. Run migrations and seeders:
   - `php artisan migrate --seed`
4. Start the app:
   - `php artisan serve`
   - `npm run dev`

## Local Versions

- PHP: 8.2.26
- Node.js: v24.14.1

## Test Account

- Email: `test@example.com`
- Password: `password`

## Notes

- The lead list uses Inertia page navigation and React components, not API routes.
- Filters are stored in session to match the brief requirement to avoid URL filter parameters.
- Validation is enforced on the server with form requests.
- Lead status values are defined in an enum.

## Time Taken

- 7 to 8 hours