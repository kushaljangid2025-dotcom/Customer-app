// Notification service worker (कोई offline cache नहीं)
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{
  let m={};try{m=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(m.title||"Reminder",{body:m.body||"",tag:m.tag,icon:"icon-192.png",badge:"icon-192.png",vibrate:[300,150,300],requireInteraction:true}));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l.length?l[0].focus():self.clients.openWindow("./")));
});
