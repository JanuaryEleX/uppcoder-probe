// Minimal uptime probe for Uppcoder Spark free-tier stability watch.
// Endpoints: GET / and GET /health return status, process uptime and
// start time, so an external monitor can tell whether the stack is
// reachable, how slow it is, and whether the container restarted.
const express = require("express");
const os = require("os");

const app = express();
const PORT = process.env.PORT || process.env.APP_PORT || 8000;
const startedAt = new Date();

function snapshot() {
  const mem = process.memoryUsage();
  return {
    status: "ok",
    service: "uppcoder-probe",
    now: new Date().toISOString(),
    startedAt: startedAt.toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    hostname: os.hostname(),
    node: process.version,
    memory: {
      rssMB: +(mem.rss / 1048576).toFixed(1),
      heapUsedMB: +(mem.heapUsed / 1048576).toFixed(1)
    },
    loadavg: os.loadavg().map((n) => +n.toFixed(2))
  };
}

app.get("/", (req, res) => res.json(snapshot()));
app.get("/health", (req, res) => res.json(snapshot()));

app.listen(PORT, () => {
  console.log(`probe listening on ${PORT}, started at ${startedAt.toISOString()}`);
});
