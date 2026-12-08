# Anti-Drone (APS) tizimi — to'liq qo'llanma

Bu qo'llanma T-14 tankida qanday antidron (APS) modullari va dronni aniqlash/urib
tushirish tizimi o'rnatilganini, hamda uni boshqa o'yinga ko'chirish qadamlarini
tushuntiradi.

## 1. Arxitektura (umumiy)

Tizim 3 ta qismdan iborat:

1. **APS moduli (vizual)** — `sideModule()` funksiyasi (`apsModule.js`).
   6 ta naychali (2 qator × 3 ustun) portlovchi blok. Har naycha alohida
   `{ meshes, used }` obyektini saqlaydi. `used === true` bo'lsa naycha "ishlatilgan"
   (kulrang) va CYL_COOLDOWN (7 s) dan keyin qayta zaryadlanadi.

2. **Dron tizimi** — `createDroneSystem()` (`drones.js`). Dronlarni spawn qiladi,
   ularni nishonga (tankka) uchiradi, APS modullaridan sochma parchalarni otadi,
   dron bilan to'qnashuvni aniqlaydi.

3. **Integratsiya (main.js)** — texnikalar ro'yxati, `apsModules` massivi,
   himoya gumbazi (dome), retarget, eksploziya.

## 2. Ma'lumot tuzilmalari

### 2.1 APS moduli obyekti
```js
{
  group: THREE.Group,          // modulning 3D guruhi (sahna ichida)
  cylinders: [                 // 6 ta naycha
    { meshes: THREE.Mesh[], used: boolean },
    ...
  ],
  side: 'left' | 'right' | 'front' | 'rear' | 'top',
}
```

### 2.2 Texnika (vehicle) obyekti
```js
{
  id: 't14',
  name: 'T-14 ARMATA',
  model: {
    group: THREE.Group,        // korpus guruhi (pozitsiya/burilish)
    turret: THREE.Group,       // minora guruhi (burilish)
    apsModules: [ /* APS moduli obyektlari */ ],
    muzzle: THREE.Object3D,    // snaryad chiqish nuqtasi
    update(dt, rightSpeed, leftSpeed), // vizual animatsiya (zanjir va h.k.)
    recoilNow(),               // o'q otganda chaqnash
    radar: { rot: THREE.Group } | null,
    eye: THREE.Vector3,
  },
  state: { x, z, heading, speed, pitch, roll },
  forwardAxis: 'z' | 'x',     // burni qaysi o'q bo'ylab (+z standart)
}
```

### 2.3 Dron tizimi API
```js
const droneSystem = createDroneSystem(
  scene,
  droneTargets,        // [{ group, apsModules, name }]
  domeRadius,          // himoya gumbazi radiusi (m)
  { smoke, spark },    // zarracha tizimlari
  [],                  // boshlang'ich apsModules (bo'sh qoldiring)
  { optik: buildOptikModule(), terrainHeight }
);
droneSystem.retarget(activeVehicle.group, activeVehicle.apsModules);
droneSystem.setAttack(true/false);
droneSystem.update(dt);
```

## 3. Modullarni tankga o'rnatish joylari (T-14)

T-14 korpusi: uzunlik ~8 m (z: -4..+4), kenglik ~2.4 m (x: -1.2..+1.2).
Modul o'lchami: 0.82 × 0.84 × 0.28 m. Joylashuvlar (tank lokal koordinatalari):

| # | Joylashuv | Pozitsiya (x, y, z) | Burilish (rotation.y) | side |
|---|-----------|---------------------|------------------------|------|
| 1 | Chap yon, old | (-1.52, 1.28, 1.75) | -π/2 | left |
| 2 | Chap yon, orqa | (-1.52, 1.28, -0.95) | -π/2 | left |
| 3 | O'ng yon, old | (1.52, 1.28, 1.75) | +π/2 | right |
| 4 | O'ng yon, orqa | (1.52, 1.28, -0.95) | +π/2 | right |
| 5 | Old (front) | (0, 1.28, 3.85) | 0 | front |
| 6 | Orqa chap | (-0.95, 1.28, -3.85) | π | rear |
| 7 | Orqa o'ng | (0.95, 1.28, -3.85) | π | rear |
| 8 | Orqa chap (qo'shimcha) | (-0.95, 1.3, -4.08) | π | left |
| 9 | Orqa o'ng (qo'shimcha) | (0.95, 1.3, -4.08) | π | right |
| 10 | Minora ustida chap (tepaga) | (-0.62, 0.78, -0.52) *turret* | rotation.x = -π/2 | left |
| 11 | Minora ustida o'ng (tepaga) | (0.62, 0.78, -0.52) *turret* | rotation.x = -π/2 | right |

**Qoida:** modul tank korpusiga (yoki minoraga) `parent.add(mod)` orqali biriktiriladi.
Modulning `group` obyekti `apsModules` massiviga `{ group: mod, cylinders: mod.cylinders, side }`
ko'rinishida qo'shiladi. Dron tizimi modulning jahon pozitsiyasini
`mod.group.getWorldPosition()` orqali oladi.

## 4. Himoya gumbazi (dome)

Gumbaz radiusi tank korpusining o'lchamidan hisoblanadi:
```js
const tankBox = new THREE.Box3().setFromObject(tank.group);
const tankSize = tankBox.getSize(new THREE.Vector3());
const domeRadius = Math.max(tankSize.x, tankSize.z) * 2.5;
```
Gumbaz faol texnikaga biriktiriladi (`tank.group.add(droneDome)`). Texnika almashtirilganda
gumbaz ham ko'chadi (`prev.model.group.remove(droneDome); v.model.group.add(droneDome)`).

