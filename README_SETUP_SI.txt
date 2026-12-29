LKSEARCH PWA + PUSH NOTIFICATION BACKEND
========================================

WHAT THIS PACKAGE DOES
- Keeps the original LKSEARCH video search page and PWA files.
- Adds a notification opt-in UI for a public YouTube channel ID.
- Stores FCM device tokens in Firestore through a Netlify Function.
- Runs an hourly Netlify Scheduled Function that checks public YouTube channel RSS feeds and sends notifications for newly seen videos.

IMPORTANT LIMITATION
This first backend supports YouTube public channel RSS only. TikTok, Facebook, Instagram and other platforms do not provide a universal public feed/API. They require platform-specific official API access, permissions, and sometimes app review. Do not assume those are monitored yet.

DEPLOYMENT CHECKLIST
1. Deploy this folder/repository to Netlify (not just the ZIP upload if you need scheduled functions).
2. In Firebase Console > Project settings > Service accounts, generate a private key JSON for a service account. Keep it secret; never paste it into chat or commit it to Git.
3. In Netlify > Site configuration > Environment variables, add:
   FIREBASE_SERVICE_ACCOUNT = the entire service-account JSON on one line.
4. Install dependencies during deploy: Netlify should detect package.json. If needed set build command: npm install
5. In Firebase Console > Cloud Messaging, ensure Web Push certificates/VAPID public key matches firebase-config.js.
6. In Firebase Console > Authentication is not required by this starter. Configure Firestore rules so client access is denied; only Admin SDK server functions should access the collections.
7. Ensure the deployed domain is HTTPS and add it to Firebase authorized domains if needed.

FIRESTORE COLLECTIONS
- lksearchSubscriptions: created by the subscribe function (device token + YouTube channel ID).
- lksearchSeenVideos: created by the scheduled checker (deduplication).

HOW TO FOLLOW A CHANNEL
Open the deployed HTTPS site, enter a YouTube Channel ID (starts with UC...), then tap Enable notifications and allow permission.

SECURITY
- FIREBASE_SERVICE_ACCOUNT is a server-only secret. Never put it in frontend files.
- The Firebase web config and VAPID public key are intended for the web client, but secure your Firebase project with proper rules and domain restrictions.
- Test-mode Firestore rules are temporary and should not be left enabled. The server uses Firebase Admin SDK and bypasses client rules.

SCHEDULE
netlify.toml requests an hourly schedule: minute 0 of every hour. Netlify plan/function limits apply. Check deploy logs after publishing.


RESTORED BUILD: Original full website design restored; local search history (up to 30 entries) added. First scheduled run initializes each channel without sending old videos as new.
