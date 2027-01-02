// Service worker hry (PWA): po první návštěvě má hra všechny soubory u sebe a jde hrát
// i bez internetu. Vyrábí ho vite.config.ts při sestavení – do CACHE doplní číslo
// sestavení a do FILES seznam souborů hry.
//  - soubory hry: nejdřív z mezipaměti (mají v názvu otisk obsahu, nemění se),
//  - stránka (index.html): nejdřív ze sítě, bez sítě z mezipaměti,
//  - version.json a vše mimo hru (Firebase, PeerJS…): jen ze sítě – kontrola nové verze
//    (app/updateCheck.ts) musí vidět opravdový stav serveru.
const CACHE = 'ba2-2027-01-02T13:06:04.059Z';
const FILES = ["./assets/Cache-fEtFvAzf.js","./assets/CanvasPool-BZ0sA3Gt.js","./assets/Filter-OkrPcSWo.js","./assets/GCManagedHash-B_jK_A5g.js","./assets/GraphicsContext-Bh-6kARE.js","./assets/RenderTargetSystem-DP5bAK2C.js","./assets/banner-cloth-CHXn42-a.webp","./assets/banner-frame-HKlbbGBN.webp","./assets/bone-bar-liquid-el9YcXf0.webp","./assets/bone-track-BIEqdnja.webp","./assets/browserAll-jDi-89JW.js","./assets/canvasUtils-BlnLdLY1.js","./assets/desert-B2m0pOuO.webp","./assets/eczar-devanagari-700-normal-DcHHwPh7.woff","./assets/eczar-devanagari-700-normal-i8LN1Zyg.woff2","./assets/eczar-devanagari-800-normal-0RPIPFzW.woff2","./assets/eczar-devanagari-800-normal-p_pDOI08.woff","./assets/eczar-greek-700-normal-DRsR3abG.woff2","./assets/eczar-greek-700-normal-yfI_OjYr.woff","./assets/eczar-greek-800-normal-2R1n9rBy.woff","./assets/eczar-greek-800-normal-bHQimybo.woff2","./assets/eczar-greek-ext-700-normal-Cs_ZbNxu.woff","./assets/eczar-greek-ext-700-normal-DdyjcHzn.woff2","./assets/eczar-greek-ext-800-normal-Dwrdj8SO.woff2","./assets/eczar-greek-ext-800-normal-scFetvI7.woff","./assets/eczar-latin-700-normal-BFY--h7D.woff2","./assets/eczar-latin-700-normal-CYZucReG.woff","./assets/eczar-latin-800-normal-DNw9Xe7c.woff","./assets/eczar-latin-800-normal-DyN1rZYA.woff2","./assets/eczar-latin-ext-700-normal-CqDgi1uU.woff2","./assets/eczar-latin-ext-700-normal-DP12nQhZ.woff","./assets/eczar-latin-ext-800-normal-C2SvJ4qP.woff2","./assets/eczar-latin-ext-800-normal-Dp0dNhA4.woff","./assets/eruption-ash-QVrnBjad.webp","./assets/eruption-burst-DQ9J-Maz.webp","./assets/eruption-end-ItOhgQcm.webp","./assets/eruption-peak-Cl_qIi7H.webp","./assets/eruption-start-CzdvmuEK.webp","./assets/fire-BTy4fcOV.webp","./assets/future/future-bases.webp","./assets/future/future-bases.webp.json","./assets/future/future-turrets.webp","./assets/future/future-turrets.webp.json","./assets/future/future-units-0.webp","./assets/future/future-units-0.webp.json","./assets/future/future-units-1.webp","./assets/future/future-units-1.webp.json","./assets/future/future-units-2.webp","./assets/future/future-units-2.webp.json","./assets/future/future-units-3.webp","./assets/future/future-units-3.webp.json","./assets/future/future-units-4.webp","./assets/future/future-units-4.webp.json","./assets/future/future-units-5.webp","./assets/future/future-units-5.webp.json","./assets/future/future-units-6.webp","./assets/future/future-units-6.webp.json","./assets/future/future-units-7.webp","./assets/future/future-units-7.webp.json","./assets/getTexelRangeRects-fgmo4L6v.js","./assets/getTextureBatchBindGroup-CckcnH94.js","./assets/hide-tag-CobBZqkc.webp","./assets/icon-airstrike-Dd6AQZAC.webp","./assets/icon-arrow-rain-D9tKkEYl.webp","./assets/icon-attack-C48rBpSZ.webp","./assets/icon-book-BJ70UMEF.webp","./assets/icon-cannon-CWNv7GpZ.webp","./assets/icon-close-CYygw7j4.webp","./assets/icon-coin-OD3DbCM-.webp","./assets/icon-gear-CO-59Evt.webp","./assets/icon-hammer-DTyiVp-v.webp","./assets/icon-health-pjuPMRyF.webp","./assets/icon-hourglass-Djn5Ky_u.webp","./assets/icon-install-_hi51vfg.webp","./assets/icon-meteor-DqrxHLwu.webp","./assets/icon-orbital-CFHBY0KF.webp","./assets/icon-people-0owjyZea.webp","./assets/icon-replays-KxnTpFfm.webp","./assets/icon-scroll-QF7X-bys.webp","./assets/icon-tower-CVKfq3D0.webp","./assets/icon-trophy-BRmOMnmj.webp","./assets/icon-upgrade-BypdIBGJ.webp","./assets/icon-walls-DFGK2hpR.webp","./assets/init-D2zFTc9r.js","./assets/lava-blob-CEWkB9Pg.webp","./assets/main-BT5Qt7No.css","./assets/main-DWuUcy0l.js","./assets/manifest.json","./assets/medieval/medieval-bases.webp","./assets/medieval/medieval-bases.webp.json","./assets/medieval/medieval-turrets.webp","./assets/medieval/medieval-turrets.webp.json","./assets/medieval/medieval-units-0.webp","./assets/medieval/medieval-units-0.webp.json","./assets/medieval/medieval-units-1.webp","./assets/medieval/medieval-units-1.webp.json","./assets/medieval/medieval-units-10.webp","./assets/medieval/medieval-units-10.webp.json","./assets/medieval/medieval-units-11.webp","./assets/medieval/medieval-units-11.webp.json","./assets/medieval/medieval-units-2.webp","./assets/medieval/medieval-units-2.webp.json","./assets/medieval/medieval-units-3.webp","./assets/medieval/medieval-units-3.webp.json","./assets/medieval/medieval-units-4.webp","./assets/medieval/medieval-units-4.webp.json","./assets/medieval/medieval-units-5.webp","./assets/medieval/medieval-units-5.webp.json","./assets/medieval/medieval-units-6.webp","./assets/medieval/medieval-units-6.webp.json","./assets/medieval/medieval-units-7.webp","./assets/medieval/medieval-units-7.webp.json","./assets/medieval/medieval-units-8.webp","./assets/medieval/medieval-units-8.webp.json","./assets/medieval/medieval-units-9.webp","./assets/medieval/medieval-units-9.webp.json","./assets/missions-BZcoQhHF.js","./assets/modern/modern-bases.webp","./assets/modern/modern-bases.webp.json","./assets/modern/modern-turrets.webp","./assets/modern/modern-turrets.webp.json","./assets/modern/modern-units-0.webp","./assets/modern/modern-units-0.webp.json","./assets/modern/modern-units-1.webp","./assets/modern/modern-units-1.webp.json","./assets/modern/modern-units-2.webp","./assets/modern/modern-units-2.webp.json","./assets/modern/modern-units-3.webp","./assets/modern/modern-units-3.webp.json","./assets/modern/modern-units-4.webp","./assets/modern/modern-units-4.webp.json","./assets/modern/modern-units-5.webp","./assets/modern/modern-units-5.webp.json","./assets/modern/modern-units-6.webp","./assets/modern/modern-units-6.webp.json","./assets/modern/modern-units-7.webp","./assets/modern/modern-units-7.webp.json","./assets/prehistoric-forest-CZ2HYcD4.webp","./assets/renaissance/renaissance-bases.webp","./assets/renaissance/renaissance-bases.webp.json","./assets/renaissance/renaissance-turrets.webp","./assets/renaissance/renaissance-turrets.webp.json","./assets/renaissance/renaissance-units-0.webp","./assets/renaissance/renaissance-units-0.webp.json","./assets/renaissance/renaissance-units-1.webp","./assets/renaissance/renaissance-units-1.webp.json","./assets/renaissance/renaissance-units-2.webp","./assets/renaissance/renaissance-units-2.webp.json","./assets/renaissance/renaissance-units-3.webp","./assets/renaissance/renaissance-units-3.webp.json","./assets/renaissance/renaissance-units-4.webp","./assets/renaissance/renaissance-units-4.webp.json","./assets/renaissance/renaissance-units-5.webp","./assets/renaissance/renaissance-units-5.webp.json","./assets/renaissance/renaissance-units-6.webp","./assets/renaissance/renaissance-units-6.webp.json","./assets/renaissance/renaissance-units-7.webp","./assets/renaissance/renaissance-units-7.webp.json","./assets/smoke-1-8KLvjJBv.webp","./assets/smoke-2-CwpuS8jo.webp","./assets/smoke-3-Bjyf-jMM.webp","./assets/smoke-4-IeBykyid.webp","./assets/smoke-column-DOoKOlQP.webp","./assets/smoke-shot-CT78wrnQ.webp","./assets/snowy-tundra-ianA6F4u.webp","./assets/stone-meadow-CKNwqQN5.webp","./assets/stone-plaque-BLolS6fS.webp","./assets/stone-round-DJJdRqOP.webp","./assets/stone-square-FyFiAr_7.webp","./assets/stone/stone-bases.webp","./assets/stone/stone-bases.webp.json","./assets/stone/stone-fx.webp","./assets/stone/stone-fx.webp.json","./assets/stone/stone-turrets.webp","./assets/stone/stone-turrets.webp.json","./assets/stone/stone-units-0.webp","./assets/stone/stone-units-0.webp.json","./assets/stone/stone-units-1.webp","./assets/stone/stone-units-1.webp.json","./assets/stone/stone-units-10.webp","./assets/stone/stone-units-10.webp.json","./assets/stone/stone-units-11.webp","./assets/stone/stone-units-11.webp.json","./assets/stone/stone-units-12.webp","./assets/stone/stone-units-12.webp.json","./assets/stone/stone-units-13.webp","./assets/stone/stone-units-13.webp.json","./assets/stone/stone-units-14.webp","./assets/stone/stone-units-14.webp.json","./assets/stone/stone-units-2.webp","./assets/stone/stone-units-2.webp.json","./assets/stone/stone-units-3.webp","./assets/stone/stone-units-3.webp.json","./assets/stone/stone-units-4.webp","./assets/stone/stone-units-4.webp.json","./assets/stone/stone-units-5.webp","./assets/stone/stone-units-5.webp.json","./assets/stone/stone-units-6.webp","./assets/stone/stone-units-6.webp.json","./assets/stone/stone-units-7.webp","./assets/stone/stone-units-7.webp.json","./assets/stone/stone-units-8.webp","./assets/stone/stone-units-8.webp.json","./assets/stone/stone-units-9.webp","./assets/stone/stone-units-9.webp.json","./assets/swamp-CiOw-9C7.webp","./assets/volcanic-waste-CGTcOEhM.webp","./assets/web-BW1OawVh.js","./assets/web-B_Qh8_rE.js","./assets/web-D42gCf29.js","./assets/web-eiiLfYbj.js","./assets/webworkerAll-DHGUcfQ2.js","./assets/wiki-Bk7E7Bkm.js","./assets/wiki-DAXGNA8M.css","./audio/music/future-climax.m4a","./audio/music/future.m4a","./audio/music/medieval-climax.m4a","./audio/music/medieval.m4a","./audio/music/menu.m4a","./audio/music/modern-climax.m4a","./audio/music/modern.m4a","./audio/music/modern2.m4a","./audio/music/renaissance-climax.m4a","./audio/music/renaissance.m4a","./audio/music/stone-climax.m4a","./audio/music/stone.m4a","./audio/sfx.m4a","./icons/apple-touch-icon.png","./icons/favicon-64.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./manifest.webmanifest","./wiki.html"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      // cache: 'reload' – obejít mezipaměť prohlížeče, ať se neuloží stará kopie souboru
      // bez otisku v názvu (atlasy postav).
      .then((cache) => cache.addAll(['./', ...FILES].map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('ba2-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if (url.pathname.endsWith('/version.json')) return;

  // Atlasy postav a jejich manifest (assets/…) nemají otisk v názvu – po nové verzi by
  // z mezipaměti přišel starý obrázek k novému kódu (chybějící nebo rozházené postavy).
  // Proto nejdřív ze sítě, bez sítě z mezipaměti.
  if (url.pathname.includes('/assets/') && !/-[A-Za-z0-9_-]{8}\.\w+$/.test(url.pathname)) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          if (response.ok && response.type === 'basic') {
            const copy = response.clone();
            void caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit ?? Response.error())),
    );
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          void caches.open(CACHE).then((cache) => cache.put('./', copy));
          return response;
        })
        // Bez sítě: uložená stránka (wiki.html…), jinak hra.
        .catch(() =>
          caches
            .match(request, { ignoreSearch: true, ignoreVary: true })
            .then((hit) => hit ?? caches.match('./', { ignoreVary: true }))
            .then((hit) => hit ?? Response.error()),
        ),
    );
    return;
  }

  event.respondWith(
    // ignoreVary: skripty (type=module, crossorigin) posílají hlavičku Origin a server
    // odpovídá s Vary: Origin – bez toho by uložená kopie nikdy neseděla a hra by
    // bez internetu nenaběhla. Soubory hry mají otisk v názvu, liší se jen adresou.
    caches.match(request, { ignoreSearch: true, ignoreVary: true }).then(
      (hit) =>
        hit ??
        fetch(request).then((response) => {
          if (response.ok && response.type === 'basic') {
            const copy = response.clone();
            void caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        }),
    ),
  );
});
