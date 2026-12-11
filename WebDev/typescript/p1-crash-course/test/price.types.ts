// Type checks. `tsc` reads this file, vitest does not run it.
// Each `@ts-expect-error` line MUST be an error, or tsc fails.
import { expectTypeOf } from "vitest";
import {
  addTax,
  applyDiscount,
  formatPrice,
  totalFor,
  type CartItem,
} from "../src/price";

expectTypeOf(applyDiscount).toEqualTypeOf<
  (priceCents: number, percent: number) => number
>();
expectTypeOf(addTax).toEqualTypeOf<
  (priceCents: number, taxRate: number) => number
>();
expectTypeOf(formatPrice).toEqualTypeOf<(priceCents: number) => string>();
expectTypeOf(totalFor).toEqualTypeOf<
  (items: CartItem[], percent: number, taxRate: number) => number
>();

// A value from a form field is a string. It must not slip in.
// @ts-expect-error a string is not a price in cents
applyDiscount("1000", 10);

// @ts-expect-error a cart line needs priceCents, not price
totalFor(
  [
    {
      price: 1000,
      qty: 1,
    },
  ],
  0,
  0,
);
