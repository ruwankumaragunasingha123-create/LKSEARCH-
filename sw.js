// LKSEARCH unified PWA + Firebase Messaging service worker
const CACHE='lksearch-auto-v6';
const CORE=['/','/index.html','/manifest.webmanifest','/icon-192.png','/icon-512.png','/favicon.png'];
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:'AIzaSyBQBv7M6m4ZQozOcubFj-AyRM1bntxFrbo',authDomain:'lksearch.firebaseapp.com',projectId:'lksearch',storageBucket:'lksearch.firebasestorage.app',messagingSenderId:'726845679284',appId:'1:726845679284:web:554c723ed13a8b2d0b19e1'});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(({notification={},data={}})=>{
 self.registration.showNotification(notification.title||data.title||'LKSEARCH',{body:notification.body||data.body||'A new video is available.',icon:'/icon-192.png',badge:'/icon-192.png',data:{url:data.url||'/'}});
});
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);try{await cache.addAll(CORE)}catch(e){} await self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('lksearch-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);if(url.origin!==self.location.origin||url.pathname.startsWith('/.netlify/'))return;
 if(req.mode==='navigate'){
  event.respondWith((async()=>{try{const fresh=await fetch(new Request(req,{cache:'no-store'}));if(fresh.ok){const c=await caches.open(CACHE);c.put('/index.html',fresh.clone());}return fresh}catch(e){return (await caches.match('/index.html'))||Response.error()}})());
 }else{
  event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const fresh=await fetch(req);if(fresh.ok)cache.put(req,fresh.clone());return fresh}catch(e){return (await cache.match(req))||Response.error()}})());
 }
});
self.addEventListener('notificationclick',event=>{event.notification.close();const target=event.notification.data&&event.notification.data.url?event.notification.data.url:'/';event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const client of list){if('focus'in client){client.navigate(target);return client.focus()}}return self.clients.openWindow(target)}))});
