import { mkdirSync, existsSync, copyFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Handle __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

try {
  const baseDir = path.resolve(__dirname, "..");
  const srcDir = path.join(baseDir, "dist");
  const destDir = path.join(baseDir, "../vue-dashboard/public/react-builder");

  console.log("🛠 Source directory:", srcDir);
  console.log("🛠 Destination directory:", destDir);

  if (!existsSync(srcDir)) {
    console.error("❌ dist folder not found. Did Vite build fail?");
    process.exit(1);
  }

  if (!existsSync(destDir)) {
    mkdirSync(destDir, { recursive: true });
    console.log("📁 Created destination directory");
  }

  const files = [
    ["page-builder.umd.js", "page-builder.umd.js"],
    ["react-builder.css", "react-builder.css"],
    ["react-builder.css", "page-builder.css"],
  ];

  for (const [srcFile, destFile] of files) {
    const srcPath = path.join(srcDir, srcFile);
    const destPath = path.join(destDir, destFile);

    if (!existsSync(srcPath)) {
      console.error(`❌ Source file not found: ${srcPath}`);
      process.exit(1);
    }

    copyFileSync(srcPath, destPath);
    console.log(`✅ Copied ${srcFile} → ${destFile}`);
  }

  console.log("🎉 All files copied successfully.");
} catch (err) {
  console.error("❌ Error during copy:", err.message);
  process.exit(1);
}
