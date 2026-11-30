import { useState } from "react";

import type { BlocoDoTipo } from "@/types/aulaIngles";
import { BotoesVelocidade } from "./BotoesVelocidade";
import { SvgAula } from "./SvgAula";
import estilos from "./PlacasTransito.module.css";

type Modo = "explorar" | "teste";

/** Placas de trânsito em dois modos: explorar cada placa (com som) ou testar os reflexos de motorista. */
export function PlacasTransito({ bloco }: { bloco: BlocoDoTipo<"placas-transito"> }) {
  const { rotulos, placas, teste } = bloco;
  const [modo, definirModo] = useState<Modo>("explorar");
  const [selecionadaId, definirSelecionada] = useState(placas[0].id);
  const [indice, definirIndice] = useState(0);
  const [pontos, definirPontos] = useState(0);
  const [resposta, definirResposta] = useState<number | null>(null);
  const placa = placas.find((p) => p.id === selecionadaId) ?? placas[0];
  const questao = teste[indice];
  const placaDaQuestao = questao ? placas.find((p) => p.id === questao.placa) : undefined;

  function responder(i: number) {
    if (resposta !== null || !questao) return;
    definirResposta(i);
    if (i === questao.correta) definirPontos((p) => p + 1);
  }

  function recomecar() {
    definirIndice(0);
    definirPontos(0);
    definirResposta(null);
  }

  return (
    <div>
      <span className={estilos.etiqueta}>{bloco.cabecalho.etiqueta}</span>
      <h2 className={estilos.titulo}>{bloco.cabecalho.titulo}</h2>
      <p className={estilos.texto}>{bloco.cabecalho.texto}</p>

      <div className={estilos.abas} role="tablist">
        {(["explorar", "teste"] as const).map((m) => (
          <button key={m} type="button" role="tab" aria-selected={modo === m} className={estilos.aba} onClick={() => definirModo(m)}>
            {m === "explorar" ? rotulos.modoExplorar : rotulos.modoTeste}
          </button>
        ))}
      </div>

      {modo === "explorar" ? (
        <div className={estilos.colunas}>
          <ul className={estilos.grade}>
            {placas.map((p) => (
              <li key={p.id}>
                <button type="button" className={estilos.cartaoPlaca} aria-pressed={p.id === placa.id} onClick={() => definirSelecionada(p.id)}>
                  <SvgAula svg={p.svg} rotulo="" className={estilos.miniatura} />
                  <span className={estilos.nome}>{p.us}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className={estilos.detalhe}>
            <div className={estilos.cabeca}>
              <span className={estilos.selo}>{placa.categoria}</span>
              <span className={estilos.pt}>{placa.pt}</span>
            </div>
            <div className={estilos.termo}>
              <SvgAula svg={placa.svg} rotulo={placa.us} className={estilos.grande} />
              <div>
                <span className={estilos.rotulo}>{rotulos.us}</span>
                <h3 className={estilos.us}>{placa.us}</h3>
                <BotoesVelocidade texto={placa.us} normal={rotulos.normal} devagar={rotulos.devagar} />
              </div>
            </div>
            {placa.uk && (
              <div className={`${estilos.linha} ${estilos.uk}`}>
                <div>
                  <span className={estilos.rotulo}>{rotulos.uk}</span>
                  <p className={estilos.ukTexto}>{placa.uk}</p>
                </div>
                <BotoesVelocidade texto={placa.uk} normal={rotulos.normal} devagar={rotulos.devagar} />
              </div>
            )}
            <div className={estilos.caixa}>
              <div className={estilos.linha}>
                <span className={estilos.rotulo}>{rotulos.definicao}</span>
                <BotoesVelocidade texto={placa.definicao} normal={rotulos.normal} devagar={rotulos.devagar} />
              </div>
              <p className={estilos.corpo}>{placa.definicao}</p>
            </div>
            <div className={`${estilos.caixa} ${estilos.acao}`}>
              <div className={estilos.linha}>
                <span className={estilos.rotulo}>{rotulos.acao}</span>
                <BotoesVelocidade texto={placa.acao} normal={rotulos.normal} devagar={rotulos.devagar} />
              </div>
              <p className={`${estilos.corpo} ${estilos.italico}`}>“{placa.acao}”</p>
            </div>
          </div>
        </div>
      ) : questao && placaDaQuestao ? (
        <div className={estilos.teste}>
          <div className={estilos.linha}>
            <span className={estilos.rotulo}>
              {rotulos.questaoDe.replace("{n}", String(indice + 1)).replace("{total}", String(teste.length))}
            </span>
            <span className={estilos.rotulo}>
              {rotulos.pontos} {pontos} / {teste.length}
            </span>
          </div>
          <div className={estilos.pergunta}>
            <SvgAula svg={placaDaQuestao.svg} rotulo={placaDaQuestao.us} className={estilos.grande} />
            <div>
              <span className={estilos.rotulo}>{rotulos.situacao}</span>
              <h3 className={estilos.us}>{questao.situacao}</h3>
            </div>
          </div>
          <div className={estilos.opcoes}>
            {questao.opcoes.map((opcao, i) => (
              <button
                key={opcao}
                type="button"
                className={estilos.opcao}
                disabled={resposta !== null}
                data-estado={resposta === null ? "neutro" : i === questao.correta ? "ok" : i === resposta ? "erro" : "neutro"}
                onClick={() => responder(i)}
              >
                {opcao}
              </button>
            ))}
          </div>
          {resposta !== null && (
            <div className={estilos.retorno} role="status">
              <p className={estilos.corpo}>{questao.explicacao}</p>
              <button type="button" className={estilos.proxima} onClick={() => (definirIndice(indice + 1), definirResposta(null))}>
                {indice + 1 < teste.length ? "→" : rotulos.fimTitulo}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className={estilos.teste}>
          <h3 className={estilos.us}>{rotulos.fimTitulo}</h3>
          <p className={estilos.corpo}>
            {rotulos.fimPontos} {pontos} / {teste.length}
          </p>
          <p className={estilos.corpo}>{rotulos.fimTexto}</p>
          <button type="button" className={estilos.proxima} onClick={recomecar}>
            {rotulos.recomecar}
          </button>
        </div>
      )}
    </div>
  );
}
