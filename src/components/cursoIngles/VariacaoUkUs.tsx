import type { BlocoDoTipo } from "@/types/aulaIngles";
import { BotaoFala } from "./BotaoFala";
import estilos from "./VariacaoUkUs.module.css";

/** Cartões que comparam a palavra britânica com a americana, cada uma com o seu botão de som. */
export function VariacaoUkUs({ bloco }: { bloco: BlocoDoTipo<"variacao-uk-us"> }) {
  return (
    <ul className={estilos.grade}>
      {bloco.itens.map((item) => (
        <li key={item.uk.texto} className={estilos.cartao}>
          <div>
            <span className={estilos.pt}>{item.pt}</span>
            <p className={estilos.par}>
              <span className={estilos.pais}>{bloco.rotuloUk}</span> <strong>{item.uk.texto}</strong> <span className={estilos.vs}>vs</span>{" "}
              <span className={estilos.pais}>{bloco.rotuloUs}</span> <strong>{item.us.texto}</strong>
            </p>
          </div>
          <div className={estilos.botoes}>
            <BotaoFala texto={item.uk.fala} rotulo={bloco.rotuloUk} descricao={`${bloco.rotuloOuvir} ${item.uk.texto}`} />
            <BotaoFala texto={item.us.fala} rotulo={bloco.rotuloUs} descricao={`${bloco.rotuloOuvir} ${item.us.texto}`} />
          </div>
        </li>
      ))}
    </ul>
  );
}
