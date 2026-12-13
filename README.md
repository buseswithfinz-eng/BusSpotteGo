# BusSpotte — ByteX Studios

Offline Windows desktop prototype for bus-simulator photography, now branded with the custom BusSpotte camera-and-double-decker-bus logo in the sidebar, welcome panel, and Windows installer icon. Includes local photo posts, simulator/route/bus tags, tag filtering, likes, comments, collections, and locally saved badge/role assignments.

## Build
Requires Node.js 22+. Run `npm install`, then `npm start`. To package on Windows run `npm run dist -- --publish never`.

## Important limits
This version stores data on this PC only. It does not provide online accounts, cloud sync, shared feeds, or server-enforced staff permissions. Those require a hosted backend and authentication. PhotoGuard is best-effort and cannot guarantee prevention of all screenshots or recordings.
