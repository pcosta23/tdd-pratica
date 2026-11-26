export const somar = (a: number, b: number): number => a + b;
export const subtrair = (a: number, b: number): number => a - b;
export const multiplicar = (a: number, b: number): number => a * b;
export function dividir(a: number, b: number): number {
  if (b === 0) throw new Error("Divisão por zero");
  return a / b;
}