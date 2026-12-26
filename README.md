# GETMODSHAFIQ VIDEO

A static video-library website with Firebase Authentication + Firestore. Video files remain in Google Drive; this project stores the video metadata and embeds Drive's preview player.

## Important limitations
- Google Drive is not a dedicated public video streaming/CDN service. Playback, quotas, bandwidth and access may be restricted by Google. This project does not promise unlimited streaming or high-traffic reliability.
- Drive file permissions must allow viewers to open the file (usually “Anyone with the link – Viewer”).
- Public comments are not anonymous-proof or spam-proof. Add App Check, moderation and rate limiting before promoting the site widely.
- The displayed view and like counts are basic client-side counters, not verified analytics; they can be manipulated. Use a trusted backend/Cloud Function for reliable counts.
- Do not upload copyrighted videos unless you have permission.

## 1. Create Firebase project
1. Open https://console.firebase.google.com/ and create a project.
2. Add a Web App and copy its Firebase config.
3. Authentication > Sign-in method: enable Email/Password.
4. Authentication > Users: create your admin user. Open the user and copy its UID.
5. Firestore Database: create a database.
6. Edit `assets/js/firebase-config.js`: replace every `PASTE_...` value and set `ADMIN_UID` to your admin UID.
7. In `firestore.rules`, replace `REPLACE_WITH_ADMIN_UID` with the same UID, then publish the rules in Firebase Console > Firestore Database > Rules.

Do not use an Admin SDK service-account key in browser code. Never publish private service credentials.

## 2. Deploy to GitHub Pages
1. Upload all extracted project files/folders to the root of repository `getmodshafiq-video` on branch `main`.
2. GitHub repository > Settings > Pages.
3. Under Build and deployment, choose Deploy from a branch, branch `main`, folder `/ (root)`, then Save.
4. Wait for GitHub Pages to publish the site. Use the Pages URL shown in repository Settings.

## 3. Add videos
1. Upload your own video to Google Drive.
2. Set link access to “Anyone with the link – Viewer”.
3. Copy the Drive share link.
4. Sign in at `YOUR_GITHUB_PAGES_URL/admin/`.
5. Add title, description, Drive link and optional thumbnail URL, then choose whether to publish.

## 4. Firestore indexes
The app orders videos by `createdAt` and filters on `status`. If Firebase shows a missing-index link in the browser console, open that link and create the suggested index.

## 5. Test checklist
- Homepage loads and displays “No videos published yet” on an empty database.
- Admin account can sign in; a non-admin account must not see the dashboard.
- Admin can add a draft, publish it, edit it and delete it.
- Public visitors can open published videos, like once per browser, and post comments.
- Draft videos are not visible to visitors.
- Test Drive playback from a separate browser/device before sharing the site.

## Files
- `index.html`: public homepage
- `watch.html`: video player, likes and comments
- `admin/index.html`: admin dashboard
- `assets/`: styles and Firebase app modules
- `firestore.rules`: database access rules
