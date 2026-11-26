import { describe, it, expect } from "vitest";
import { somar, subtrair, multiplicar, dividir } from "./calculadora";

describe("calculadora", () => {
  it("soma 3 e 5 = 8", () => expect(somar(3, 5)).toBe(8));
  it("subtrai 10 e 4 = 6", () => expect(subtrair(10, 4)).toBe(6));
  it("multiplica 4 e 3 = 12", () => expect(multiplicar(4, 3)).toBe(12));
  it("divide 10 por 2 = 5", () => expect(dividir(10, 2)).toBe(5));
  it("divisão por zero lança erro", () =>
    expect(() => dividir(10, 0)).toThrow("Divisão por zero"));
});