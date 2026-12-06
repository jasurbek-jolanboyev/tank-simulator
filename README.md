# Tank Simulyatori — loyihasi

Bu loyihada **Three.js** tabrikinasi yordamida `tank-sim` web-simulyatori yaratilgan. Asosiy maqsad — harbiy texnikalar (T-14 ARMATA, BTR-82A, QALQON, S-400), dronlar himoya gumbazi (FPV dome), 360° snaryad himoyasi, yurish/kuzatuv mexanikasi va to'plangan HUD/radar interfeysini o'rganish.

## 1. Loyiha g'oya

- **Maydon:** yog'och/kumush texnikalar bilan mustahkamlashtirilgan mashqi maydon (poligon), shu orqasida esa ariqlar, asfalt yol halqasi va quruq ko'l ko'rinishi bor.
- **Tank:** T-14 ARMATA — `t-64B/model.dae`lardan olingan tayyor 3D model, stvol, minora va 9 ta blok bilan yuklanganda ishlatiladi.
- **BTR:** BTR-82A — T-14 modeliga o'xshash, tırtıl o'rniga 8 ta havo baloni bilan ta'mirlanadi.
- **Vehicles:** QALQON (4x4 antidron mashinasi) va S-400 TEL (8x8, 4 ta konteyner) — `src/assetVehicles.js` da procedural yaratiladi, `assets/car.png`, `assets/Gemini_Generated_Image_yb0zyhyb0z.png` rasmlariga asoslanadi.
- **Dronlar:** Hujumchi dronlar tizimi — `src/drones.js` orqali boshqariladi, tankga qarshi 360° himoya gumbazi (`src/dome.js`) bilan bog'langan.
- **HUD / radar:** 5-ta kamera monitori (chap tomondan pastga) + radar monitori (onga yuqori).
- **Noutbuk menyusi:** CTRL + SHIFT bilan harbiy texnikani tanlash, dron hujumi tugmasi (`DRONLAR HUJUMI`), qayta yuklash progressi (reload), crosshair.

## 2. Fayl tarkibi (fayl sxemasi / fayl daraxti)

```
tank-sim/
├── index.html
├── package.json
├── vite.config.js
├── render.yaml
├── bun.lock
├── public/
│   ├── assets/
│   │   ├── t14.png
│   │   ├── btr.png
│   │   ├── tower.png
│   │   ├── person.png
│   │   ├── dron.png
│   │   ├── optik.png
│   │   ├── portlovchiqism.png
│   │   ├── car.png
│   │   ├── Gemini_Generated_Image_7mk6rj7mk6rj7mk6.png
│   │   ├── Gemini_Generated_Image_r1fszsr1fszsr1fs.png
│   │   ├── Gemini_Generated_Image_yb0zyhyb0z.png
│   │   ├── Gemini_Generated_Image_ylvjh6ylvj.png
│   │   ├── tankoldi.png
│   │   └── tankorqa.png
│   ├── maydon/
│   │   └── doc_thumbnail.png
│   └── models/
│       └── t-64b/
│           ├── model.dae
│           ├── material_1.jpg
│           ├── material_1_0.jpg
│           ├── material_2.jpg
│           ├── material_5.jpg
│           ├── __Color_F15_2.jpg
│           ├── __Color_F15_2_1.jpg
│           ├── szklo1.jpg
│           ├── Blinds_Cellular_White.jpg
│           └── Translucent_Glass_Gold.jpg
├── assets/
│   ├── t14.png
│   ├── btr.png
│   ├── tower.png
│   ├── person.png
│   ├── dron.png
│   ├── optik.png
│   ├── portlovchiqism.png
│   ├── car.png
│   ├── Gemini_Generated_Image_7mk6rj7mk6rj7mk6.png
│   ├── Gemini_Generated_Image_r1fszsr1fszsr1fs.png
│   ├── Gemini_Generated_Image_yb0zyhyb0z.png
│   ├── Gemini_Generated_Image_ylvjh6ylvj.png
│   ├── tankoldi.png
│   └── tankorqa.png
├── dist/
│   ├── index.html
│   ├── assets/
│   │   ├── index-BVt4scz8.js
│   │   ├── optik.png
│   │   ├── portlovchiqism.png
│   │   ├── t14.png
│   │   ├── btr.png
│   │   ├── tower.png
│   │   ├── person.png
│   │   ├── dron.png
│   │   ├── car.png
│   │   ├── Gemini_Generated_Image_*.png (4 ta)
│   │   ├── tankoldi.png
│   │   ├── tankorqa.png
│   │   └── model/
│   │       └── t-64b/
│   │           └── (same material jpg files)
│   └── maydon/
│       └── doc_thumbnail.png
├── src/
│   ├── main.js
│   ├── assetVehicles.js
│   ├── tank.js
│   ├── runningGear.js
│   ├── modelTank.js
│   ├── btr.js
│   ├── border.js
│   ├── dome.js
│   ├── drones.js
│   ├── garrison.js
│   ├── start.sh
│   └── ... (boshqa fayllar)
├── t-64B/
│   └── model/
│       └── (same model jpg files)
└── images/ (screenshotlar)
    ├── screenshot_before.png
    ├── screenshot_dronlar.png
    ├── screenshot_endi.png
    ├── screenshot_qayta.png
    ├── screenshot_to'g'ri.png
    ├── screenshot_oppq.png
    ├── screenshot_hosil.png
    ├── screenshot_lidar.png
    ├── screenshot_final.png
    ├── screenshot_final_v2.png
    ├── screenshot_final_v3.png
    ├── screenshot_after.png
    ├── ornat2.png
    ├── upgrade.png
    └── t14-final.png
```

