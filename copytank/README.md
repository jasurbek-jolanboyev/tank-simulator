# copytank — BM Oplot-M (Claude of Tanks)

One tank from the game, cut out into a folder you can read and move. It drives, the turret and gun follow the mouse,
and the gun fires a shell with recoil and a muzzle flash.

## Files

| File | What it does |
| --- | --- |
| `tank.js` | The tank: `TANK_SPEC` (sizes, speed, reload, colors), `buildTank()` (the mesh) and `Tank` (drive, aim, fire, update). |
| `main.js` | The demo: renderer, scene, light, ground, camera follow, keyboard and mouse input, frame loop. |
| `index.html` | The page that loads the demo. |

The only dependency is `three`. No game code is imported.

## Run it

From the project root:

```
npx vite copytank --port 5180
```

Open `http://127.0.0.1:5180/`.

Controls: `W`/`S` drive, `A`/`D` steer, mouse moves the turret and gun, `Space` fires.

## How the code is written

1. `TANK_SPEC` holds the numbers. Sizes are meters, speed is m/s, angles are radians. The gun's muzzle points along
   local `+Z`, the hull's forward is the same `+Z`.
2. `buildTank()` makes the parts and returns handles: `root` (hull position and heading), `turretYaw` (turns on Y),
   `gunPitch` (turns on X), `muzzle` (the shell's start), `flash` and `flashLight`.
3. `Tank.control()` reads intent. It changes speed with acceleration and braking, turns the hull, aims the turret and
   keeps the gun inside its limits.
4. `Tank.fire()` starts the reload, pushes the gun back, shows the flash and adds a shell with a velocity vector.
5. `Tank.update()` moves the hull, applies the recoil, cools the flash and moves or removes each shell. The demo calls
   `control()` and then `update()` every frame with a clamped delta time.

## Add it to another game

1. Copy `tank.js` into your project.
2. Have `three` installed (`npm i three`).
3. Add the tank to your scene:

```js
import { Tank } from './tank.js';

const tank = new Tank(scene);

// every frame
tank.control({ throttle, steer, aimX, aimY, fire }, dt);
tank.update(dt);
```

4. Read your own input into `throttle` (-1..1), `steer` (-1..1), `aimX`/`aimY` (mouse delta this frame) and `fire`
   (true while the fire key is down). The tank handles reload, recoil and shell flight itself.
5. For collisions, read `tank.parts.root.position` and `tank.heading`. For a hit, read each shell's
   `position` (they live in `tank.shells`).
6. To change the tank, edit `TANK_SPEC`. To change the look, edit `buildTank()`.

## The full model in Claude of Tanks

The demo above is a light port with boxes and cylinders. The game's model is first-party procedural geometry with
measured parts. Its sources, if you want the full mesh:

| File | Role |
| --- | --- |
| `src/vehicles/profiles/t84.ts` | The T-84's welded turret, hull fittings, smoke banks, Shtora eyes, roof gear. |
| `src/vehicles/profiles/t80uX.ts` | The T-80U X hull, glacis ERA and gun the T-84 is built on. |
| `src/vehicles/profiles/kit.ts` | Primitive kit (box, cylinder, torus) the profiles use. |
| `src/vehicles/profiles/sectionSolid.ts` | Lofted hull sections. |
| `src/vehicles/profiles/measuredPrimitives.ts` | Beams, blind tubes, measured helpers. |
| `src/vehicles/profiles/eraHitFaces.ts`, `shtora.ts`, `stowagePart.ts`, `t90CradleDrums.ts` | ERA faces, Shtora dazzlers, stowage, drums. |
| `src/vehicles/machineGunGeometry.ts`, `src/vehicles/vehicleAuxiliaryGeometry.ts` | The KT-12.7 mount and auxiliary parts. |
| `src/vehicles/t80uXArmor.ts` | Armor plates and the turret ring datum. |
| `src/vehicles/tankFactoryCore.ts` | `TankBuilderPort`: the builder's interface. |

The full builder also reads the game's materials, decals, textures and the fleet registry. Copy them with the profile
files, or keep the builder call inside the game and export the built `THREE.Group` as `.glb` with
`tools/export-first-party-preservation.mjs`; that `.glb` loads in any three.js game with `GLTFLoader`.

## The flag and the name

The game now shows the Uzbekistan flag and the name Uzbekistan for every roster nation
(`src/ui/flagCodes.ts`, `src/presentation/publicShell.ts`, the `nation.*` catalog keys). This demo has no flag.
