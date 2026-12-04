import { LACUNA } from "@/types/quiz";

/** Quebra uma opção como «to, on» ou «never / always» nas palavras de cada lacuna; null se não bater com o número de lacunas. */
export function palavrasDaOpcao(opcao: string, lacunas: number): string[] | null {
  if (lacunas <= 0) return null;
  if (lacunas === 1) return [opcao];
  const partes = opcao.split(/,\s+|\s\/\s/).map((p) => p.trim());
  return partes.length === lacunas ? partes : null;
}

/** Pedaços do enunciado: texto solto ou a palavra escolhida no lugar da lacuna (`vazia` = ainda sem escolha). */
export type PedacoFrase = { texto: string } | { lacuna: string | null };

export function pedacosDaFrase(enunciado: string, opcao: string | null): PedacoFrase[] {
  const textos = enunciado.split(LACUNA);
  const lacunas = textos.length - 1;
  const palavras = opcao === null ? null : palavrasDaOpcao(opcao, lacunas);
  const saida: PedacoFrase[] = [];
  textos.forEach((texto, i) => {
    if (texto) saida.push({ texto });
    if (i < lacunas) saida.push({ lacuna: palavras ? palavras[i] : null });
  });
  return saida;
}

/** Pontos como o professor lê: 7,14 · 5 · 2,5 */
export const formatarPontos = (valor: number) => valor.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
