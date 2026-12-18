# Hero Health Care

Health care related website. User can see services and doctors, take appointment.
Doctors list and service details are only for registered user.
Admin can manage appointment and service from admin dashboard.
This is only frontend website. There is no server repo for this project.
Service and doctor data come from `public/hhcare.json` file.

## Live Link

- Website: https://hero-health-care-hhc.netlify.app

## Demo Account

Demo account info is also shown below the login and register form in the website.
Type it manually in the form. There is no one-click login.

- Demo Admin: `admin@herohealthcare.com` / `123456`
- Demo User: `user@herohealthcare.com` / `123456`

Admin login will go to admin dashboard. User login can see doctors,
service details and take appointment.

## Features

### User

- See all health care services
- See single service details (login needed)
- See doctors list (login needed)
- Login / Register with Email and Google (Firebase Authentication)
- Take appointment with appointment form: name, email, phone, country dropdown
  (Bangladesh is selected by default), appointment date, select service and message
- Appointment form has validation. After appointment submit, a success popup will show
- About, contact and FAQ page

### Admin

- Admin dashboard with total appointment, pending, approved and service count
- See all appointment in dashboard
- Approve, cancel and delete appointment
- Add new service, update and delete service. New service will show in Services page

Appointment and service change from dashboard are saved in browser local storage,
because this project has no server.

## Technology

- React 19
- React Router 7
- Vite
- Bootstrap 5
- Firebase Authentication

## Run in Local

```
npm install
npm run dev
```

Before run, copy `.env.example` to `.env` and put your own Firebase values.

## Env

- `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`,
  `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`,
  `VITE_FIREBASE_APP_ID` - from Firebase project settings

## Deploy in Netlify

1. Add this repo in Netlify. Build command and publish folder are in `netlify.toml`.
2. Add the env variables above in Netlify site settings.
3. Deploy.
4. Add the live site domain in Firebase Authentication authorized domains,
   otherwise Google login will not work.
