ΕΊΔΩΛΑ (Είδωλα) - home screen app

Upload EVERYTHING in this folder (keep the files together) to any static web host
that serves over HTTPS, for example:
  - Netlify Drop: drag this folder onto https://app.netlify.com/drop
  - GitHub Pages: put the files in a repo, Settings > Pages > deploy from branch
  - Cloudflare Pages, Vercel, or your own server

HTTPS matters: phones only allow home-screen install, offline play and the tilt
sensor on secure (https://) pages.

Install it:
  iPhone/iPad (Safari): open the link > Share > Add to Home Screen.
  Android (Chrome): open the link > menu > Install app (or Add to Home screen).

Goal: walk over the 5 people lying on the floor to collect their ID badges (+100
each, bonus for all 5). Then walk up to the card scanner beside the elevator
doors: your hand tries each badge in the order you picked them up. Only 2 of the
5 badges open the doors. Each badge has
a different photo (badge1.png - badge5.png).

Playing on a phone:
  The first time you start, the phone asks for motion access. Allow it, then look
  around by physically turning with the phone: turn 90 degrees and the view turns
  90 degrees. On a phone, dragging across the view does not turn you (it only
  does if motion access is blocked or declined).
  The screen is a portal: push the phone away from you and you move forward
  as far as the phone moves, scaled up (a ~10 inch push = about 5 ft), stopping
  when the phone stops. Walking forward with the phone held out works the same
  way. Pulling the phone toward you does nothing (yet).
  Move with the stick: press it to walk forward, swipe down on it to walk
  backward (swipe up to go forward again), let go to stop. Held upright the
  phone shows a tall view; sideways adds step-left/right buttons.
  Drag on the hand-held scanner's screen to slide the map around what you've
  explored; walking forward/back or double-tapping it snaps it back to you.
  The game starts with the lights out (X toggles them).
  Keyboard: arrows move/turn, A/D strafe, Shift run, M map, X lights.

After changing any file, open sw.js and bump VERSION (v1 -> v2) so phones pick up
the new version instead of the cached one.

Ceiling screens:
  screen.mp4 is the looping video on the ceiling screens. To use a different video,
  replace screen.mp4 with another .mp4 of the same name (and bump VERSION in sw.js).
  Sound starts when you tap to start, is loudest under a screen, fades out by 55 ft (faintly to 80 ft),
  and pans left/right with the screen's direction (more panning the farther
  away it is). Several screens can be heard at once.
  A server-room hum plays at a steady level everywhere. Headphones recommended.

Floor 1 is built in (a designed 45 x 45 level) and is always the first floor.

Floor editor:
  On the start screen tap "Floor editor" (or "Design your own floors" under the
  game). Paint corridors and walls, place the start, the elevator door (with its
  card scanner), up to 5 people with their badges, ceiling screens and lamps,
  then "Play this floor". Your floors are saved on that device and play after
  the built-in floor 1, in order, followed by random floors.
  To put your floors into the game for everyone: "Copy all floors", then either
  send the code to Claude, or save the floors as floors.json next to index.html
  (a JSON array of floors in the same format). floors.json is used on devices
  that don't have floors of their own.
