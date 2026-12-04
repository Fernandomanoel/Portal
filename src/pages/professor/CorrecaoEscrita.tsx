import { useEffect, useMemo, useState } from "react";

import { Icone } from "@/components/Icone";
import { estaRespondida } from "@/components/quiz/QuizEscrita";
import { ErroApi, lancarNota } from "@/lib/apiProvas";
import { formatarPontos } from "@/lib/escolhaNaFrase";
import type { Envio } from "@/types/envio";
import { todasAsQuestoesEscrita, type ProvaEscrita } from "@/types/quiz";
import { nota, dataHora } from "./formato";
import { RespostaDaQuestao } from "./RespostasEscrita";
import estilos from "./CorrecaoEscrita.module.css";

interface Props {
  envio: Envio;
  prova: ProvaEscrita;
  aoAtualizar: (envio: Envio) => void;
  aoSessaoVencida: () => void;
  aoAbrirMensagem: () => void;
}

const arredondar = (v: number) => Math.round(v * 100) / 100;

function lerNota(texto: string): number | null {
  const limpo = texto.trim().replace(",", ".");
  if (!/^\d{1,2}(\.\d)?$/.test(limpo)) return null;
  const v = Number(limpo);
  return v >= 0 && v <= 10 ? v : null;
}

const chaveRascunho = (id: string) => `correcao-escrita-${id}`;

function lerRascunho(id: string, total: number): (number | null)[] | null {
  try {
    const lido = JSON.parse(localStorage.getItem(chaveRascunho(id)) ?? "null");
    return Array.isArray(lido) && lido.length === total ? lido : null;
  } catch {
    return null;
  }
}

