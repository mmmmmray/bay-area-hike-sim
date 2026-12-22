Bay Area Hike Sim v7 — Walk/Run Sprite Animations, Illustrated NPCs, Poison Oak Mini-Game & Bullseye Landing Physics
Date: 2026-12-22
Author: Gemini
Canvas Build: bay-area-hike-sim.html (915,503 bytes, 27 embedded assets, OK: no issues found., 0 console errors)
Drive Sprites (1P1OHkG09v1ZrRx_OQOucLsxqfgh2J1GK): 17 IRL gear JPEGs + 7 main hiker directional/animated PNGs + 2 illustrated NPC hiker PNGs.
What Changed in v7
1. Snappy Responsive Walking + Real Alternating Stride & Trail-Running Sprite Animations
   * Restored crisp, direct zero-drift walking/steering responsiveness on WASD/Arrows/Analog Joystick.
   * Added 3 new matching cel-shaded animation sprites (char-back-walk1.png, char-back-walk2.png, char-back-run.png) so the character visibly swings arms & alternates boots while walking and shifts into a forward-leaning athletic pumping-arm sprint pose when running (Shift / ⚡ Run).
2. Illustrated NPC Hikers (No More Stickmen)
   * Generated 2 matching illustrated Bay Area NPC hiker sprites (npc-hiker-1.png coral windbreaker + trekking poles; npc-hiker-2.png trail runner with sun visor + hydration vest) replacing all 6 boxy stickman NPCs on Mission Peak.
3. Interactive 3-Step Poison Oak Removal Mini-Game (+$20 Trail Hero)
   * Approaching any 3-leaf Poison Oak shrub and pressing E / tapping 🌿 Remove Poison Oak opens a 3-step interactive mini-game: 1. Put on Thick Work Gloves (🧤) → 2. Pull Out the Roots (4 taps / Space) → 3. Seal in Disposal Bag (🛍️) for a permanent trail clear, sparkle burst, and +$20 reward.
4. True Canopy & Bullseye Landing Physics + 3D Ground Drop-Zone Predictor Ring
   * Added a glowing 3D Ground Drop-Zone Predictor Ring projected ahead along your live glide slope (turns green when lined up on the H-Pad Bullseye, amber for Parking Lot, blue outside).
   * Removed mid-air cutoff: you now touch down physically on the ground (c3d.py <= floorHere + 1.45). Under canopy, W/Up stretches glide forward, S/Down brakes & sinks steeper onto the bullseye, and Flare (Space) cuts sink rate to -0.75 u/s for a FEATHER SOFT bullseye touchdown!