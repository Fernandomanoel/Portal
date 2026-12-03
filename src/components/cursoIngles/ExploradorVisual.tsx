import { useState } from "react";

import type { BlocoDoTipo } from "@/types/aulaIngles";
import { BotoesVelocidade } from "./BotoesVelocidade";
import { SvgAula } from "./SvgAula";
import estilos from "./ExploradorVisual.module.css";

/** Desenho com áreas clicáveis (partes do carro, vias da cidade): clicar numa área ou na etiqueta abre o detalhe. */
export function ExploradorVisual({ bloco }: { bloco: BlocoDoTipo<"explorador-visual"> }) {
  const { rotulos, vistas, itens } = bloco;
  const primeiro = (vista: string) => itens.find((i) => (i.vista ?? vistas[0].id) === vista)?.id ?? itens[0].id;
  const [vistaId, definirVista] = useState(vistas[0].id);
  const [selecionadoId, definirSelecionado] = useState(primeiro(vistas[0].id));
  const vista = vistas.find((v) => v.id === vistaId) ?? vistas[0];
  const daVista = itens.filter((i) => (i.vista ?? vistas[0].id) === vista.id);
  const atual = itens.find((i) => i.id === selecionadoId) ?? daVista[0];

  function trocarVista(id: string) {
    definirVista(id);
    definirSelecionado(primeiro(id));
  }

  function escolher(id: string) {
    if (daVista.some((i) => i.id === id)) definirSelecionado(id);
  }

  return (
    <div>
      <span className={estilos.etiqueta}>{bloco.cabecalho.etiqueta}</span>
      <h2 className={estilos.titulo}>{bloco.cabecalho.titulo}</h2>
      <p className={estilos.texto}>{bloco.cabecalho.texto}</p>

      {vistas.length > 1 && (
        <div className={estilos.abas} role="tablist">
          {vistas.map((v) => (
            <button key={v.id} type="button" role="tab" aria-selected={v.id === vista.id} className={estilos.aba} onClick={() => trocarVista(v.id)}>
              {v.rotulo}
            </button>
          ))}
        </div>
      )}

      <div className={estilos.colunas}>
        <div className={estilos.figura}>
          <div className={estilos.desenho} data-selecionado={atual.id}>
            <SvgAula svg={vista.svg} rotulo={vista.rotuloSvg} aoClicar={escolher} />
            <style>{`[data-selecionado="${atual.id}"] #${CSS.escape(atual.id)} { filter: drop-shadow(0 0 6px rgba(255, 30, 66, 0.85)); } [data-selecionado="${atual.id}"] #${CSS.escape(atual.id)} * { stroke: #ff1e42 !important; stroke-width: 3.6px !important; }`}</style>
          </div>
          <div className={estilos.pilulas}>
            {daVista.map((item) => (
              <button key={item.id} type="button" className={estilos.pilula} aria-pressed={item.id === atual.id} onClick={() => definirSelecionado(item.id)}>
                {item.us}
              </button>
            ))}
          </div>
        </div>

        <div className={estilos.detalhe}>
          <div className={estilos.cabeca}>
            <span className={estilos.selo}>{rotulos.vistaItem?.[atual.vista ?? vista.id] ?? vista.rotulo}</span>
            <span className={estilos.pt}>{atual.pt}</span>
          </div>
          <div className={estilos.termo}>
            <div>
              <span className={estilos.rotulo}>{rotulos.us}</span>
              <h3 className={estilos.us}>{atual.us}</h3>
            </div>
            <BotoesVelocidade texto={atual.us} normal={rotulos.normal} devagar={rotulos.devagar} />
          </div>
          {atual.uk && (
            <div className={`${estilos.termo} ${estilos.uk}`}>
              <div>
                <span className={estilos.rotulo}>{rotulos.uk}</span>
                <p className={estilos.ukTexto}>{atual.uk}</p>
              </div>
              <BotoesVelocidade texto={atual.uk} normal={rotulos.normal} devagar={rotulos.devagar} />
            </div>
          )}
          <div className={estilos.caixa}>
            <div className={estilos.caixaTopo}>
              <span className={estilos.rotulo}>{rotulos.definicao}</span>
              <BotoesVelocidade texto={atual.definicao} normal={rotulos.normal} devagar={rotulos.devagar} />
            </div>
            <p className={estilos.definicao}>{atual.definicao}</p>
          </div>
          <div className={`${estilos.caixa} ${estilos.contexto}`}>
            <div className={estilos.caixaTopo}>
              <span className={estilos.rotulo}>{rotulos.contexto}</span>
              <BotoesVelocidade texto={atual.exemplo} normal={rotulos.normal} devagar={rotulos.devagar} />
            </div>
            <p className={estilos.exemplo}>“{atual.exemplo}”</p>
          </div>
        </div>
      </div>
    </div>
  );
}
