import { writeFileSync, mkdirSync } from "fs";
import { createCanvas } from "canvas";

const sizes = [192, 512];
mkdirSync("public/icons", { recursive: true });

for (const size of sizes) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");

  // Background
  ctx.fillStyle = "#0a0f1e";
  ctx.fillRect(0, 0, size, size);

  // Rounded rect clip
  const r = size * 0.2;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(size - r, 0);
  ctx.quadraticCurveTo(size, 0, size, r);
  ctx.lineTo(size, size - r);
  ctx.quadraticCurveTo(size, size, size - r, size);
  ctx.lineTo(r, size);
  ctx.quadraticCurveTo(0, size, 0, size - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();
  ctx.clip();

  // Gradient background
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, "#0a0f1e");
  grad.addColorStop(1, "#1a2340");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Orange circle accent
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.42, size * 0.28, 0, Math.PI * 2);
  ctx.fillStyle = "#FF3C00";
  ctx.fill();

  // K9 text
  ctx.fillStyle = "#ffffff";
  ctx.font = `bold ${size * 0.22}px Arial`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("K9", size * 0.5, size * 0.42);

  // HMS text below
  ctx.fillStyle = "#FF3C00";
  ctx.font = `bold ${size * 0.1}px Arial`;
  ctx.fillText("HMS", size * 0.5, size * 0.75);

  writeFileSync(`public/icons/icon-${size}.png`, canvas.toBuffer("image/png"));
  console.log(`Created icon-${size}.png`);
}
