// Lenient Kenyan plate check: KAA 123A, KBZ 456, etc.
const PLATE = /^([A-Z]{2,3})\s*(\d{3})\s*([A-Z]?)$/;

export function normalizePlate(value: string): string {
  const v = value.trim().toUpperCase();
  const m = v.match(PLATE);
  return m ? `${m[1]} ${m[2]}${m[3]}` : v;
}

export const isValidPlate = (value: string) => PLATE.test(value.trim().toUpperCase());
