import { Fragment } from "react";

import { lerLacunas } from "@/components/quiz/QuizEscrita";
import { LACUNA, contarLacunas, type ProvaEscrita } from "@/types/quiz";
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
                        <p className={estilos.frase}>{questao.enunciado}</p>
                        <p className={questao.tipo === "escolha" ? (resposta === null ? estilos.vazia : estilos.escolha) : String(resposta ?? "").trim() ? estilos.texto : estilos.vazia}>
                          {questao.tipo === "escolha" ? (typeof resposta === "number" ? questao.opcoes[resposta] : "sem resposta") : String(resposta ?? "").trim() || "sem resposta"}
                        </p>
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
