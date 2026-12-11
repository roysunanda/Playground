import { describe, expect, it } from "vitest";
import { addTax, applyDiscount, formatPrice, totalFor } from "../src/price";
describe("applyDiscount", () => {
    it("takes 10 percent off", () => {
        expect(applyDiscount(1000, 10)).toBe(900);
    });
    it("rounds to whole cents", () => {
        expect(applyDiscount(999, 50)).toBe(500);
    });
    it("keeps the price for 0 percent", () => {
        expect(applyDiscount(1234, 0)).toBe(1234);
    });
    it("refuses a percent outside 0 to 100", () => {
        expect(() => applyDiscount(1000, 101)).toThrow(RangeError);
        expect(() => applyDiscount(1000, -5)).toThrow("percent must be 0 to 100");
    });
});
describe("addTax and formatPrice", () => {
    it("adds 20 percent tax", () => {
        expect(addTax(900, 0.2)).toBe(1080);
    });
    it("formats cents as dollars", () => {
        expect(formatPrice(1080)).toBe("$10.80");
        expect(formatPrice(5)).toBe("$0.05");
    });
});
describe("totalFor", () => {
    it("adds every line, then the discount, then the tax", () => {
        const cart = [
            {
                priceCents: 1000,
                qty: 2,
            },
            {
                priceCents: 250,
                qty: 4,
            },
        ];
        // 3000, minus 10 percent is 2700, plus 20 percent tax is 3240
        expect(totalFor(cart, 10, 0.2)).toBe(3240);
    });
    it("is 0 for an empty cart", () => {
        expect(totalFor([], 10, 0.2)).toBe(0);
    });
});
