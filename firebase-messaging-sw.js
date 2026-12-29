// Firebase Messaging background notification service worker.
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyBQBv7M6m4ZQozOcubFj-AyRM1bntxFrbo',
  authDomain: 'lksearch.firebaseapp.com',
  projectId: 'lksearch',
  storageBucket: 'lksearch.firebasestorage.app',
  messagingSenderId: '726845679284',
  appId: '1:726845679284:web:554c723ed13a8b2d0b19e1'
});
const messaging = firebase.messaging();
messaging.onBackgroundMessage(({notification={}, data={}}) => {
  self.registration.showNotification(notification.title || data.title || 'LKSEARCH', {
    body: notification.body || data.body || 'A new video is available.',
    icon: './icon.svg', data: {url: data.url || './'}
  });
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = event.notification.data?.url || './';
  event.waitUntil(clients.matchAll({type:'window', includeUncontrolled:true}).then(list => {
    for (const client of list) if ('focus' in client) { client.navigate(url); return client.focus(); }
    return clients.openWindow(url);
  }));
});
