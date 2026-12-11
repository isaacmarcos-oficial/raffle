import { randomInt } from "node:crypto"

// Generate an 8-character bearer code using cryptographically secure randomness.
export function generateCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  let code = ""
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(randomInt(chars.length))
  }
  return code
}