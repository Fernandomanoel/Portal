import { Fragment } from "react";

import { formatarPontos, pedacosDaFrase } from "@/lib/escolhaNaFrase";
import { LACUNA, contarLacunas, lerEscolhas, type ProvaEscrita, type QuestaoEscrita } from "@/types/quiz";
import estilos from "./QuizEscrita.module.css";

export type RespostaEscrita = string | number | null;

/** Resposta em branco de cada questão: as lacunas viajam como uma lista em texto, a escolha como índice. */
export function respostaVaziaEscrita(questao: QuestaoEscrita): RespostaEscrita {
  if (questao.tipo === "escolha") return questao.varias ? "[]" : null;
  if (questao.tipo === "lacunas") return JSON.stringify(Array.from({ length: contarLacunas(questao.enunciado) }, () => ""));
  return "";
}

export function lerLacunas(valor: RespostaEscrita, total: number): string[] {
  try {
    const lista = typeof valor === "string" ? JSON.parse(valor) : [];
    return Array.from({ length: total }, (_, i) => (Array.isArray(lista) && typeof lista[i] === "string" ? lista[i] : ""));
  } catch {
    return Array.from({ length: total }, () => "");
  }
}

export function estaRespondida(questao: QuestaoEscrita, valor: RespostaEscrita) {
  if (questao.tipo === "escolha") return questao.varias ? lerEscolhas(valor).length > 0 : valor !== null;
  if (questao.tipo === "texto") return typeof valor === "string" && valor.trim().length > 0;
  return lerLacunas(valor, contarLacunas(questao.enunciado)).some((parte) => parte.trim().length > 0);
}

/** `**assim**` vira negrito: o enunciado original destaca partes da frase. */
export function Negrito({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(/\*\*(.+?)\*\*/g).map((parte, i) => (i % 2 ? <strong key={i}>{parte}</strong> : parte))}
    </>
  );
}

/** Enunciado de uma questão de escolha: a opção marcada aparece no lugar da lacuna, como se completasse a frase. */
export function FraseComEscolha({ enunciado, escolhida }: { enunciado: string; escolhida: string | null }) {
  return (
    <>
      {pedacosDaFrase(enunciado, escolhida).map((pedaco, i) =>
        "texto" in pedaco ? (
          <Negrito key={i} texto={pedaco.texto} />
        ) : (
          <span key={i} className={pedaco.lacuna ? estilos.completa : estilos.semResposta}>
            {pedaco.lacuna ?? "________"}
          </span>
        ),
      )}
    </>
  );
}

interface Props {
  prova: ProvaEscrita;
  respostas: RespostaEscrita[];
  aoResponder: (indice: number, valor: RespostaEscrita) => void;
}

function Lacunas({ id, enunciado, valor, aoMudar }: { id: string; enunciado: string; valor: RespostaEscrita; aoMudar: (v: string) => void }) {
  const partes = enunciado.split(LACUNA);
  const preenchidas = lerLacunas(valor, partes.length - 1);
  return (
    <p className={estilos.frase}>
      {partes.map((texto, i) => (
        <Fragment key={i}>
          {texto}
          {i < partes.length - 1 && (
            <input
              id={`${id}-${i}`}
              className={estilos.lacuna}
              value={preenchidas[i]}
              maxLength={120}
              size={Math.max(8, preenchidas[i].length + 2)}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label={`Lacuna ${i + 1}`}
              onChange={(e) => aoMudar(JSON.stringify(preenchidas.map((p, k) => (k === i ? e.target.value : p))))}
            />
          )}
        </Fragment>
      ))}
    </p>
  );
}

export function QuizEscrita({ prova, respostas, aoResponder }: Props) {
  const inicios = prova.tarefas.map((_, t) => prova.tarefas.slice(0, t).reduce((soma, x) => soma + x.questoes.length, 0));
  return (
    <>
      {prova.tarefas.map((tarefa, t) => (
        <section key={t} className={estilos.tarefa}>
          <header className={estilos.faixa}>
            <h2 className={estilos.tituloTarefa}>{tarefa.titulo}</h2>
          </header>

          {(tarefa.instrucoes?.length || tarefa.banco?.length || tarefa.imagem) && (
            <div className={estilos.apoio}>
              {tarefa.instrucoes?.map((linha, i) => (
                <p key={i} className={estilos.instrucao}>
                  {linha}
                </p>
              ))}
              {tarefa.banco && (
                <ul className={estilos.banco} aria-label="Palavras de apoio">
                  {tarefa.banco.map((palavra) => (
                    <li key={palavra}>{palavra}</li>
                  ))}
                </ul>
              )}
              {tarefa.imagem && <img className={estilos.figura} src={tarefa.imagem.url} alt={tarefa.imagem.alt} loading="lazy" />}
            </div>
          )}

          <ol className={estilos.questoes}>
            {tarefa.questoes.map((questao, q) => {
              const i = inicios[t] + q;
              const id = `escrita-${i}`;
              return (
                <li key={q} className={estilos.questao} data-respondida={estaRespondida(questao, respostas[i]) ? "sim" : "nao"}>
                  <span className={estilos.rotulo}>{questao.rotulo ?? q + 1}</span>
                  <div className={estilos.corpo}>
                    {questao.pontos !== undefined && (
                      <span className={estilos.pontos}>
                        {formatarPontos(questao.pontos)} {questao.pontos === 1 ? "pt" : "pts"}
                      </span>
                    )}
                    {questao.tipo === "lacunas" ? (
                      <Lacunas id={id} enunciado={questao.enunciado} valor={respostas[i]} aoMudar={(v) => aoResponder(i, v)} />
                    ) : (
                      <label className={estilos.frase} htmlFor={id}>
                        {questao.tipo === "escolha" && !questao.varias ? (
                          <FraseComEscolha enunciado={questao.enunciado} escolhida={typeof respostas[i] === "number" ? questao.opcoes[respostas[i] as number] : null} />
                        ) : (
                          <Negrito texto={questao.enunciado} />
                        )}
                      </label>
                    )}
                    {questao.complemento && <p className={estilos.complemento}>{questao.complemento}</p>}
                    {questao.imagem && <img className={estilos.figura} src={questao.imagem.url} alt={questao.imagem.alt} loading="lazy" />}

                    {questao.tipo === "texto" && (
                      <textarea
                        id={id}
                        className={estilos.texto}
                        rows={questao.linhas ?? 2}
                        placeholder={questao.placeholder ?? "Type your answer in English…"}
                        value={typeof respostas[i] === "string" ? (respostas[i] as string) : ""}
                        onChange={(e) => aoResponder(i, e.target.value)}
                      />
                    )}

                    {questao.tipo === "escolha" && (
                      <div className={estilos.opcoes} role={questao.varias ? "group" : "radiogroup"} aria-label={questao.enunciado || "Opções"}>
                        {questao.opcoes.map((opcao, o) => {
                          const marcadas = lerEscolhas(respostas[i]);
                          const marcada = questao.varias ? marcadas.includes(o) : respostas[i] === o;
                          return (
                            <label key={o} className={estilos.opcao} data-marcada={marcada ? "sim" : "nao"}>
                              <input
                                type={questao.varias ? "checkbox" : "radio"}
                                className={estilos.radio}
                                name={id}
                                checked={marcada}
                                onChange={() => aoResponder(i, questao.varias ? JSON.stringify(marcada ? marcadas.filter((n) => n !== o) : [...marcadas, o].sort((a, b) => a - b)) : o)}
                              />
                              <span>{opcao}</span>
                            </label>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </>
  );
}
