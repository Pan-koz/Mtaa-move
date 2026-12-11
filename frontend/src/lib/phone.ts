// Accepts 0712345678, 0112345678, 712345678, 254712345678, +254 712 345 678
const KE_PHONE = /^(?:\+?254|0)?([17]\d{8})$/;

const clean = (v: string) => v.replace(/[\s-]/g, "");

export function isKenyanPhone(value: string): boolean {
  return KE_PHONE.test(clean(value));
}

/** Normalises to +2547XXXXXXXX. Check what format your backend expects. */
export function normalizeKenyanPhone(value: string): string {
  const m = clean(value).match(KE_PHONE);
  return m ? `+254${m[1]}` : value;
}