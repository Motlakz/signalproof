#!/usr/bin/env node
/* eslint-disable no-console */
const { spawn, execSync } = require("node:child_process");
const path = require("node:path");
const fs = require("node:fs");

const port = Number(process.argv[2] || 3000);
const rootDir = path.join(__dirname, "..");
const appDir = path.join(rootDir, "apps", "dashboard");
const systemRoot = process.env.SystemRoot || "C:\\Windows";
const cmdExe = path.join(systemRoot, "System32", "cmd.exe");
const netstatExe = path.join(systemRoot, "System32", "netstat.exe");
const taskkillExe = path.join(systemRoot, "System32", "taskkill.exe");
const powershellExe = path.join(
  systemRoot,
  "System32",
  "WindowsPowerShell",
  "v1.0",
  "powershell.exe"
);

function unique(nums) {
  return Array.from(new Set(nums.filter((n) => Number.isFinite(n))));
}

function killPortWin(targetPort) {
  try {
    let output = "";
    if (fs.existsSync(netstatExe) && fs.existsSync(cmdExe)) {
      try {
        output = execSync(`${cmdExe} /c ${netstatExe} -aon`, { encoding: "utf8" });
      } catch {
        output = "";
      }
    }

    if (!output && fs.existsSync(powershellExe)) {
      const ps = [
        powershellExe,
        "-NoProfile",
        "-Command",
        `Get-NetTCPConnection -LocalPort ${targetPort} -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess`,
      ].join(" ");
      output = execSync(ps, { encoding: "utf8" });
    }

    if (!output) return false;

    const pids = unique(
      output
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          if (/^\d+$/.test(line)) return Number(line);
          if (!line.includes(`:${targetPort} `)) return NaN;
          const parts = line.trim().split(/\s+/);
          return Number(parts[parts.length - 1]);
        })
    );

    if (pids.length === 0) return false;

    for (const pid of pids) {
      try {
        execSync(`${taskkillExe} /F /PID ${pid}`, { stdio: "ignore" });
        console.log(`Killed PID ${pid} on port ${targetPort}.`);
      } catch {
        console.warn(`Could not kill PID ${pid}.`);
      }
    }

    return true;
  } catch {
    return false;
  }
}

function tryExec(command) {
  try {
    return execSync(command, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch {
    return "";
  }
}

function killPortUnix(targetPort) {
  let pids = [];

  const lsofOut = tryExec(`lsof -ti :${targetPort}`);
  if (lsofOut) {
    pids = unique(
      lsofOut
        .split(/\r?\n/)
        .map((line) => Number(line.trim()))
    );
  }

  if (pids.length === 0) {
    const ssOut = tryExec(`ss -lptn "sport = :${targetPort}"`);
    if (ssOut) {
      const matches = ssOut.match(/pid=\d+/g) || [];
      pids = unique(matches.map((m) => Number(m.replace("pid=", ""))));
    }
  }

  if (pids.length === 0) return false;

  for (const pid of pids) {
    try {
      process.kill(pid, "SIGKILL");
      console.log(`Killed PID ${pid} on port ${targetPort}.`);
    } catch {
      console.warn(`Could not kill PID ${pid}.`);
    }
  }

  return true;
}

const isWin = process.platform === "win32";
const killed = isWin ? killPortWin(port) : killPortUnix(port);

if (!killed) {
  console.log(`No existing process found on port ${port}.`);
}

const lockFile = path.join(appDir, ".next", "dev", "lock");
if (fs.existsSync(lockFile)) {
  try {
    fs.unlinkSync(lockFile);
    console.log("Removed stale dev lock file.");
  } catch {
    // ignore
  }
}

const child = spawn("bun", ["run", "dev"], {
  cwd: appDir,
  stdio: "inherit",
});

process.on("SIGINT", () => {
  child.kill("SIGINT");
});

process.on("SIGTERM", () => {
  child.kill("SIGTERM");
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.exit(1);
  }
  process.exit(code ?? 0);
});
