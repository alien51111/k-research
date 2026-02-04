#!/usr/bin/env node

/**
 * Generate a secure PAYLOAD_SECRET for your Kapita Research deployment
 *
 * Usage: node scripts/generate-secret.js
 */

import crypto from "crypto";

function generateSecureSecret(length = 32) {
  return crypto.randomBytes(length).toString("base64");
}

const secret = generateSecureSecret();

console.log("Generated PAYLOAD_SECRET:");
console.log(secret);
console.log("\nAdd this to your environment variables:");
console.log(`PAYLOAD_SECRET=${secret}`);
console.log(
  "\n⚠️  Keep this secret secure and never commit it to version control!"
);
