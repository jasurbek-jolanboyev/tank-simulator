# Anti-Drone (APS) tizimi — ishlash mexanizmi, hisoblash taktikasi, qo'llanish va himoya sxemasi

Bu hujjat `src/drones.js` va `src/tank.js` dagi "Afganit" qarshi-dron tizimining
to'liq texnik tavsifidir. Maqsad: tizimni boshqa o'yinga ko'chirish, sozlash
va taktik qo'llash.

---

## 1. Tizimning maqsadi va umumiy ishlash prinsipi

APS (Active Protection System) — tank/BTR ustiga o'rnatilgan 6-naychali portlovchi
bloklar yordamida hujumchi dronni **nishonga yetib kelishidan oldin** urib
tushirish. Prinsip:

1. Dron nishon (tank) tomon uchadi.
2. Dron himoya gumbazi (dome) chegarasiga yaqinlashadi.
3. Tizim dronning kelish yo'nalishiga qarab eng mos bo'sh APS modulini tanlaydi.
4. Tanlangan naycha portlovchi blok (sochma parchalar) otadi — parchalar dronning
   keladigan nuqtasiga ballistik trajektoriya bo'yicha uchadi.
5. Parcha dron bilan to'qnashsa — dron yo'q qilinadi, qolgan parchalar sekinlashadi.
6. Naycha 7 s ga "ishlatilgan" bo'ladi, so'ng qayta zaryadlanadi.

Tizim **reaktiv** (dronni aniqlab, keyin otadi) va **oldindan hisoblash** (ballistik
trajektoriya) asosida ishlaydi.

---

## 2. Asosiy komponentlar

### 2.1 APS moduli (`sideModule`, `apsModule.js`)
- 6 naycha (2 qator × 3 ustun), o'lcham 0.82 × 0.84 × 0.28 m.
- Har naycha: `{ meshes: Mesh[], used: bool }`.
- `used === true` → material `MAT.cmUsed` (kulrang), 7 s dan keyin asl materialga qaytadi.
- Modulning `group` obyekti sahnada joylashadi; `group.getWorldPosition()` orqali
  naycha og'zi jahon koordinatasi olinadi.

### 2.2 Dron
- Korpus (0.24×0.1×0.24 m), qanot, batareya, optik/portlovchi blok, kamera.
- Tezlik: `DRONE_SPEED = 17 m/s` (doimiy, gorizontal).
- Balandlikdan tushish: `DRONE_SPEED * 0.9` m/s vertikal.
- Miltillovchi chiroqlar (2 ta).

### 2.3 Himoya gumbazi (dome)
- Radius: `domeRadius = max(tankWidth, tankLength) * 2.5`.
- Faol texnikaga biriktirilgan (`tank.group.add(droneDome)`).
- Dron gumbaz ichida emas, **chegarasidan** uriladi (inset bilan).

