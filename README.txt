NOAH & DAD: SUNNY TURBO GALAXY — 3D WebGL game (Three.js)
=========================================================

WHAT THIS IS
A real 3D mobile game built with Three.js. It is now split into separate,
readable files (not one big HTML). Open index.html to play.

HOW TO RUN
1. Keep ALL these files together in the same folder.
2. Double-click  index.html  (use Chrome, Edge, or Safari).
3. First launch needs the internet ONCE (it fetches the Three.js engine).
   After that it is cached. If you are offline on first run it shows a
   "connect and reload" screen.

PLAYABLE MODES (all 3D)
- Turbo Race   — 3D chase-cam lane racer (Backyard Speedway 1-1). ◀▶ change lane,
                 JUMP, BOOST, DAD shield. Collect 20 coins and reach the finish.
- Galaxy Dash  — Sonic-style endless speed run; speed builds up, go as far as you can.
- Space Rescue — 3D flight; ◀▶ move, UP/DOWN thrust, dodge asteroids, grab fuel,
                 collect stars, rescue the pet.
- Garage       — 3D turntable of StarBolt 07 with Noah & Dad and stat bars (locker).

LOCKED / COMING SOON (shown but disabled, never open a broken screen)
- Jump Quest, Toybox Arena, Build Mode, Boss Replay, Levels 2-12, extra cars/trails.

CONTROLS
Desktop: A/D or Left/Right = move · Space/Up = jump (or thrust up) ·
         Shift/Down = boost (or thrust down) · E = Dad Support · Esc = pause
Mobile : on-screen buttons (left/right, jump, boost, dad, pause)

FILE STRUCTURE
  index.html        page shell + loads everything
  styles.css        all UI styling
  constants.js      constants + helpers + shared state
  save.js           localStorage save system
  data.js           cars + level names
  audio.js          synth sound effects
  three-setup.js    renderer, materials, scene helpers
  characters.js     Noah & Dad 3D meshes
  car.js            StarBolt 07 3D car
  environment.js    coins, stars, obstacles, asteroids, fuel, portal, gate
  hub.js            3D Toybox Galaxy hub + portal taps
  garage.js         3D garage turntable
  race.js           Turbo Race + Galaxy Dash
  space.js          Space Rescue
  ui.js             screens, HUD, navigation (menu/win/lose/pause)
  input.js          touch + keyboard input
  main.js           loads Three.js, boots app, runs the render loop

SAVE
Progress (coins, stars, best scores, completed level, selected car, settings)
saves to your browser's localStorage under: noahDadSunnyTurboGalaxySave
Reset it any time in Settings.

MAKE AN OFFLINE ANDROID APK LATER (Capacitor)
1. Download three.min.js (r149) into this folder, e.g. as  three.min.js
2. In main.js, replace the CDN URLs with the local file (or add a <script
   src="three.min.js"> in index.html before the others) so no internet is needed.
3. npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap init "Sunny Turbo Galaxy" com.noahdad.sunnyturbo --web-dir=.
   npx cap add android
   npx cap sync android
   npx cap open android   (build the APK in Android Studio)

SAFETY
Offline · no ads · no tracking · no chat · no real-money purchases · child-safe.
