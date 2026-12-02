import { Fragment } from "react";

import { Negrito, lerLacunas } from "@/components/quiz/QuizEscrita";
import { LACUNA, contarLacunas, lerEscolhas, type ProvaEscrita } from "@/types/quiz";
import estilos from "./RespostasEscrita.module.css";

/** As respostas de uma prova escrita como o professor corrige: enunciado, o que o aluno escreveu e quanto a questão vale. */
export function RespostasEscrita({ prova, respostas }: { prova: ProvaEscrita; respostas: (number | string | null)[] }) {
  let indice = -1;
  const totalPontos = prova.tarefas.flatMap((t) => t.questoes).reduce((soma, q) => soma + (q.pontos ?? 0), 0);

  return (
    <div className={estilos.raiz}>
      {totalPontos > 0 && <p className={estilos.total}>A prova vale {totalPontos} pontos no total. Some o que o aluno acertou e lance a nota de 0 a 10 abaixo.</p>}
      {prova.tarefas.map((tarefa, t) => (
        <section key={t} className={estilos.tarefa}>
          <h3 className={estilos.titulo}>{tarefa.titulo}</h3>
          <ol className={estilos.lista}>
            {tarefa.questoes.map((questao, q) => {
              indice += 1;
              const resposta = respostas[indice];
              return (
                <li key={q} className={estilos.questao}>
                  <span className={estilos.rotulo}>{questao.rotulo ?? q + 1}</span>
                  <div className={estilos.corpo}>
                    {questao.pontos !== undefined && <span className={estilos.pontos}>{questao.pontos} pt</span>}
                    {questao.tipo === "lacunas" ? (
                      <p className={estilos.frase}>
                        {questao.enunciado.split(LACUNA).map((texto, i, todas) => {
                          const preenchida = lerLacunas(resposta ?? null, contarLacunas(questao.enunciado))[i];
                          return (
                            <Fragment key={i}>
                              {texto}
                              {i < todas.length - 1 && <mark className={preenchida ? estilos.preenchida : estilos.vazia}>{preenchida || "sem resposta"}</mark>}
                            </Fragment>
                          );
                        })}
                      </p>
                    ) : (
                      <>
                        <p className={estilos.frase}>
                          <Negrito texto={questao.enunciado} />
                        </p>
                        {(() => {
                          const texto =
                            questao.tipo === "escolha"
                              ? questao.varias
                                ? lerEscolhas(resposta)
                                    .map((n) => questao.opcoes[n])
                                    .join("  ·  ")
                                : typeof resposta === "number"
                                  ? questao.opcoes[resposta]
                                  : ""
                              : String(resposta ?? "").trim();
                          return <p className={texto ? (questao.tipo === "escolha" ? estilos.escolha : estilos.texto) : estilos.vazia}>{texto || "sem resposta"}</p>;
                        })()}
                      </>
                    )}
                    {questao.complemento && <p className={estilos.complemento}>{questao.complemento}</p>}
                    {questao.imagem && <img className={estilos.figura} src={questao.imagem.url} alt={questao.imagem.alt} loading="lazy" />}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