### 2.4 Sochma parchalar (shrapnel)
- Mayda metall shar, o'lcham 0.058–0.108 m (5.8–10.8 sm).
- Rang: emissive 0xff6a12 (qizg'ish), 4 xil rang (sariq→qizil).
- Bir otishda 240 dona; bir vaqtda maksimal 1200 dona.
- `InstancedMesh` orqali render qilinadi (arzon).

### 2.5 Zarrachalar (particles)
- `smoke`, `spark` — portlash vizuali (Freebuff particle system).
- `burst()`, `lingerBurst()` — portlash effekti.

---

## 3. Ishlash mexanizmi (qadam-baqadam)

Har kadrda `droneSystem.update(dt)` chaqiriladi. Jarayon:

### 3.1 Dron spawn (faqat hujum yoqilganda)
```
spawnTimer -= dt
if spawnTimer <= 0 and drones.length < MAX_DRONES (26):
    wave = min(6, 26 - drones.length)
    for i in 0..wave: spawnDrone(target)
    spawnTimer = 2.4
```
Dron spawn pozitsiyasi: nishondan 52–78 m masofada, tasodifiy burchak va balandlik
(6–33 m yuqorida). Oltin burchak (2.4 rad) bilan tarqatiladi.

### 3.2 Dron harakati
```
dx = target.x - drone.x;  dz = target.z - drone.z
distH = hypot(dx, dz)
drone.x += (dx/distH) * 17 * dt
drone.z += (dz/distH) * 17 * dt
targetY = target.y + 1.5
if drone.y > targetY: drone.y = max(targetY, drone.y - 17*0.9*dt)
```
Dron doimiy tezlikda nishon tomon uchadi, balandlikdan tushadi.

### 3.3 APS otish sharti (triggered === false)
1. **Uchrashuv nuqtasini hisoblash** (`planMeeting`):
   - Dron gumbaz chegarasidan `meetInset` (4.2–10.7 m) ichkarida to'xtaydi.
   - `rMeet = max(1.5, radius - inset)` — uchrashuv radiusi.
   - `tCross = (distH > rMeet) ? (distH - rMeet) / 17 : 0` — dron yetib kelish vaqti.
   - Y koordinata: `max(center.y + 1.5, drone.y - 17*0.9*tCross)`.

2. **Modulni tanlash** (`selectModule`):
   - Har modulda bo'sh naycha bor-yo'qligini tekshiradi.
   - Modulning markazdan tashqi yo'nalishi va dron yo'nalishi orasidagi dot mahsulotni hisoblaydi.
   - Eng katta dot → eng mos modul.
   - Agar bo'sh naycha yo'q → otish bo'lmaydi.

3. **Parcha vaqtini hisoblash**:
   - `tFrag = meet.distanceTo(aimPos) / 26` — parcha uchish vaqti.

4. **Otish sharti**:
   ```
   if tCross <= tFrag + 0.05: fireSalvo(...)
   ```
   Dron yetib kelishidan oldin otamiz — ikkisi bir joyda uchrashadi.

### 3.4 Otish (`fireSalvo`)
1. Naycha `used = true`, material kulrang.
2. `setTimeout(7000 ms)` → `used = false`, material aslga qaytadi.
3. Naycha og'zidan chaqnash (`burst`, 26 spark + 6 smoke).
4. 240 ta parcha yaratiladi:
   - Har parcha uchrashuv nuqtasi atrofidagi bulutdan (radius 5 m) tasodifiy nuqta oladi.
   - Ballistik yechim: parcha aynan shu vaqtda nishon nuqtasiga yetadi.
   - `vx = dx / t`, `vz = dz / t`, `vy = dy/t + 0.5*9.8*t`.
   - `sid = salvoSeq` (bu otishning id-si).

### 3.5 Parcha fizikasi (har kadr)
```
drag = exp(-0.07 * dt)
vx *= drag;  vz *= drag
vy = vy*drag - 9.8*dt
px += vx*dt;  py += vy*dt;  pz += vz*dt
rx += wx*dt;  ry += wy*dt;  rz += wz*dt
```
- Dron bilan uchrashuv tekshiruvi: masofa ≤ 2.4 m → dron yo'q qilinadi.
- Yerga urilish: sakrash (restitution 0.32), ishqalanish (0.62).
- `life` kamayadi; `life <= 0` → parcha olib tashlanadi.

### 3.6 Dron yo'q qilinishi
- Parcha dronga tegsa: `killDrone(d, 0.35)`, `fadeSalvo(sid)` (barcha parchalar sekinlashadi).
- Dron nishonga yetib kelsa (`dist <= 5.5 m`): portlash (40 spark + 12 smoke), dron yo'q qilinadi.

### 3.7 Yo'q qilish taymeri
```
if pendingDestroy: destroyTimer -= dt
if destroyTimer <= 0: remove = true → scene.remove, dispose, splice
```

---

## 4. Hisoblash taktikasi

### 4.1 Modul tanlash taktikasi
Modul tanlashda **dot mahsulot** ishlatiladi:
```
mp = mod.group.getWorldPosition() - center
mp = mp / |mp|  (normalizatsiya)
dot = mp · dirUnit   (dirUnit = dron yo'nalishi)
```
Eng katta dot → dron keladigan tomondagi modul. Bu taktika:
- Dronning qaysi tomondan kelishini hisobga oladi.
- Bo'sh naycha bor modulni afzal ko'radi.
- Agar barcha naychalar band bo'lsa — otish bo'lmaydi (dron o'tkazib yuboriladi).

### 4.2 Uchrashuv nuqtasi taktikasi
Dron gumbaz chegarasidan **ichkarida** uriladi, chunki:
- Parchalar va dron bir-biriga qarab uchadi.
- Haqiqiy to'qnashuv chegaradan ~2.5 m ichkarida bo'ladi.
- `meetInset` tasodifiy (4.2–10.7 m) — har dron turli masofadan uriladi.
- Bu taktika: dronning gumbazga kirish vaqtini hisoblash, parchalar yetib borish vaqtini
  moslashtirish.

### 4.3 Ballistik hisoblash taktikasi
Parcha nishon nuqtasiga aynan `t` vaqtda yetib borishi kerak:
```
t = max(0.06, dist / speed)
vx = dx / t
vz = dz / t
vy = dy / t + 0.5 * g * t   (tortishishni qoplash)
```
Bu **ballistik trajektoriya** — parcha tortishish ta'sirida parabola bo'yicha uchadi
va aynan dron keladigan nuqtada bo'ladi.

### 4.4 Otish vaqti taktikasi
```
if tCross <= tFrag + FIRE_EPS:
    fireSalvo(...)
```
- `tCross`: dron yetib kelish vaqti.
- `tFrag`: parcha uchish vaqti.
- Dron yetib kelishidan **oldin** otamiz, shuning uchun parchalar dron bilan bir
  vaqtda uchrashuv nuqtasida bo'ladi.
- `FIRE_EPS = 0.05 s` — kichik zaxira (hisoblash xatoligini qoplash).

### 4.5 Qayta zaryadlash taktikasi
- Naycha 7 s ga band.
- 6 naycha → maksimal 6 otish 7 s ichida.
- Otish tezligi: ~0.86 otish/s (6/7).
- Dron to'lqini: 6 dron har 2.4 s → 2.5 dron/s.
- Demak, naychalar tez band bo'ladi → ba'zi dronlar o'tkazib yuboriladi.

### 4.6 Himoya darajasi (coverage)
- 6 naycha × 7 s = 42 "naycha-soniya" har 7 s da.
- Dron to'lqini 6 dron/2.4 s → 17.5 dron/7 s.
- Naycha yetishmaydi → ba'zi dronlar nishonga yetib keladi.
- Bu **intentsional**: tizim 100% himoya bermaydi, faqat kamaytiradi.

---

## 5. Qayerlarda foydalanish mumkin

### 5.1 Texnika turlari
| Texnika | Modul soni | Joylashuv | Eslatma |
|---------|-----------|-----------|---------|
| T-14 Armata | 11 | Korpus (9) + minora (2) | To'liq himoya |
| T-64B Oplot-M | 11 | Korpus (9) + minora (2) | T-14 bilan bir xil |
| BTR (zirhli) | 4–6 | Korpus yonlari | Kamroq himoya |
| QALQON | 4 | Korpus | O'rta himoya |
| S-400 (SAM) | 4–6 | Platforma | Havo himoyasi |

### 5.2 Ssenariylar
- **Shahar jangi**: dronlar pastdan uchadi → modullar pastga qaratilgan.
- **Ochiq maydon**: dronlar yuqoridan → minora ustidagi modullar (tepaga qaragan).
- **Artyileriya pozitsiyasi**: statsionar → gumbaz radiusi kattaroq.
- **Konvoy**: harakatlanuvchi → retarget bilan faol texnikaga o'tadi.

### 5.3 Cheklovlar
- Modullar faqat **bo'sh naycha** bo'lsa otadi.
- 7 s qayta zaryadlash → to'lqinlar orasida zaiflik.
- Dron nishonga yetib kelsa (5.5 m) → portlash (APS kech qoladi).
- Gumbaz radiusi tank o'lchamidan hisoblanadi → katta texnika = katta gumbaz.

---

## 6. Himoya sxemasi (defense scheme)

### 6.1 Modul joylashuvi sxemasi (T-14/T-64B)

```
        [front mod]  (old, 0°)
             │
   [left front]──────[right front]   (yon, ±90°)
        │                  │
   [left rear]──────[right rear]     (yon, ±90°)
        │                  │
   [rear L]──[rear R]            (orqa, 180°)
        │      │
   [rear L2]─[rear R2]          (orqa qo'shimcha)
             │
   [turret L]─[turret R]        (minora ustida, tepaga)
```

### 6.2 Qamrov (coverage) hisobi

Har modul 70° sektor qamrab oladi. 11 modul → nazariy 770°, lekin:
- Modullar turli yo'nalishlarga qaragan.
- Bir vaqtda faqat bir nechtasi faol (bo'sh naycha).
- Amaliy qamrov: ~360° (gumbaz atrofi), lekin ba'zi sektorlar zaif.

### 6.3 Himoya zonalari

```
         ┌─────────────────────┐
         │   ZONA 3 (zaif)     │  ← modullar orasidagi bo'shliqlar
         │  (orqa burchaklar)  │
         ├─────────────────────┤
         │   ZONA 2 (o'rta)    │  ← 1-2 modul qamrab oladi
         │  (yon tomonlar)     │
         ├─────────────────────┤
         │   ZONA 1 (kuchli)   │  ← 2-3 modul qamrab oladi
         │  (old va minora)    │
         └─────────────────────┘
```

### 6.4 Gumbaz va uchrashuv nuqtasi

```
        Dron (52-78 m)
           ↓
    ┌──────────────┐  ← gumbaz chegarasi (radius R)
    │              │
    │   uchrashuv  │  ← rMeet = R - inset (4.2-10.7 m ichkarida)
    │   nuqtasi    │
    │              │
    │   ═══════    │  ← nishon (tank)
    │   APS modul  │
    └──────────────┘
```

### 6.5 Taktik foydalanish sxemasi

**Ssenariy A: Yakkaxon dron**
- 1 modul otadi → dron yo'q qilinadi.
- Naycha 7 s ga band.
- Qolgan 5 naycha bo'sh.

**Ssenariy B: Dron to'lqini (6 dron)**
- 6 modul (barchasi) otadi → 6 dron yo'q qilinadi.
- Barcha naychalar band → 7 s zaiflik.
- Keyingi to'lqin (2.4 s) o'tkazib yuboriladi.

**Ssenariy C: Aralash (dron + raketa)**
- APS dronlarga qarshi.
- Raketalar uchun alohida himoya (bu tizimda yo'q).

---

## 7. Sozlash parametrlari (tuning)

| Parametr | Joriy qiymat | Ta'siri |
|----------|-------------|---------|
| `MAX_DRONES` | 26 | Bir vaqtda maksimal dronlar |
| `SPAWN_WAVE` | 6 | Har to'lqinda dronlar |
| `SPAWN_INTERVAL` | 2.4 s | To'lqin oraliği |
| `DRONE_SPEED` | 17 m/s | Dron tezligi |
| `SECTOR` | 70° | APS otish sektori |
| `CYL_COOLDOWN` | 7 s | Naycha qayta zaryadlanish |
| `SHRAPNEL_COUNT` | 240 | Bir otishda parchalar |
| `SHRAPNEL_SPEED` | 26 m/s | Parcha tezligi |
| `SHRAPNEL_HIT_R` | 2.4 m | Dronni urish radiusi |
| `IMPACT_DIST` | 5.5 m | Dron nishonga yetish masofasi |
| `MEET_INSET` | 4.2 m | Uchrashuv chuqurligi (min) |
| `MEET_INSET_RAND` | 6.5 m | Qo'shimcha tasodifiy chuqurlik |
| `CLOUD_R` | 5.0 m | Parcha buluti radiusi |
| `FRAG_GRAVITY` | 9.8 m/s² | Tortishish |
| `FRAG_DRAG` | 0.07 1/s | Havo qarshiligi |
| `FRAG_RESTITUTION` | 0.32 | Sakrash koeffitsiyenti |
| `FRAG_FRICTION` | 0.62 | Ishqalanish |
| `FRAG_MAX` | 1200 | Maksimal parchalar |
| `domeRadius` | `max(w,z)*2.5` | Himoya gumbazi radiusi |

### 7.1 Sozlash maslahatlari
- **Himoyani kuchaytirish**: `CYL_COOLDOWN` kamaytirish (5 s), `SHRAPNEL_COUNT` oshirish.
- **Qiyinlikni oshirish**: `SPAWN_INTERVAL` kamaytirish, `DRONE_SPEED` oshirish.
- **Vizualni yaxshilash**: `SHRAPNEL_COUNT` oshirish (lekin `FRAG_MAX` chegarasi).
- **Performance**: `FRAG_MAX` kamaytirish, `SHRAPNEL_COUNT` kamaytirish.

---

## 8. Integratsiya qadamlari (boshqa o'yinga)

1. `apsModule.js` va `drones.js` ni ko'chiring.
2. Texnika modeliga modullar qo'shing (joylashuv jadvali bo'yicha).
3. `createDroneSystem()` yarating.
4. Har kadrda `droneSystem.update(dt)` chaqiring.
5. Texnika almashtirilganda `droneSystem.retarget()` chaqiring.
6. Hujumni yoqish/o'chirish: `droneSystem.setAttack(true/false)`.

---

## 9. Eslatmalar

- `sideModule()` geometriyasi T-14 uchun mo'ljallangan (0.82×0.84×0.28 m).
  Boshqa tanklarda `mod.scale.setScalar(k)` bilan masshtablang.
- Modulning `cylinders` massivi `used` flag orqali boshqariladi; dron tizimi
  avtomatik ravishda materialni almashtiradi.
- Dron tizimi `targetPos()` orqali nishonning jahon pozitsiyasini oladi.
- Shrapnel parchalari `shrapnel` massivida saqlanadi va har kadrda fizika hisoblanadi.
- `optik` modul (assets/optik.png) dronlarga biriktiriladi; `buildOptikModule()` main.js da.

---

Manba: tank-simulator loyihasi, `src/tank.js` va `src/drones.js`.
GitHub: https://github.com/jasurbek-jolanboyev/tank-simulator.git