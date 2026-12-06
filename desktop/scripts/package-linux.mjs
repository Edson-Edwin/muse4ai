// Builds the Linux release archive (Build 4.0 AC-LNX-01): Muse4AI-<version>-linux-x64.tar.gz + .sha256.
// Usage: node scripts/package-linux.mjs   (run `npm run build` first; needs a POSIX host with GNU tar)
//
// Layout of the archive (one folder, the installation itself — nothing is copied anywhere else):
//   muse4ai            launcher: checks screen and sandbox, then starts muse4ai-app (linux/muse4ai)
//   muse4ai-app        the app (Electron)
//   bin/muse4ai        the command line, a link to resources/cli/muse4ai (runs with muse4ai-app, no Node.js needed)
//   install.sh, uninstall.sh, README.txt, HUONG-DAN.txt
import { packager } from "@electron/packager";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

if (process.platform === "win32") throw new Error("package:linux needs Linux or macOS: the archive carries file modes and a symbolic link");

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const version = pkg.version;
const out = path.join(root, "release");
const work = path.join(out, "linux-work");
const name = `Muse4AI-${version}-linux-x64`;
const archive = path.join(out, `${name}.tar.gz`);

// Only this script's own output is cleared: a Windows package built before stays in release/.
fs.rmSync(work, { recursive: true, force: true });
for (const f of fs.existsSync(out) ? fs.readdirSync(out) : []) if (/^Muse4AI-.*-linux-x64\.tar\.gz(\.sha256)?$/.test(f)) fs.rmSync(path.join(out, f), { force: true });
fs.mkdirSync(work, { recursive: true });

for (const f of ["dist/main/main.cjs", "dist/main/preload.cjs", "dist/renderer/index.html", "dist/renderer/probe.html"]) {
  if (!fs.existsSync(path.join(root, f))) throw new Error(`Missing ${f} — run npm run build first`);
}

// The command line ships beside the app, outside the asar, as resources/cli (same as Windows, without the .cmd).
const cliStage = path.join(work, "cli-stage", "cli");
fs.mkdirSync(cliStage, { recursive: true });
for (const f of ["muse4ai.mjs", "muse4ai"]) {
  fs.writeFileSync(path.join(cliStage, f), fs.readFileSync(path.join(root, "cli", f), "utf8").replace(/\r\n/g, "\n"), { mode: 0o755 });
}
const cliVersion = /^export const VERSION = "([^"]+)";$/m.exec(fs.readFileSync(path.join(cliStage, "muse4ai.mjs"), "utf8"))?.[1];
if (cliVersion !== version) throw new Error(`cli/muse4ai.mjs says version ${cliVersion}, package.json says ${version}`);

const keep = [/^\/package\.json$/, /^\/dist(\/|$)/, /^\/resources(\/|$)/, /^\/LICENSES(\/|$)/];
const [appDir] = await packager({
  dir: root,
  name: "Muse4AI",
  // The launcher is `muse4ai`; the program it starts carries another name so the two never shadow each other.
  executableName: "muse4ai-app",
  platform: "linux",
  arch: "x64",
  out: path.join(work, "pkg"),
  overwrite: true,
  asar: true,
  prune: false,
  appVersion: version,
  appCopyright: "© 2026 Andrew Babo",
  extraResource: ["resources/icon.png", "resources/tray.png", "LICENSES/muse2api.txt", "LICENSES/VibesAI-api.txt"].map((p) => path.join(root, p)).concat(cliStage),
  ignore: (p) => p !== "" && !keep.some((re) => re.test(p.replaceAll("\\", "/"))) && !/^\/(dist|resources|LICENSES)$/.test(p),
});

// Shell files go in with LF line ends and the execute bit, whatever the checkout did to them.
const put = (from, to, mode) => fs.writeFileSync(path.join(appDir, to), fs.readFileSync(path.join(root, "linux", from), "utf8").replace(/\r\n/g, "\n"), { mode });
put("muse4ai", "muse4ai", 0o755);
put("install.sh", "install.sh", 0o755);
put("uninstall.sh", "uninstall.sh", 0o755);
put("README.txt", "README.txt", 0o644);
put("HUONG-DAN.txt", "HUONG-DAN.txt", 0o644);
for (const f of ["muse4ai", "install.sh", "uninstall.sh"]) fs.chmodSync(path.join(appDir, f), 0o755);
fs.mkdirSync(path.join(appDir, "bin"), { recursive: true });
fs.symlinkSync("../resources/cli/muse4ai", path.join(appDir, "bin", "muse4ai"));

for (const [f, exec] of [["muse4ai", true], ["muse4ai-app", true], ["chrome-sandbox", true], ["bin/muse4ai", true], ["resources/cli/muse4ai", true], ["resources/cli/muse4ai.mjs", false], ["resources/app.asar", false], ["resources/icon.png", false]]) {
  const st = fs.statSync(path.join(appDir, f));
  if (!st.isFile()) throw new Error(`The packaged app has no ${f}`);
  if (exec && !(st.mode & 0o100)) throw new Error(`${f} is not executable in the packaged app`);
}

// One top folder named like the archive; owner and group are not this build machine's.
const top = path.join(work, name);
fs.renameSync(appDir, top);
execFileSync("tar", ["--owner=0", "--group=0", "--numeric-owner", "--sort=name", "-czf", archive, "-C", work, name], { stdio: "inherit" });
const sha = createHash("sha256").update(fs.readFileSync(archive)).digest("hex");
// `sha256sum -c` reads exactly this: lower-case digest, two spaces, the file name.
fs.writeFileSync(`${archive}.sha256`, `${sha}  ${path.basename(archive)}\n`);
console.log(JSON.stringify({ archive, sha256: sha, bytes: fs.statSync(archive).size, appDir: top }, null, 2));
