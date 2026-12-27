const CACHE='daily-path-catholic-2027-v1';
const FILES=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./data/lessons.json','./data/weekly_reviews.json','./data/monthly_reviews.json','./data/kabbalah_glossary.json','./data/catholic_books.json','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match('./index.html'))))});
