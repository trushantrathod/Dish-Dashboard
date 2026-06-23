# Dish Dashboard

A complete full-stack Dish Dashboard built with React, Vite, TypeScript, Tailwind CSS, Node.js, Express, TypeScript, Firebase Admin SDK, and Firebase Firestore.

The app lets you view dishes and toggle whether each dish is published. The backend writes to Firestore, and the frontend also listens to Firestore in real time with `onSnapshot()`, so changes made directly in the Firebase Console appear without refreshing the page.

## Project Structure

```txt
dish-dashboard/
├── frontend/
│   ├── src/
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── src/
│   ├── .env.example
│   └── package.json
└── README.md
```

## Prerequisites

Install these first:

1. Node.js 20 or newer from [nodejs.org](https://nodejs.org/).
2. A Firebase account at [console.firebase.google.com](https://console.firebase.google.com/).
3. A code editor such as Visual Studio Code.

Check Node.js after installation:

```bash
node -v
npm -v
```

## 1. Create a Firebase Project

1. Open [Firebase Console](https://console.firebase.google.com/).
2. Click **Add project**.
3. Enter a project name, for example `dish-dashboard`.
4. Click **Continue**.
5. Google Analytics is optional for this project. You can turn it off.
6. Click **Create project**.

Firebase will open the project dashboard when it finishes.

## 2. Enable Firestore

1. In the Firebase project dashboard, open **Build** in the left sidebar.
2. Click **Firestore Database**.
3. Click **Create database**.
4. Choose **Start in test mode** while you are learning locally.
5. Choose the nearest Firestore location.
6. Click **Enable**.

For local development, test mode makes the frontend realtime listener easy to try. Before production, replace test mode with proper Firestore security rules.

The app uses this collection:

```txt
dishes
```

Each document uses the dish ID as the document ID and stores:

```json
{
  "dishId": "margherita-pizza",
  "dishName": "Margherita Pizza",
  "imageUrl": "https://...",
  "isPublished": true
}
```

## 3. Create the Firebase Web App

The frontend needs Firebase Web SDK config for realtime updates.

1. In Firebase Console, click the gear icon next to **Project Overview**.
2. Click **Project settings**.
3. Scroll to **Your apps**.
4. Click the web icon: `</>`.
5. App nickname: `dish-dashboard-frontend`.
6. Do not enable Firebase Hosting for this tutorial.
7. Click **Register app**.

Firebase will show a config object similar to this:

```js
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

## 4. Add Frontend Environment Variables

Go to the frontend folder:

```bash
cd frontend
```

Copy the example file:

```bash
copy .env.example .env
```

On macOS or Linux, use:

```bash
cp .env.example .env
```

Open `frontend/.env` and paste your Firebase Web App values:

```env
VITE_API_URL=http://localhost:5000

VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Do not put quotes around these values.

## 5. Create a Firebase Service Account

The backend needs Firebase Admin SDK credentials. These credentials must stay private and must only be used on the server.

1. In Firebase Console, click the gear icon next to **Project Overview**.
2. Click **Project settings**.
3. Open the **Service accounts** tab.
4. Make sure **Firebase Admin SDK** is selected.
5. Click **Generate new private key**.
6. Confirm by clicking **Generate key**.
7. A JSON file will download to your computer.

Keep this JSON file private. Do not commit it to GitHub.

## 6. Find Backend Environment Values

Open the downloaded service account JSON file. You need these three values:

```json
{
  "project_id": "your_project_id",
  "client_email": "firebase-adminsdk-xxxxx@your_project.iam.gserviceaccount.com",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
}
```

Use them like this:

1. `project_id` goes into `FIREBASE_PROJECT_ID`.
2. `client_email` goes into `FIREBASE_CLIENT_EMAIL`.
3. `private_key` goes into `FIREBASE_PRIVATE_KEY`.

## 7. Add Backend Environment Variables

Go to the backend folder:

```bash
cd backend
```

Copy the example file:

```bash
copy .env.example .env
```

On macOS or Linux, use:

```bash
cp .env.example .env
```

Open `backend/.env`:

```env
PORT=5000

FRONTEND_URL=http://localhost:5173

FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your_project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_LINES\n-----END PRIVATE KEY-----\n
```

Important: keep the `\n` newline markers inside `FIREBASE_PRIVATE_KEY`. The backend automatically converts them into real newlines.

## 8. Install Dependencies

Open one terminal for the backend:

```bash
cd backend
npm install
```

Open a second terminal for the frontend:

```bash
cd frontend
npm install
```

## 9. Seed Firestore with Sample Dishes

The seed script inserts 15 sample dishes with public food images.

Run it from the backend folder:

```bash
cd backend
npm run seed
```

Expected result:

```txt
Seeded 15 dishes into Firestore.
```

Now open Firebase Console, go to **Firestore Database**, and you should see a `dishes` collection.

## 10. Start the Backend

From the backend folder:

```bash
cd backend
npm run dev
```

The API runs at:

```txt
http://localhost:5000
```

Health check:

```txt
http://localhost:5000/health
```

## 11. Start the Frontend

From the frontend folder:

```bash
cd frontend
npm run dev
```

Open the Vite URL:

```txt
http://localhost:5173
```

You should see the Dish Dashboard with dish cards, status badges, and publish/unpublish buttons.

## 12. Test the APIs

Use a browser, Postman, Insomnia, or curl.

Get all dishes:

```bash
curl http://localhost:5000/api/dishes
```

Toggle a dish:

```bash
curl -X PATCH http://localhost:5000/api/dishes/margherita-pizza/toggle
```

Example success response:

```json
{
  "success": true,
  "data": {
    "dishId": "margherita-pizza",
    "dishName": "Margherita Pizza",
    "imageUrl": "https://...",
    "isPublished": false
  },
  "message": "Margherita Pizza is now unpublished."
}
```

## 13. How Real-Time Updates Work

The backend handles secure writes using Firebase Admin SDK:

```txt
PATCH /api/dishes/:dishId/toggle
```

The frontend listens directly to Firestore:

```ts
onSnapshot(query(collection(db, "dishes"), orderBy("dishName", "asc")), ...)
```

When a dish changes:

1. A user clicks the toggle button.
2. The frontend calls the Express backend with Axios.
3. The backend updates the Firestore document.
4. Firestore sends the changed document to every connected frontend through `onSnapshot()`.
5. React Query receives the new dish list and the UI updates automatically.

To test direct realtime updates:

1. Keep the frontend open at `http://localhost:5173`.
2. Open Firebase Console.
3. Go to **Firestore Database**.
4. Open the `dishes` collection.
5. Edit any document.
6. Change `isPublished` from `true` to `false`, or from `false` to `true`.
7. Click **Update**.
8. Return to the dashboard. The badge should change without refreshing.

## 14. Firestore Rules for Local Testing

For local learning, test mode may create rules like this:

```txt
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2026, 7, 23);
    }
  }
}
```

Because this app writes through the backend, a safer learning rule is read-only from the browser:

```txt
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /dishes/{dishId} {
      allow read: if true;
      allow write: if false;
    }
  }
}
```

The backend still writes successfully because Firebase Admin SDK bypasses Firestore security rules.

## 15. Production Notes

Before deploying publicly:

1. Never expose `backend/.env`.
2. Never commit Firebase service account JSON files.
3. Restrict CORS in `FRONTEND_URL` to your deployed frontend URL.
4. Replace public read rules with authenticated rules if the data should not be public.
5. Host the backend on a server platform that supports Node.js environment variables.
6. Host the frontend on Vercel, Netlify, Firebase Hosting, or another static hosting platform.

## Common Problems

### `Missing required environment variable`

Your `.env` file is missing a value. Compare it with `.env.example`.

### `Firebase private key error`

Make sure `FIREBASE_PRIVATE_KEY` includes:

```txt
-----BEGIN PRIVATE KEY-----
-----END PRIVATE KEY-----
```

In `.env`, newlines should be written as `\n`.

### Frontend loads but realtime updates fail

Check these:

1. Firestore is enabled.
2. `VITE_FIREBASE_PROJECT_ID` matches the backend project.
3. Firestore rules allow browser reads from the `dishes` collection.
4. The seeded documents exist in the `dishes` collection.

### Toggle button fails

Check these:

1. Backend is running on `http://localhost:5000`.
2. `VITE_API_URL=http://localhost:5000`.
3. Backend `.env` has valid service account credentials.
4. The dish document exists in Firestore.
