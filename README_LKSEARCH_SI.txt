LKSEARCH COMPLETE RESTORED BUILD

මෙම build එකට එක්කර ඇති දේ:
- LKSEARCH logo සහ loading splash screen
- Sinhala / English language switch
- Light / Dark mode
- Voice search (browser support සහ permission මත රඳා පවතී)
- Search history සහ Favorite searches
- All Platforms, YouTube, TikTok, Facebook, Instagram, Vimeo, Dailymotion search shortcuts
- PWA manifest, icons සහ offline cache service worker
- YouTube channel සඳහා push notification subscription UI සහ Netlify functions

වැදගත්: notification backend එක YouTube public channel RSS සඳහා පමණයි. TikTok, Facebook, Instagram සඳහා automatic monitoring මෙම build එකෙන් සක්‍රීය කර නැත. Push notifications සඳහා Netlify environment variable FIREBASE_SERVICE_ACCOUNT ලෙස Firebase service-account JSON එක රහසිගතව එක්කරන්න. එය frontend files වලට හෝ chat එකට දාන්න එපා. Firestore rules ආරක්ෂිතව සකසන්න.

Netlify deploy: ZIP එක extract කර folder contents deploy කරන්න; scheduled functions සඳහා Netlify Functions සහ dependencies install වීම අවශ්‍යයි. Netlify UI එකෙන් ZIP drag-and-drop deploy කළ හැකි වුවත්, functions/scheduled jobs ක්‍රියාත්මක වන බව deploy logs වලින් පරීක්ෂා කරන්න.
