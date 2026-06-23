const _s = ["FB", "HM", "S2", "02", "5#", "kZ", "9m"].join("");

async function _hmac(payload: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw", enc.encode(_s),
    { name: "HMAC", hash: "SHA-256" },
    false, ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return Array.from(new Uint8Array(sig))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

export const LICENSE_KEY = "hms_lic_v1";

export async function validateLicense(key: string): Promise<boolean> {
  try {
    const clean = key.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (clean.length !== 20) return false;
    if (!clean.startsWith("FBHMS")) return false;

    const payload = clean.slice(5, 15);
    const checksum = clean.slice(15, 20);

    const hash = await _hmac(payload);
    return hash.slice(0, 5) === checksum;
  } catch {
    return false;
  }
}

export function getStoredLicense(): string | null {
  return localStorage.getItem(LICENSE_KEY);
}

export function storeLicense(key: string): void {
  localStorage.setItem(LICENSE_KEY, key);
}

export function clearLicense(): void {
  localStorage.removeItem(LICENSE_KEY);
}
