// Prices are whole cents, so 1000 means $10.00.

export type CartItem = {
  priceCents: number;
  qty: number;
};

export function applyDiscount(priceCents: number, percent: number): number {
  if (percent < 0 || percent > 100) {
    throw new RangeError("percent must be 0 to 100");
  }
  return Math.round((priceCents * (100 - percent)) / 100);
}

export function addTax(priceCents: number, taxRate: number): number {
  return Math.round(priceCents + priceCents * taxRate);
}

export function formatPrice(priceCents: number): string {
  return "$" + (priceCents / 100).toFixed(2);
}

export function totalFor(
  items: CartItem[],
  percent: number,
  taxRate: number,
): number {
  let sum = 0;
  for (const item of items) {
    // The old code read `item.price`, which does not exist, so every total was NaN.
    sum = sum + item.priceCents * item.qty;
  }
  return addTax(applyDiscount(sum, percent), taxRate);
}
