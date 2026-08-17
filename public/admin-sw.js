/* L'admin non memorizza pagine o dati privati: il service worker abilita solo l'installazione. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => undefined);
