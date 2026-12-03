import { useState } from "react";

import type { BlocoDoTipo } from "@/types/aulaIngles";
import { BotoesVelocidade } from "./BotoesVelocidade";
import { SvgAula } from "./SvgAula";
import estilos from "./VeiculosEstrada.module.css";

type Modo = "garagem" | "cenarios";

/** Garagem de veículos (com filtros e som) e cenas de estrada com escolha segura ou arriscada. */
export function VeiculosEstrada({ bloco }: { bloco: BlocoDoTipo<"veiculos-estrada"> }) {
  const { rotulos, veiculos, filtros, cenarios } = bloco;
  const [modo, definirModo] = useState<Modo>("garagem");
  const [filtro, definirFiltro] = useState(filtros[0].id);
  const [selecionadoId, definirSelecionado] = useState(veiculos[0].id);
  const [cenaIndice, definirCenaIndice] = useState(0);
  const [escolha, definirEscolha] = useState<number | null>(null);

  const visiveis = veiculos.filter((v) => filtro === "all" || (filtro === "bbc" ? v.podcast : v.categoria === filtro));
  const veiculo = visiveis.find((v) => v.id === selecionadoId) ?? visiveis[0];
  const cena = cenarios[cenaIndice];
  const estado = escolha === null ? "neutro" : escolha === cena.correta ? "seguro" : "arriscado";

  function irParaCena(i: number) {
    if (i < 0 || i >= cenarios.length) return;
    definirCenaIndice(i);
    definirEscolha(null);
  }

  return (
    <div>
      <span className={estilos.etiqueta}>{bloco.cabecalho.etiqueta}</span>
      <h2 className={estilos.titulo}>{bloco.cabecalho.titulo}</h2>
      <p className={estilos.texto}>{bloco.cabecalho.texto}</p>

      <div className={estilos.abas} role="tablist">
        {(["garagem", "cenarios"] as const).map((m) => (
          <button key={m} type="button" role="tab" aria-selected={modo === m} className={estilos.aba} onClick={() => definirModo(m)}>
            {m === "garagem" ? rotulos.modoGaragem : rotulos.modoCenarios}
          </button>
        ))}
      </div>

      {modo === "garagem" && veiculo ? (
        <div>
          <div className={estilos.filtros}>
            {filtros.map((f) => (
              <button key={f.id} type="button" className={estilos.filtro} aria-pressed={filtro === f.id} onClick={() => definirFiltro(f.id)}>
                {f.rotulo}
              </button>
            ))}
          </div>
          <div className={estilos.colunas}>
            <ul className={estilos.grade}>
              {visiveis.map((v) => (
                <li key={v.id}>
                  <button type="button" className={estilos.cartaoVeiculo} aria-pressed={v.id === veiculo.id} onClick={() => definirSelecionado(v.id)}>
                    {v.podcast && <span className={estilos.podcast}>{rotulos.podcast}</span>}
                    <SvgAula svg={v.svg} rotulo="" className={estilos.miniatura} />
                    <span className={estilos.nome}>{v.us}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className={estilos.detalhe}>
              <div className={estilos.cabeca}>
                <span className={estilos.selo}>{veiculo.rotuloCategoria}</span>
                <span className={estilos.pt}>{veiculo.pt}</span>
              </div>
              <div className={estilos.termo}>
                <SvgAula svg={veiculo.svg} rotulo={veiculo.us} className={estilos.grande} />
                <div>
                  <span className={estilos.rotulo}>{rotulos.us}</span>
                  <h3 className={estilos.us}>{veiculo.us}</h3>
                  <BotoesVelocidade texto={veiculo.us} normal={rotulos.normal} devagar={rotulos.devagar} />
                </div>
              </div>
              {veiculo.uk && (
                <div className={`${estilos.linha} ${estilos.uk}`}>
                  <div>
                    <span className={estilos.rotulo}>{rotulos.uk}</span>
                    <p className={estilos.ukTexto}>{veiculo.uk}</p>
                  </div>
                  <BotoesVelocidade texto={veiculo.uk} normal={rotulos.normal} devagar={rotulos.devagar} />
                </div>
              )}
              <div className={estilos.caixa}>
                <div className={estilos.linha}>
                  <span className={estilos.rotulo}>{rotulos.definicao}</span>
                  <BotoesVelocidade texto={veiculo.definicao} normal={rotulos.normal} devagar={rotulos.devagar} />
                </div>
                <p className={estilos.corpo}>{veiculo.definicao}</p>
              </div>
              <div className={`${estilos.caixa} ${estilos.contexto}`}>
                <div className={estilos.linha}>
                  <span className={estilos.rotulo}>{rotulos.contexto}</span>
                  <BotoesVelocidade texto={veiculo.exemplo} normal={rotulos.normal} devagar={rotulos.devagar} />
                </div>
                <p className={`${estilos.corpo} ${estilos.italico}`}>“{veiculo.exemplo}”</p>
              </div>
            </div>
          </div>
        </div>
      ) : modo === "cenarios" ? (
        <div className={estilos.cena}>
          <div className={estilos.linha}>
            <span className={estilos.rotulo}>
              {rotulos.cenaDe.replace("{n}", String(cenaIndice + 1)).replace("{total}", String(cenarios.length))}
            </span>
            <div className={estilos.numeros}>
              {cenarios.map((_, i) => (
                <button key={i} type="button" className={estilos.numero} aria-current={i === cenaIndice} onClick={() => irParaCena(i)}>
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
          <h3 className={estilos.us}>{cena.titulo}</h3>
          <SvgAula svg={cena.cena[estado]} rotulo={cena.titulo} className={estilos.desenhoCena} />
          <p className={estilos.pergunta}>{cena.pergunta}</p>
          <div className={estilos.opcoes}>
            {cena.opcoes.map((opcao, i) => (
              <button
                key={opcao}
                type="button"
                className={estilos.opcao}
                disabled={escolha !== null}
                data-estado={escolha === null ? "neutro" : i === cena.correta ? "ok" : i === escolha ? "erro" : "neutro"}
                onClick={() => definirEscolha(i)}
              >
                {opcao}
              </button>
            ))}
          </div>
          {escolha !== null && (
            <div className={estilos.retorno} role="status" data-estado={estado}>
              <p className={estilos.corpo}>
                {(estado === "seguro" ? rotulos.seguro : rotulos.arriscado) && <strong>{estado === "seguro" ? rotulos.seguro : rotulos.arriscado} </strong>}
                {cena.retornoEn}
              </p>
              <p className={estilos.corpo}>{cena.retornoPt}</p>
              <div className={estilos.linha}>
                <span className={estilos.corpo}>
                  {rotulos.expressao} <u>{cena.frase}</u>
                </span>
                <BotoesVelocidade texto={cena.frase} normal={rotulos.normal} devagar={rotulos.devagar} />
              </div>
              <div className={estilos.linha}>
                <span className={`${estilos.corpo} ${estilos.italico}`}>“{cena.exemplo}”</span>
                <BotoesVelocidade texto={cena.exemplo} normal={rotulos.normal} devagar={rotulos.devagar} />
              </div>
            </div>
          )}
          <div className={estilos.linha}>
            <button type="button" className={estilos.navegar} disabled={cenaIndice === 0} onClick={() => irParaCena(cenaIndice - 1)}>
              {rotulos.anterior}
            </button>
            <button type="button" className={estilos.navegar} disabled={cenaIndice === cenarios.length - 1} onClick={() => irParaCena(cenaIndice + 1)}>
              {rotulos.proxima}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
