"use client";

// An opaque device id, kept in a cookie so the server can count anonymous usage
// without asking anyone to sign up. It carries no personal data.
const COOKIE = "pf_did";
const YEAR = 60 * 60 * 24 * 365;

function makeId(): string {
  const bytes = new Uint8Array(16);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function deviceId(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.split("; ").find((row) => row.startsWith(`${COOKIE}=`));
  const existing = match?.split("=")[1];
  if (existing && existing.length >= 8) return existing;
  const id = makeId();
  document.cookie = `${COOKIE}=${id}; path=/; max-age=${YEAR}; SameSite=Lax`;
  return id;
}
