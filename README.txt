LKSEARCH Splash Screen update

Adds a branded opening screen when LKSEARCH loads, showing the existing app
logo, LKSEARCH name, tagline and a short loading animation. The splash fades
away after the page loads (with a safety timeout). The PWA manifest theme and
background colors are also set to the LKSEARCH dark navy color.

This is an in-page opening splash. Android/Chrome may also show its own
system-generated PWA launch screen based on the manifest and app icon.

Retains Sinhala/English, Dark/Light mode, Voice Search, Favorites and Recent
Searches. Voice recognition depends on browser/device support and permission.

To publish: upload this ZIP as a new deploy to the existing LKSEARCH Netlify
site. Then reopen or refresh LKSEARCH. If the installed app shows the old
version, close it fully and reopen after the new deploy is live.
