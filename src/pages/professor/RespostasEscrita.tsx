import { Fragment } from "react";

import { FraseComEscolha, Negrito, lerLacunas } from "@/components/quiz/QuizEscrita";
import { LACUNA, contarLacunas, lerEscolhas, type QuestaoEscrita } from "@/types/quiz";
import estilos from "./RespostasEscrita.module.css";

/** O enunciado de uma questão com a resposta do aluno, grande e legível: é o que o professor corrige. */
export function RespostaDaQuestao({ questao, resposta }: { questao: QuestaoEscrita; resposta: number | string | null }) {
  return (
    <div className={estilos.corpo}>
      {questao.tipo === "lacunas" ? (
        <p className={estilos.frase}>
          {questao.enunciado.split(LACUNA).map((texto, i, todas) => {
            const preenchida = lerLacunas(resposta, contarLacunas(questao.enunciado))[i];
            return (
              <Fragment key={i}>
                {texto}
                {i < todas.length - 1 && <mark className={preenchida ? estilos.preenchida : estilos.vazia}>{preenchida || "sem resposta"}</mark>}
              </Fragment>
            );
          })}
        </p>
      ) : questao.tipo === "escolha" && !questao.varias ? (
        <>
          <p className={estilos.frase}>
            <FraseComEscolha enunciado={questao.enunciado} escolhida={typeof resposta === "number" ? questao.opcoes[resposta] : null} />
          </p>
          {typeof resposta !== "number" && <p className={estilos.vazia}>sem resposta</p>}
        </>
      ) : (
        <>
          <p className={estilos.frase}>
            <Negrito texto={questao.enunciado} />
          </p>
          {(() => {
            const texto =
              questao.tipo === "escolha"
                ? lerEscolhas(resposta)
                    .map((n) => questao.opcoes[n])
                    .join("  ·  ")
                : String(resposta ?? "").trim();
            return <p className={texto ? (questao.tipo === "escolha" ? estilos.escolha : estilos.texto) : estilos.vazia}>{texto || "sem resposta"}</p>;
          })()}
        </>
      )}
      {questao.complemento && <p className={estilos.complemento}>{questao.complemento}</p>}
      {questao.imagem && <img className={estilos.figura} src={questao.imagem.url} alt={questao.imagem.alt} loading="lazy" />}
    </div>
  );
}
