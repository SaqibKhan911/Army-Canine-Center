/**
 * FoobarDigital — K9 HMS License Key Generator
 * =============================================
 * PRIVATE — Do not share this file with anyone.
 *
 * Usage:
 *   node scripts/generate-license.mjs [clientName]
 *
 * Example:
 *   node scripts/generate-license.mjs "Army K9 Unit Rawalpindi"
 */

import { createHmac, randomBytes } from "crypto";

const SECRET = "FBHMS2025#kZ9m";

function generateKey(clientName) {
  const timestamp = Date.now().toString(36).toUpperCase().slice(-4);
  const rand = randomBytes(3).toString("hex").toUpperCase();
  const payload = (timestamp + rand).slice(0, 10).padEnd(10, "0");

  const hmac = createHmac("sha256", SECRET)
    .update(payload)
    .digest("hex")
    .toUpperCase();

  const checksum = hmac.slice(0, 5);
  const key = `FBHMS-${payload.slice(0, 5)}-${payload.slice(5, 10)}-${checksum}`;

  return { key, payload, clientName };
}

const clientName = process.argv[2] || "Client";
const result = generateKey(clientName);

console.log("\n================================================");
console.log("  FoobarDigital — K9 HMS License Key");
console.log("================================================");
console.log(`  Client  : ${result.clientName}`);
console.log(`  Key     : ${result.key}`);
console.log(`  Date    : ${new Date().toLocaleDateString("en-PK")}`);
console.log("================================================");
console.log("\nSend this key to the client.");
console.log("Keep a record of it for your reference.\n");