/** Correção manual da prova escrita: questão a questão (certa, errada ou fração dos pontos) ou direto pela nota geral. */
export function CorrecaoEscrita({ envio, prova, aoAtualizar, aoSessaoVencida, aoAbrirMensagem }: Props) {
  const questoes = useMemo(() => todasAsQuestoesEscrita(prova), [prova]);
  const [pontos, definirPontos] = useState<(number | null)[]>(() => envio.pontosQuestoes ?? lerRascunho(envio.id, questoes.length) ?? questoes.map(() => null));
  const [manual, definirManual] = useState(envio.nota !== null && !envio.pontosQuestoes);
  const [textoNota, definirTextoNota] = useState(envio.nota === null ? "" : nota(envio.nota));
  const [comentario, definirComentario] = useState(envio.comentario ?? "");
  const [erro, definirErro] = useState<string | null>(null);
  const [salvando, definirSalvando] = useState(false);
  const [salvo, definirSalvo] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(chaveRascunho(envio.id), JSON.stringify(pontos));
    } catch {
      /* sem armazenamento local: a correção só fica no portal depois de lançar a nota */
    }
  }, [envio.id, pontos]);

  const maximo = arredondar(questoes.reduce((soma, q) => soma + (q.pontos ?? 0), 0));
  const obtido = arredondar(pontos.reduce<number>((soma, p) => soma + (p ?? 0), 0));
  const corrigidas = pontos.filter((p) => p !== null).length;
  const todas = corrigidas === questoes.length;
  const notaCalculada = maximo > 0 ? Math.round((obtido / maximo) * 100) / 10 : 0;
  const notaFinal = manual ? lerNota(textoNota) : todas ? notaCalculada : null;
  const jaCorrigida = envio.nota !== null && !!envio.corrigidaPor;

  const definir = (i: number, valor: number | null) => {
    definirPontos((atual) => atual.map((p, k) => (k === i ? valor : p)));
    definirSalvo(false);
  };

  function zerarSemResposta() {
    definirPontos((atual) => atual.map((p, i) => (p === null && !estaRespondida(questoes[i], envio.respostas[i] ?? null) ? 0 : p)));
    definirSalvo(false);
  }

  async function lancar() {
    if (notaFinal === null) return;
    definirSalvando(true);
    definirErro(null);
    try {
      const atualizado = await lancarNota(envio.id, { nota: notaFinal, comentario: comentario.trim() || undefined, pontosQuestoes: manual && corrigidas === 0 ? undefined : pontos });
      aoAtualizar(atualizado);
      definirSalvo(true);
      try {
        localStorage.removeItem(chaveRascunho(envio.id));
      } catch {
        /* nada a limpar */
      }
    } catch (falha) {
      if (falha instanceof ErroApi && falha.status === 401) aoSessaoVencida();
      else definirErro(falha instanceof ErroApi ? falha.message : "Não foi possível lançar a nota.");
    } finally {
      definirSalvando(false);
    }
  }

  const inicios = prova.tarefas.map((_, t) => prova.tarefas.slice(0, t).reduce((soma, x) => soma + x.questoes.length, 0));
  return (
    <div className={estilos.grade}>
      <div className={estilos.coluna}>
        <div className={estilos.barra}>
          <p className={estilos.barraTexto}>
            <strong>{corrigidas}</strong> de {questoes.length} questões corrigidas · <strong>{formatarPontos(obtido)}</strong> de {formatarPontos(maximo)} pontos
          </p>
          <button type="button" className={estilos.secundario} onClick={zerarSemResposta}>
            Zerar as questões sem resposta
          </button>
        </div>

        {prova.tarefas.map((tarefa, t) => (
          <section key={t} className={estilos.tarefa}>
            <h2 className={estilos.tarefaTitulo}>{tarefa.titulo}</h2>
            {tarefa.instrucoes && tarefa.instrucoes.length > 0 && (
              <details className={estilos.instrucoes}>
                <summary>Instruções da tarefa</summary>
                {tarefa.instrucoes.map((linha, i) => (
                  <p key={i}>{linha}</p>
                ))}
              </details>
            )}
            <ol className={estilos.questoes}>
              {tarefa.questoes.map((questao, q) => {
                const i = inicios[t] + q;
                const valor = pontos[i];
                const max = questao.pontos ?? 0;
                const estado = valor === null ? "aberta" : valor === 0 ? "errada" : valor >= max ? "certa" : "parcial";
                return (
                  <li key={q} className={estilos.questao} data-estado={estado}>
                    <span className={estilos.rotulo}>{questao.rotulo ?? q + 1}</span>
                    <div className={estilos.conteudo}>
                      <RespostaDaQuestao questao={questao} resposta={envio.respostas[i] ?? null} />
                      <div className={estilos.marcar} role="group" aria-label={`Correção da questão ${questao.rotulo ?? q + 1}`}>
                        <button type="button" className={`${estilos.marca} ${estilos.certa}`} aria-pressed={estado === "certa"} onClick={() => definir(i, max)}>
                          <Icone nome="check" tamanho={16} /> Certa
                        </button>
                        <button type="button" className={`${estilos.marca} ${estilos.meio}`} aria-pressed={estado === "parcial" && valor === arredondar(max / 2)} onClick={() => definir(i, arredondar(max / 2))}>
                          ½ ponto
                        </button>
                        <button type="button" className={`${estilos.marca} ${estilos.errada}`} aria-pressed={estado === "errada"} onClick={() => definir(i, 0)}>
                          <Icone nome="x" tamanho={16} /> Errada
                        </button>
                        <label className={estilos.fracao}>
                          Pontos
                          <input
                            type="number"
                            inputMode="decimal"
                            min={0}
                            max={max}
                            step={0.25}
                            value={valor === null ? "" : valor}
                            placeholder="—"
                            onChange={(e) => {
                              const texto = e.target.value;
                              if (texto === "") return definir(i, null);
                              const v = Number(texto);
                              if (Number.isFinite(v) && v >= 0) definir(i, Math.min(arredondar(v), max));
                            }}
                          />
                          <span>de {formatarPontos(max)}</span>
                        </label>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>

      <aside className={estilos.lateral}>
        <section className={estilos.notaCaixa} aria-labelledby="titulo-nota-escrita">
          <h2 id="titulo-nota-escrita" className={estilos.notaTitulo}>
            Nota
          </h2>
          <div className={estilos.notaGrande}>
            <strong className="tabular">{notaFinal === null ? "—" : nota(notaFinal)}</strong>
            <span>de 10</span>
          </div>
          <p className={estilos.suave}>
            {manual
              ? "Nota geral digitada por você."
              : todas
                ? `Calculada: ${formatarPontos(obtido)} de ${formatarPontos(maximo)} pontos.`
                : `Faltam ${questoes.length - corrigidas} questões para calcular a nota.`}
          </p>
          {jaCorrigida && (
            <p className={estilos.suave}>
              Lançada por {envio.corrigidaPor} em {dataHora(envio.corrigidaEm ?? envio.enviadaEm)}.
            </p>
          )}

          <label className={estilos.opcao}>
            <input
              type="checkbox"
              checked={manual}
              onChange={(e) => {
                definirManual(e.target.checked);
                definirSalvo(false);
              }}
            />
            Dar só a nota geral (sem corrigir questão por questão)
          </label>
          {manual && (
            <label className={estilos.campo}>
              Nota geral (0 a 10)
              <input
                value={textoNota}
                inputMode="decimal"
                placeholder="8,5"
                autoComplete="off"
                onChange={(e) => {
                  definirTextoNota(e.target.value);
                  definirSalvo(false);
                }}
              />
            </label>
          )}

          <label className={estilos.campo}>
            Observações <span className={estilos.suave}>(opcional)</span>
            <textarea
              value={comentario}
              rows={4}
              maxLength={2000}
              onChange={(e) => {
                definirComentario(e.target.value);
                definirSalvo(false);
              }}
            />
          </label>

          {erro && (
            <p className={estilos.erro} role="alert">
              {erro}
            </p>
          )}
          {salvo && (
            <div className={estilos.salvo} role="status">
              <span>
                <Icone nome="check" tamanho={16} /> Nota lançada.
              </span>
              <button type="button" className={estilos.secundario} onClick={aoAbrirMensagem}>
                Abrir a mensagem do histórico
              </button>
            </div>
          )}
          <button type="button" className={estilos.principal} disabled={salvando || notaFinal === null} onClick={lancar}>
            {salvando ? "Salvando…" : jaCorrigida ? "Atualizar a correção" : "Lançar a nota"}
          </button>
        </section>

        <p className={estilos.suave}>Depois de lançar a nota, a mensagem do histórico e da nota abre na aba ao lado de «Correção da prova».</p>
      </aside>
    </div>
  );
}
