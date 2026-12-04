import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, "dist");
const TOTAL_FRAMES = 96;

function assertExists(relPath) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required file: ${relPath}`);
  }
  const stats = fs.statSync(fullPath);
  if (stats.isFile() && stats.size === 0) {
    throw new Error(`File is empty: ${relPath}`);
  }
  return fullPath;
}

function validateInlineScripts(htmlContent) {
  const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  let scriptIndex = 0;

  while ((match = scriptRegex.exec(htmlContent)) !== null) {
    const code = match[1].trim();
    if (!code) continue;
    scriptIndex++;
    // Compile-check inline JavaScript to catch syntax errors without running DOM APIs
    new vm.Script(code, { filename: `index.html#script-${scriptIndex}` });
  }

  if (scriptIndex === 0) {
    throw new Error("No inline script found in index.html");
  }
}

function main() {
  const indexPath = assertExists("index.html");
  const verificationPath = assertExists("google4491817b1b2926be.html");

  const html = fs.readFileSync(indexPath, "utf8");
  validateInlineScripts(html);

  const framesSrcDir = path.join(ROOT, "frames");
  if (!fs.existsSync(framesSrcDir)) {
    throw new Error("Missing required directory: frames/");
  }

  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const frameName = `frame_${String(i).padStart(4, "0")}.jpg`;
    assertExists(path.join("frames", frameName));
  }

  // Prepare clean static output directory
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });

  fs.copyFileSync(indexPath, path.join(DIST_DIR, "index.html"));
  fs.copyFileSync(
    verificationPath,
    path.join(DIST_DIR, "google4491817b1b2926be.html")
  );
  fs.cpSync(framesSrcDir, path.join(DIST_DIR, "frames"), { recursive: true });

  console.log(
    `Build succeeded: validated index.html, google4491817b1b2926be.html, and ${TOTAL_FRAMES} animation frames -> dist/`
  );
}

main();
