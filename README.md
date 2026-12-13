# BusSpotte by ByteX Studios — Windows starter
This is a functional offline desktop prototype: local photo uploads/feed, creator watermark overlays, collection view, demo badge assignment, role styles, PhotoGuard settings and a protected-content preview.

## Important limitations
This is not yet a public social network. Posts and badge assignment are local to this PC. Online accounts, cloud photo hosting, cross-device sync, real moderation permissions and server-issued badges require a secure backend that has not yet been built.

PhotoGuard requests Electron/Windows capture exclusion for the app window where supported and discourages in-app image copying. Windows cannot guarantee blocking every screenshot, screen recorder, capture API or an external camera. The “Woah There! Screenshot Blocked.” screen is a preview; the app cannot reliably detect every screenshot attempt.

## Build without installing Node.js on your PC
Upload the *contents* of this folder to a GitHub repository. Go to Actions → Build BusSpotte for Windows → Run workflow. Download the `BusSpotte-Windows-Installer` artifact from the completed run, extract it and launch the `.exe`.

## Optional local development
Install Node.js LTS, then run `npm install` and `npm start` in this folder.
