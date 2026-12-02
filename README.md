# uppcoder-probe

Minimal uptime probe for watching Uppcoder Spark free-tier stability.

A tiny Express app. `GET /` and `GET /health` return JSON with `status`,
`uptimeSeconds`, `startedAt`, memory and load average, so an external
monitor can tell whether the stack is reachable, how slow it is, and
whether the container restarted (`startedAt` changes on restart).

Run: `npm install && npm start` (listens on `$PORT`, `$APP_PORT`, or 8000).

Deployed on Uppcoder (Spark free tier) as the only stack, to observe the
platform for a while before deciding whether to host a Hermes external
memory service there.
