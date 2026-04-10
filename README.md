# Rural Tourism Hidden Gem Portal

Full-stack rural tourism website with:

- user login and registration
- professional traveler dashboard
- festival notifications
- nearest hidden-place discovery using browser location
- transport and village livelihood details
- community photo uploads
- admin dashboard for adding places, festivals, and alerts

## Tech

- Node.js built-in `http` server
- frontend in plain HTML, CSS, and JavaScript
- local JSON data storage inside `data/`

## Run Locally

1. Install Node.js
2. Open this project folder
3. Run:

```bash
npm start
```

4. Open:

```text
http://localhost:3000
```

## Default Admin Login

- Email: `admin@ruralportal.local`
- Password: `Admin@123`

## Main Files

- `server.js` : backend server and APIs
- `public/login.html` : login/register page
- `public/index.html` : main user portal
- `public/admin.html` : admin dashboard
- `public/script.js` : main frontend logic
- `public/admin.js` : admin dashboard logic

## Notes

- Uploaded images are stored as base64 data in local JSON for this local project setup.
- Data is persisted in the `data/` folder after the server starts.
- For production, the next upgrade would be MongoDB/PostgreSQL plus cloud image storage.
