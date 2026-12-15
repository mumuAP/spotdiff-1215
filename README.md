[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mumuAP/spotdiff-1215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mumuAP/spotdiff-1215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# Gilt & Guile

A calico baker, a curious octopus and a clockmaker with something to hide. Inspect six illustrated pairs at the Forgery Bureau. Find all 57 alterations before the clocks run out.

Run `node serve.ts` from the repository with Node 24. Open http://localhost:8080 in desktop Chrome. No installation is needed. All artwork is drawn with Canvas and sound is synthesized with Web Audio.

## Field guide

- Press Enter or Space to start, advance or retry. Esc opens the case files. Browse with arrows and Enter.
- Click either painting. Move the paired sights with WASD or arrow keys, hold Shift for fine movement and press F or Enter to mark.
- Hold Z or the right mouse button for paired magnification. H highlights one quadrant for 50 points. You have three hints per case.
- P pauses. M toggles audio. Best scores and stars stay in local storage when available.
- A miss costs five seconds. Finds within seven seconds grow a combo, adding 25 points per step. Finish without mistakes or hints with at least a quarter of your time left for three stars.
- Look for missing or added objects, colors, shifted positions, scale, reversed details, counts, lettering or numerals, lighting and patterns.

## Local checks

Run `node tools/diff-check.mjs`, `node tools/play.mjs`, `node tools/shoot.mjs` and `node tools/verify.mjs` separately. Browser tools start a temporary local server on port 8080 and use a fresh Chrome or Edge profile. Close your local preview first. The capture tool refreshes the four JPEGs. The verifier compares two complete builds.

### Windows

Double-click **Play.cmd** to start the local server and open the game. Keep the terminal open during play. Close it when finished.

When a Chromium renderer cannot start, run `node tools/state-test.mjs`, `node tools/input-test.mjs` and `node tools/serve-check.mjs` for game logic, input simulation and static serving. On Windows with the MSHTML document engine, `./tools/windows-check.ps1` runs a separate compatibility pass. It translates the drawing code to older JavaScript syntax, supplies missing Canvas path operations, drives the game handlers, checks pixels and captures the four game canvases as JPEGs. Run `node tools/verify.mjs` last. The compatibility tests do not measure Chrome's viewport or verify audio output.
