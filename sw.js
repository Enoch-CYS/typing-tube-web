// 서비스 워커 — 앱 파일을 보관해 두어 설치(PWA)와 빠른 열기를 돕습니다.
// 인터넷이 될 때는 항상 새 파일을 먼저 받아(network-first) 고친 내용이 바로 보이게 합니다.
// 유튜브 영상은 보관하지 않습니다(영상 재생에는 인터넷이 필요).
const CACHE = "typing-tube-v67";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/style.css",
  "./data/config.js",
  "./data/categories.js",
  "./data/catalog/pop.js",
  "./data/catalog/ccm.js",
  "./data/catalog/talk.js",
  "./data/catalog/movie.js",
  "./data/catalog/ted.js",
  "./data/lessons/books.js",
  "./data/lessons/bm-ch4.js",
  "./data/lessons/bm-ch5.js",
  "./data/lessons/bm-ch6.js",
  "./data/lessons/bm-ch7.js",
  "./data/lessons/bm-ch8.js",
  "./data/lessons/bm-notes.js",
  "./data/bible/mt05.js",
  "./data/bible/mt06.js",
  "./data/bible/mt07.js",
  "./data/bible/mt08.js",
  "./data/bible/mt09.js",
  "./data/bible/mt10.js",
  "./data/bible/mt11.js",
  "./data/bible/mt12.js",
  "./data/bible/mt13.js",
  "./data/bible/mt14.js",
  "./data/bible/mt15.js",
  "./data/bible/mt16.js",
  "./data/bible/mt17.js",
  "./data/bible/mt18.js",
  "./data/bible/mt19.js",
  "./data/bible/mt20.js",
  "./data/bible/mt21.js",
  "./data/bible/mt22.js",
  "./data/bible/mt23.js",
  "./data/bible/mt24.js",
  "./data/bible/mt25.js",
  "./data/bible/mt26.js",
  "./data/bible/mt27.js",
  "./data/bible/mt28.js",
  "./data/bible/mt01.js",
  "./data/bible/mt02.js",
  "./data/bible/mt03.js",
  "./data/bible/mt04.js",
  "./data/bible/mk01.js",
  "./data/bible/mk02.js",
  "./data/bible/mk03.js",
  "./data/bible/mk04.js",
  "./data/bible/mk05.js",
  "./data/bible/mk06.js",
  "./data/bible/mk07.js",
  "./data/bible/mk08.js",
  "./data/bible/mk09.js",
  "./data/bible/mk10.js",
  "./data/bible/mk11.js",
  "./data/bible/mk12.js",
  "./data/bible/mk13.js",
  "./data/bible/mk14.js",
  "./data/bible/mk15.js",
  "./data/bible/mk16.js",
  "./data/bible/lk01.js",
  "./data/bible/lk02.js",
  "./data/bible/lk03.js",
  "./data/bible/lk04.js",
  "./data/bible/lk05.js",
  "./data/bible/lk06.js",
  "./data/bible/lk07.js",
  "./data/bible/lk08.js",
  "./data/bible/lk09.js",
  "./data/bible/lk10.js",
  "./data/bible/lk11.js",
  "./data/bible/lk12.js",
  "./data/bible/lk13.js",
  "./data/bible/lk14.js",
  "./data/bible/lk15.js",
  "./data/bible/lk16.js",
  "./data/bible/lk17.js",
  "./data/bible/lk18.js",
  "./data/bible/lk19.js",
  "./data/bible/lk20.js",
  "./data/bible/lk21.js",
  "./data/bible/lk22.js",
  "./data/bible/lk23.js",
  "./data/bible/lk24.js",
  "./data/bible/jn01.js",
  "./data/bible/jn02.js",
  "./data/bible/jn03.js",
  "./data/bible/jn04.js",
  "./data/bible/jn05.js",
  "./data/bible/jn06.js",
  "./data/bible/jn07.js",
  "./data/bible/jn08.js",
  "./data/bible/jn09.js",
  "./data/bible/jn10.js",
  "./data/bible/jn11.js",
  "./data/bible/jn12.js",
  "./data/bible/jn13.js",
  "./data/bible/jn14.js",
  "./data/bible/jn15.js",
  "./data/bible/jn16.js",
  "./data/bible/jn17.js",
  "./data/bible/jn18.js",
  "./data/bible/jn19.js",
  "./data/bible/jn20.js",
  "./data/bible/jn21.js",
  "./data/dict.js",
  "./js/ui.js",
  "./js/storage.js",
  "./js/cloud.js",
  "./js/typing.js",
  "./js/player.js",
  "./js/praise.js",
  "./js/practice.js",
  "./js/drill.js",
  "./js/scribe.js",
  "./js/bible.js",
  "./js/booknote.js",
  "./js/copybook.js",
  "./js/maker.js",
  "./js/app.js",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  // no-cache: 브라우저 임시 보관본 대신 서버에 새 파일이 있는지 꼭 확인합니다(고친 내용이 바로 보이게).
  const fresh = fetch(req.mode === "navigate" ? req.url : req, { cache: "no-cache" });
  e.respondWith(
    fresh
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
  );
});
