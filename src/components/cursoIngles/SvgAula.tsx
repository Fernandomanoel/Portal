import { useMemo } from "react";

import { limparSvg } from "@/lib/svgSeguro";

interface Props {
  svg: string;
  rotulo: string;
  className?: string;
  /** Chamado com o `id` do elemento clicado (a área clicável mais próxima que tenha `id`). */
  aoClicar?: (id: string) => void;
}

/** Desenho em SVG vindo de dado, já limpo (ver `limparSvg`). Decorativo, a menos que receba `aoClicar`. */
export function SvgAula({ svg, rotulo, className, aoClicar }: Props) {
  const html = useMemo(() => limparSvg(svg), [svg]);
  return (
    <div
      className={className}
      role="img"
      aria-label={rotulo}
      dangerouslySetInnerHTML={{ __html: html }}
      onClick={
        aoClicar
          ? (evento) => {
              const alvo = (evento.target as Element).closest("[id]");
              if (alvo && alvo.id) aoClicar(alvo.id);
            }
          : undefined
      }
    />
  );
}
