// Runs the Playwright specs against `next start` on a free port, and always stops the server.
// Playwright's own webServer option can't kill `next start` on Windows, so the
// run never exits there. Owning the server here works on Windows, macOS and Linux.
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { createServer } from "node:net";

// Ask the OS for a free port, so several runs (one per worktree) can go at once.
function getFreePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once("error", reject);
    probe.listen(0, () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

const port = await getFreePort();
const url = `http://localhost:${port}`;
console.log(`e2e: using ${url}`);
const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");
const playwrightCli = createRequire(import.meta.url).resolve("@playwright/test/cli");

const server = spawn(process.execPath, [nextBin, "start", "--port", String(port)], {
  stdio: "inherit",
});
let serverExited = false;
server.on("exit", () => {
  serverExited = true;
});

function stopServer() {
  if (serverExited) return;
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/pid", String(server.pid), "/T", "/F"]);
  } else {
    server.kill("SIGTERM");
  }
}

async function waitForServer(timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (serverExited) throw new Error("next start exited before it was ready");
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      // not listening yet
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`${url} was not ready after ${timeoutMs / 1000}s`);
}

let exitCode = 1;
try {
  await waitForServer(120_000);
  const result = spawnSync(process.execPath, [playwrightCli, "test", ...process.argv.slice(2)], {
    stdio: "inherit",
    env: { ...process.env, E2E_PORT: String(port) },
  });
  exitCode = result.status ?? 1;
} catch (error) {
  console.error(error.message);
} finally {
  stopServer();
}
process.exit(exitCode);
