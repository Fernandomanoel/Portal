import { useState } from "react";

import type { BlocoDoTipo } from "@/types/aulaIngles";
import { BotaoFala } from "./BotaoFala";
import { Rico } from "./Rico";
import estilos from "./CasosEscrita.module.css";

const escapar = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const contem = (texto: string, termo: string) => new RegExp(`\\b${escapar(termo)}\\b`, "i").test(texto);

/** Escrita livre com quatro critérios (tamanho, vocabulário, gramática, conector) que liberam a resposta modelo. */
export function EscritaCriterios({ bloco }: { bloco: BlocoDoTipo<"escrita-criterios"> }) {
  const [texto, definirTexto] = useState("");
  const [modeloAberto, definirModeloAberto] = useState(false);
  const { rotulos } = bloco;

  const bruto = texto.trim();
  const palavras = bruto ? bruto.split(/\s+/).filter(Boolean).length : 0;
  const termos = bloco.vocabulario.filter((t) => contem(bruto, t)).length;
  const temShould = /\b(should|shouldn't|should not)\b/i.test(bruto);
  const temWhich = /\bwhich\b/i.test(bruto);
  const temConector = bloco.conectores.some((c) => contem(bruto, c));

  const criterios = [
    { chave: "palavras", ok: palavras >= bloco.minimoPalavras, rotulo: rotulos.criterio1, estado: `${palavras} / ${bloco.minimoPalavras}` },
    { chave: "vocabulario", ok: termos >= bloco.minimoTermos, rotulo: rotulos.criterio2, estado: `${termos} / ${bloco.minimoTermos}` },
    {
      chave: "gramatica",
      ok: temShould && temWhich,
      rotulo: rotulos.criterio3,
      estado: `should: ${temShould ? rotulos.concluido : rotulos.pendente} | which: ${temWhich ? rotulos.concluido : rotulos.pendente}`,
    },
    { chave: "conector", ok: temConector, rotulo: rotulos.criterio4, estado: temConector ? rotulos.concluido : rotulos.pendente },
  ];
  const tudo = criterios.every((c) => c.ok);

  return (
    <div>
      <div className={estilos.painel}>
        <span className={estilos.etiqueta}>{bloco.cabecalho.etiqueta}</span>
        <h2 className={estilos.perguntasTitulo}>{bloco.cabecalho.titulo}</h2>
        <p className={estilos.citacao}>
          <Rico texto={bloco.instrucao} />
        </p>
        <div className={estilos.perguntas}>
          <ul>
            {bloco.perguntas.map((p) => (
              <li key={p}>
                <Rico texto={p} />
              </li>
            ))}
          </ul>
        </div>

        <div className={estilos.campoTopo}>
          <label htmlFor="escrita-criterios" className={estilos.campoRotulo}>
            {rotulos.palavrasAlvo} {bloco.exibir.join(", ")}
          </label>
          <span className={estilos.contagem}>{palavras}</span>
        </div>
        <textarea id="escrita-criterios" className={estilos.campo} rows={7} placeholder={bloco.placeholder} value={texto} onChange={(e) => definirTexto(e.target.value)} />

        <ul className={estilos.criterios}>
          {criterios.map((c) => (
            <li key={c.chave} className={estilos.criterio} data-ok={c.ok ? "sim" : "nao"}>
              {c.rotulo} — {c.estado}
            </li>
          ))}
        </ul>

        <button type="button" className={estilos.modeloBotao} disabled={!tudo} onClick={() => definirModeloAberto(true)}>
          {rotulos.botao}
        </button>
        <p className={estilos.contagem}>{tudo ? rotulos.liberado : rotulos.trava}</p>

        {modeloAberto && tudo && (
          <div className={estilos.modelo}>
            <div className={estilos.modeloTopo}>
              <span className={estilos.modeloRotulo}>{bloco.modelo.rotulo}</span>
              <BotaoFala texto={bloco.modelo.fala} rotulo={bloco.modelo.rotuloOuvir} />
            </div>
            <p className={estilos.modeloTexto}>
              <Rico texto={bloco.modelo.texto} />
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
