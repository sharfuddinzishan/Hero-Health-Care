# Hero Health Care

Health care related website. User can see services and doctors, take appointment.
Doctors list and service details are only for registered user. Google sign-in system.

## Live Link

- Website: https://hero-health-care-hhc.netlify.app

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
