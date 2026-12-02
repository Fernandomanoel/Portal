import { Fragment } from "react";

import { LACUNA, contarLacunas, type ProvaEscrita, type QuestaoEscrita } from "@/types/quiz";
import estilos from "./QuizEscrita.module.css";

export type RespostaEscrita = string | number | null;

/** Resposta em branco de cada questão: as lacunas viajam como uma lista em texto, a escolha como índice. */
export function respostaVaziaEscrita(questao: QuestaoEscrita): RespostaEscrita {
  if (questao.tipo === "escolha") return null;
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
  if (questao.tipo === "escolha") return valor !== null;
  if (questao.tipo === "texto") return typeof valor === "string" && valor.trim().length > 0;
  return lerLacunas(valor, contarLacunas(questao.enunciado)).some((parte) => parte.trim().length > 0);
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
  let indice = -1;
  return (
    <>
      {prova.tarefas.map((tarefa, t) => (
        <section key={t} className={estilos.tarefa}>
          <header className={estilos.faixa}>
            <span className={estilos.numeroTarefa}>{t + 1}</span>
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
              indice += 1;
              const i = indice;
              const id = `escrita-${i}`;
              return (
                <li key={q} className={estilos.questao} data-respondida={estaRespondida(questao, respostas[i]) ? "sim" : "nao"}>
                  <span className={estilos.rotulo}>{questao.rotulo ?? q + 1}</span>
                  <div className={estilos.corpo}>
                    {questao.pontos !== undefined && (
                      <span className={estilos.pontos}>
                        {questao.pontos} {questao.pontos === 1 ? "ponto" : "pontos"}
                      </span>
                    )}
                    {questao.tipo === "lacunas" ? (
                      <Lacunas id={id} enunciado={questao.enunciado} valor={respostas[i]} aoMudar={(v) => aoResponder(i, v)} />
                    ) : (
                      <label className={estilos.frase} htmlFor={id}>
                        {questao.enunciado}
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
                      <div className={estilos.opcoes} role="radiogroup" aria-label={questao.enunciado}>
                        {questao.opcoes.map((opcao, o) => (
                          <label key={o} className={estilos.opcao} data-marcada={respostas[i] === o ? "sim" : "nao"}>
                            <input type="radio" name={id} checked={respostas[i] === o} onChange={() => aoResponder(i, o)} />
                            <span>{opcao}</span>
                          </label>
                        ))}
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