## 5. Dronni aniqlash va urib tushirish algoritmi

1. Dron nishon (tank) tomon uchadi (DRONE_SPEED = 17 m/s).
2. Dron gumbaz chegarasiga (radius - meetInset) yetib kelish vaqtini hisoblaydi.
3. APS modullaridan nishon tomonga qaragan eng mos bo'sh naychani tanlaydi
   (selectModule: modulning markazdan tashqi yo'nalishi va dron yo'nalishi orasidagi
   eng katta dot ilish).
4. Sochma parchalar (SHRAPNEL_COUNT = 240 dona) naycha og'zidan uchrashuv nuqtasiga
   (dron keladigan nuqta) ballistik trajektoriya bo'yicha otadi.
5. Parcha va dron to'qnashsa (SHRAPNEL_HIT_R = 2.4 m radius) — dron yo'q qilinadi,
   shu otishning barcha parchalari sekinlashadi (fadeSalvo).
6. Naycha 7 s ga "ishlatilgan" bo'ladi, so'ng qayta zaryadlanadi.

## 6. Portlash (shrapnel) fizikasi

- Parcha: mayda metall shar, o'lcham 0.058–0.108 m (5.8–10.8 sm).
- Rang: emissive 0xff6a12 (qizg'ish).
- Tortishish: 9.8 m/s², havo qarshiligi 0.07 1/s.
- Yerga urilganda sakraydi (restitution 0.32), ishqalanadi (0.62).
- Bir vaqtda ko'pi 1200 ta parcha.

## 7. Integratsiya qadamlari (boshqa o'yinga)

### Qadam 1: Fayllarni ko'chiring
```
copytank/apsModule.js  ->  sizning_oyin/apsModule.js
copytank/drones.js     ->  sizning_oyin/drones.js
```

### Qadam 2: Texnika modeliga modullar qo'shing
```js
import { sideModule } from './apsModule.js';
import { createDroneSystem } from './drones.js';

// tank modelini yaratgandan keyin:
const apsModules = [];
function addMod(parent, pos, rotY, side) {
  const mod = sideModule();
  mod.position.set(pos.x, pos.y, pos.z);
  mod.rotation.y = rotY;
  parent.add(mod);
  apsModules.push({ group: mod, cylinders: mod.cylinders, side });
}
addMod(hull, {x:-1.52, y:1.28, z:1.75}, -Math.PI/2, 'left');
addMod(hull, {x:1.52,  y:1.28, z:1.75},  Math.PI/2, 'right');
addMod(hull, {x:0,     y:1.28, z:3.85},  0, 'front');
// ... qolgan joylar
model.apsModules = apsModules;
```

### Qadam 3: Dron tizimini yarating
```js
const droneTargets = vehicles.map(v => ({
  group: v.model.group,
  apsModules: v.model.apsModules,
  name: v.name,
}));
const droneSystem = createDroneSystem(scene, droneTargets, domeRadius,
  { smoke: smokeParticles, spark: sparkParticles }, [],
  { optik: buildOptikModule(), terrainHeight });
droneSystem.retarget(activeVehicle.group, activeVehicle.apsModules);
```

### Qadam 4: Har kadrda yangilang
```js
droneSystem.update(dt);
```

### Qadam 5: Texnika almashtirilganda
```js
prev.model.group.remove(droneDome);
v.model.group.add(droneDome);
droneSystem.retarget(v.model.group, v.model.apsModules);
```

## 8. Sozlash konstantalari (drones.js ichida)

| Konstanta | Qiymat | Ma'nosi |
|-----------|--------|---------|
| SECTOR | 70° | APS otish sektori |
| CYL_COOLDOWN | 7 s | Naycha qayta zaryadlanish |
| SHRAPNEL_COUNT | 240 | Bir otishda parchalar soni |
| SHRAPNEL_SPEED | 26 m/s | Parcha tezligi |
| SHRAPNEL_HIT_R | 2.4 m | Dronni urish radiusi |
| IMPACT_DIST | 5.5 m | Dron nishonga yetish masofasi |
| DRONE_SPEED | 17 m/s | Dron tezligi |
| MAX_DRONES | 26 | Bir vaqtda maksimal dronlar |
| SPAWN_INTERVAL | 2.4 s | Dron to'lqin oraliği |

## 9. Optik modul (dronning portlovchi bloki)

Dronlarga `optik` modul (assets/optik.png asosida) biriktiriladi. `buildOptikModule()`
funksiyasi main.js da joylashgan. Uni ham ko'chirish kerak — drones.js `opts.optik`
orqali oladi. Agar berilmasa, dron oddiy guruh bo'ladi.

## 10. Eslatmalar

- `sideModule()` geometriyasi T-14 uchun mo'ljallangan (0.82×0.84×0.28 m).
  Boshqa tanklarda masshtabni `mod.scale.setScalar(k)` bilan sozlang.
- Modulning `cylinders` massivi `used` flag orqali boshqariladi; dron tizimi
  avtomatik ravishda `mesh.material = MAT.cmUsed` (kulrang) qiladi va 7 s dan
  keyin asl materialga qaytaradi.
- Dron tizimi `targetPos()` orqali nishonning jahon pozitsiyasini oladi;
  nishon `group` (THREE.Object3D with getWorldPosition) yoki `{ position }` bo'lishi mumkin.
- Shrapnel parchalari `shrapnel` massivida saqlanadi va har kadrda fizika
  (tortishish, havo qarshiligi, yerga urilish) hisoblanadi.

---
Manba: tank-simulator loyihasi, src/tank.js va src/drones.js.
GitHub: https://github.com/jasurbek-jolanboyev/tank-simulator.git