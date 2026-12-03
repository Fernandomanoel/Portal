import type { BlocoDoTipo } from "@/types/aulaIngles";
import { BotaoFala } from "./BotaoFala";
import estilos from "./VariacaoUkUs.module.css";

/** Cartões que comparam a palavra britânica com a americana: uma linha para cada, com o seu botão de som. */
export function VariacaoUkUs({ bloco }: { bloco: BlocoDoTipo<"variacao-uk-us"> }) {
  return (
    <ul className={estilos.grade}>
      {bloco.itens.map((item) => (
        <li key={item.uk.texto} className={estilos.cartao}>
          <span className={estilos.pt}>{item.pt}</span>
          {[
            { rotulo: bloco.rotuloUk, falado: item.uk },
            { rotulo: bloco.rotuloUs, falado: item.us },
          ].map(({ rotulo, falado }) => (
            <div key={rotulo} className={estilos.linha}>
              <span className={estilos.pais}>{rotulo}</span>
              <strong className={estilos.palavra}>{falado.texto}</strong>
              <BotaoFala texto={falado.fala} rotulo={bloco.rotuloOuvir} descricao={`${bloco.rotuloOuvir} ${falado.texto} (${rotulo})`} />
            </div>
          ))}
        </li>
      ))}
    </ul>
  );
}
