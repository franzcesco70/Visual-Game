/* Visual Game: present so the browser offers to install the game. It caches nothing,
   so every opening always loads the latest version from the network. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
