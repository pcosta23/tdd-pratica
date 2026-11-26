function percentualDesconto(valor: number): number {
  if (valor >= 200) return 20;
  if (valor >= 100) return 10;
  return 0;
}

export function calcularValorFinal(valor: number): number {
  const final = (valor * (100 - percentualDesconto(valor))) / 100;
  return Math.round(final * 100) / 100;
}