import { describe, it, expect } from "vitest";
import { calcularFrete } from "./frete";

describe("frete", () => {
  it.each([
    [50, 20],
    [99.99, 20],
    [100, 10],
    [199.99, 10],
    [200, 0],
  ])("R$ %d → frete R$ %d", (compra, frete) => {
    expect(calcularFrete(compra)).toBe(frete);
  });
});