import type { TemaProva } from "@/types/quiz";

/**
 * Fundo da prova escrita: degradê pastel com formas suaves por cima (riscos de luz, bolhas, ondas ou uma malha),
 * no estilo dos fundos azul-lilás de sites. As camadas de cima ficam translúcidas para o degradê aparecer.
 */
export function fundoDoTema(tema: TemaProva): string {
  const luz = "rgba(255, 255, 255, 0.42)";
  const sombra = "rgba(255, 255, 255, 0.16)";
  const formas: Record<TemaProva["forma"], string[]> = {
    riscos: [
      `linear-gradient(118deg, transparent 0 22%, ${luz} 22.2% 22.7%, transparent 22.9% 31%, ${sombra} 31.2% 31.5%, transparent 31.7% 100%)`,
      `linear-gradient(118deg, transparent 0 58%, ${sombra} 58.2% 59.6%, transparent 59.8% 66%, ${luz} 66.2% 66.6%, transparent 66.8% 100%)`,
    ],
    bolhas: [
      `radial-gradient(42rem 42rem at 8% 12%, ${luz}, transparent 62%)`,
      `radial-gradient(34rem 34rem at 92% 78%, ${sombra}, transparent 64%)`,
      `radial-gradient(22rem 22rem at 70% 8%, ${sombra}, transparent 66%)`,
    ],
    ondas: [
      `radial-gradient(120% 60% at 0% 100%, ${luz}, transparent 60%)`,
      `radial-gradient(90% 50% at 100% 0%, ${sombra}, transparent 62%)`,
    ],
    malha: [
      `repeating-linear-gradient(0deg, transparent 0 46px, ${sombra} 46px 47px)`,
      `repeating-linear-gradient(90deg, transparent 0 46px, ${sombra} 46px 47px)`,
      `radial-gradient(40rem 30rem at 85% 10%, ${luz}, transparent 65%)`,
    ],
  };
  return [...formas[tema.forma], `linear-gradient(${tema.angulo}deg, ${tema.de}, ${tema.para})`].join(", ");
}
