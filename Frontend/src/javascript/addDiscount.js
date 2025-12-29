// Validate discount between 1 and 100
export function validateDiscount(value) {
  const num = Number(value);

  if (isNaN(num)) return 0; // Not a number → set to 0
  if (num < 1) return 0; // Less than 1 → set to 1
  if (num > 100) return 100; // Greater than 100 → set to 100
  return num; // Valid number → keep it
}
