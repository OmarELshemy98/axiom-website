// scripts/install-vscode-extensions.js
import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Recreate __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Detect VS Code CLI (Stable, Insiders, or VSCodium)
function detectVSCodeCLI() {
  const candidates = ["code", "code-insiders", "codium"];
  for (const cli of candidates) {
    try {
      execSync(`${cli} --version`, { stdio: "ignore" });
      return cli; // Found working CLI
    } catch {
      // Not found, try next
    }
  }
  throw new Error(
    "❌ No VS Code CLI found. Make sure 'code' or 'code-insiders' is installed in PATH.",
  );
}
const vscodeCLI = detectVSCodeCLI();
const extensionsFile = path.join(__dirname, "..", ".vscode", "extensions.json");

if (fs.existsSync(extensionsFile)) {
  const data = JSON.parse(fs.readFileSync(extensionsFile, "utf-8"));

  if (data.recommendations && data.recommendations.length > 0) {
    console.log("📦 Installing recommended VS Code extensions...");

    data.recommendations.forEach((ext) => {
      try {
        console.log(`➡️ Installing ${ext}`);
        execSync(`${vscodeCLI} --install-extension ${ext} --force`, {
          stdio: "inherit",
        });
      } catch (error) {
        console.error(`⚠️ Failed to install ${ext}:`, error.message);
      }
    });

    console.log("✅ Extensions installation complete.");
  } else {
    console.log("ℹ️ No extensions found in .vscode/extensions.json");
  }
} else {
  console.log("⚠️ .vscode/extensions.json not found.");
}
