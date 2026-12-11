import { randomInt } from "node:crypto";

// No 0/O/1/I/L: students read these off a projector. 31^6 ≈ 887M combinations.
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export const JOIN_CODE_LENGTH = 6;

export function generateJoinCode(length = JOIN_CODE_LENGTH): string {
  let out = "";
  for (let i = 0; i < length; i++) out += ALPHABET[randomInt(ALPHABET.length)];
  return out;
}

// What the user typed -> canonical form ("  ab3k9q " -> "AB3K9Q").
export function normalizeJoinCode(input: string): string {
  return input.trim().toUpperCase();
}