## 3. Fayl izohlari (har bir faylning mohiyati)

### 3.1. Asosiy fayllar

- **`index.html`** — sa yuqori qavatda g'oya tuzilishini beradi. `canvas#scene` asosida render qilinadi, reload progressi, crosshair va `lock` overlay qatnashadi.
- **`package.json`** — loyihani boshqarish uchun `vite` va `three`. `dev`, `build`, `preview` skriptlari bilan ta'minlanadi.
- **`vite.config.js`** — `target: 'es2022'` qilingan, bunday holda zamonaviy sintaksis qurinib o'tadi.
- **`render.yaml`** — Renderga deployment uchun static web service, `buildCommand: bun install && bun run build`, `staticPublishPath: dist`.
- **`bun.lock`** — paketlarga bog'liqliklar `bun.lock` orqali saqlanadi, loyihani qayta o'rnatganda xavfsiz raqobatdorchilikni ta'minlaydi.

### 3.2. `src/` kodlarini tarkibi

- **`src/main.js`** — asosiy render loyiha. Senka (sky canvas), yorug'lik (hemi / ambient / directional), relyef `terrainHeight`, ray-to-ground, maydon asboblari, tankni joylashtirish, dronlar tizimi, bayroq animatsiya, radar monitor, cam saddasi, `optikModule` (pod, qoplama, tip, stalk), `cornerVariants` y etc.
- **`src/assetVehicles.js`** — `createQalqon()` va `createS400()` funksiyasi. 4x4 mashina (QALQON) va 8x8 TEL (S-400) procedural model. `assets/car.png` va `assets/Gemini_Generated_Image_yb0zyhyb0z.png` slug'lariga asosan mais mashqlari.
- **`src/tank.js`** — tank yaratish asoslari, `sideModule`, anti-drone bloklar joylanadi.
- **`src/runningGear.js`** — tank yurish qismi (g'ildiraklar, tırtlilar, sprocket, idler, rollerlar). `createRunningGear` orqali back/quloq g'ildiraklar ishga tushiriladi.
- **`src/modelTank.js`** — tayyor 3D model (`t-64B/model.dae`) yuklanadi, ColladaLoader bilan import, minora tovushi, stvol pivoti, tank vaznini hisobga olgan holda joylashtiriladi.
- **`src/btr.js`** — `createBTR()` yaratiladi, `createTank({ wheels: true })` asosida 8 ta havo baloni bilan ta'mirlanadi.
- **`src/border.js`** — chegaralar (snaryadlar va chakkalar uchun raycast, colliderlar, kuzatuv minorlari).
- **`src/dome.js`** — `createDroneDome(radius)` — 360° himoya gumbazi (hex to'r, shisha qobiq, yorug'lik, ring).
- **`src/drones.js`** — `createDroneSystem(scene, targets, domeRadius, particles, initialApsModules)` — dronlar spawni, salvo (naychalar), shrapnel, burts, radiatsiya monitori bilan bog'lana oladi. `optikModule` klonlandi, `optikBurn`, `burnRear` qo'shildi.
- **`src/garrison.js`** — garnizon: askarlar (instanced), texnikalar (T-72, BMP-2, BTR-82A, 2S1, BM-21, ZSU-23-4, MT-LB, Ural-4320 va undan tashqari yuqori kuchli neverthelessli launcher). `createGarrison(scene, options)` orqali ishga tushiriladi.

### 3.3. `assets/` va `public/assets/`

- **`optik.png`** — dronlar uchun portlovchi modda (pod, tip, stalk, arxa portlar). `src/main.js da optikModule` ushbu risonga moslashtirilgan.
- **`portlovchiqism.png`** — portlovchi moddaning boshqa ko'rinishi, QALQON / S-400 bilan bog'liq variantlarda ishlatilishi mumkin.
- **`car.png`** — QALQON risolasi, `assetVehicles.js` procedural modeliga asoslanadi.
- **`Gemini_Generated_Image_yb0zyhyb0z.png`** — S-400 TEL (4 la 40V6M variant).
- **`t14.png`** — T-14 ARMATA rasm variantsi. Texture selection uchun `unitImageMap` da ishlatiladi.
- **`btr.png`**, **`tower.png`**, **`person.png`**, **`dron.png`** — alohida birliklar uchun referens rasm.
- **`tankoldi.png`**, **`tankorqa.png`** — tank görüşlari (old / orqa). Texture / model asboblari.
- **`Gemini_*.png`** — Gemini yaratgan variantlar (qo'shimcha variantlar).

### 3.4. `dist/` bilan ish/

- **`dist/`** — `bun run build` natijasida hosil bo'ladigan folder. Serverga tayyor push qilinadigan fayllar (`index.html`, `assets/*.js`, `assets/*.png`, `models/...`).
- Bunday holda loyihani `dist` ga qo'shadi, `index.html ni reload/qayta ishga tushirish uchun`.
- `dist/assets/index-BVt4scz8.js` — bundlangan JS, `gzip: 160.06 kB`, `raw: 597.67 kB`.

### 3.5. Screenshotlar (`images/`)

- Loyiha takmaligi, dronlar, lidar, HUD va scalperlar bilan bog'liq ko'rinishlar. `screenshot_*.png`.

## 4. Ishga tushirish va qurish

```bash
bun install
bun run dev
```

- `bun run dev` — `vite --host 127.0.0.1` bilan ishlaydi, hudud 5173 portida tayyor bo'ladi.
- `bun run build` — `dist/` folder yaratadi (`vite build`), `dist/index.html` va `dist/assets/index-BVt4scz8.js` fayllari hosil bo'ladi.
- `bun run preview` — `vite preview --host 127.0.0.1` bilan `dist/` preview qiladi.

## 5. Texnik xususiyatlar

- **Render:** `THREE.WebGLRenderer`, shadow map (PCFSoftShadowMap), ACES filmic tone-mapping, colorSpace sRGB.
- **Particles:** zarra tizimi — tutun, qor, uchqun. `Particles` class bilan boshqariladi (`spawn`, `update`), ramda buffer bilan O(1) swap-remove.
- **Turbulence:** `droneDome` radiusi tank `domeRadius` ga bog'liq, `createDroneDome(radius)`.
- **Cho'g'irovichlar:** `borderSystem.raycast`, `garrison.colliders`, `droneSystem.setAttack`, `droneSystem.retarget`, `droneSystem.drones`.
- **Cho'zilish:** reload progressi (`reload`), pointer lock, crosshair, lock overlay, `drone-btn`, vehicle picker.
- **Lexicon:** loyihada O'zbek tilida kommenti ta'minlandi (masalan, `HARBIY TEXNIKA TANLASH`, `DRONLAR HUJUMI`, `O'Q QAYTA YUKLASH`).

## 6. Ke'ngaytirish va qo'shimchalar

- Loyiha bo'yicha yangi harbiy texnikalar (q 군대 / BMP-2 / ZSU / MT-LB etc.) `src/garrison.js` da qo'shilishi mumkin.
- `assets/...` rejalashtirilgan PNGlar zamonaviy render bilan yangilanishi mumkin.
- `optikModule` (`src/main.js da` aniq 0.42×0.76×0.12 panel, qoplama, tip, stalk, arxa portlar) render visual bilan moslashtirilishi mumkin.
- `BTR` va `QALQON` va `S-400` hozirda `main.js da` joylashgan (`-18, -6` va `18, -6`). O'zingiz帆船 joylashuvni `terrainHeight` bilan bog'lash orqali o'zgartirishingiz mumkin.
- Rasmli asos (`car.png`, `Gemini_..._yb0.png`) asboblar bilan procedural model `assetVehicles.js` da `createQalqon / createS400` bilan moslashtirilgan.

## 7. Xulosa

Bu loyihasi — `tank-sim` Three.js tabrikinasi bilan yaratilgan, `bun (vite)` bilan render qilinadi, `Render.yaml` orqali static web deployment qilinadi. O'zbek text, Uzbek UI, `optik.png` ga moslashgan `optikModule`, `src/assetVehicles.js` procedural vehicles, `src/drones.js` hujumchi dronlar, `src/dome.js` himoya gumbazi — barchasi loyiha qismini tashkil qiladi.

### Fayl sxemasi (qisqa qayta ko'rinish)

```
tank-sim/
├─ index.html, package.json, vite.config.js, render.yaml, bun.lock
├─ public/
│  ├─ assets/*.png (8 ta assets rasm)
│  ├─ maydon/doc_thumbnail.png
│  └─ models/t-64b/*.jpg + model.dae
├─ assets/*.png (assets folder ko'chasi, render qilish uchun)
├─ dist/ (build output)
├─ src/
│  ├─ main.js
│  ├─ assetVehicles.js
│  ├─ tank.js
│  ├─ runningGear.js
│  ├─ modelTank.js
│  ├─ btr.js
│  ├─ border.js
│  ├─ dome.js
│  ├─ drones.js
│  └─ garrison.js
└─ images/*.png (screenshots)
```

## 8. Qo'shimcha izohlar

- Loyiha haqida to'liq fayl sxemasi, fayl izohlari, ishga tushirish va texnik xususiyatlari shu hujjatda ko'rsatilgan.
- `bun run dev` bilan loyihani ishga tushiring, `bun run build` bilan `dist/` ni tayyorlang, `render.yaml` bilan static hostingga tayyorlang.
- `optik.png` ushbu loyihadagi asosiy `optikModule` ga moslashtirilgan. Bunday holda dronlar `optikModule` `clone()` orqali yaratiladi.
