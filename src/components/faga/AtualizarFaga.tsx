import { useEffect, useState } from "react";

import { CampoPlanilha } from "@/components/ferramentas/CampoPlanilha";
import { Icone } from "@/components/Icone";
import { atualizarTurmas, type RespostaAtualizacao } from "@/lib/apiFagas";
import { ErroApi } from "@/lib/apiProvas";
import { lerPlanilhaDeAlunos, type ResultadoImportacao } from "@/lib/importarFaga";
import estilos from "./AtualizarFaga.module.css";

interface Props {
  semUnidade: boolean;
  tratar: (falha: unknown, padrao: string) => void;
  aoConcluir: (mensagem: string) => void;
  aoVoltar: () => void;
}

/** Atualiza as turmas com uma planilha nova: o aluno é reconhecido pelo nome e continua com a FAGA dele; só a estrutura da turma muda. */
export function AtualizarFaga({ semUnidade, tratar, aoConcluir, aoVoltar }: Props) {
  const [lido, definirLido] = useState<ResultadoImportacao | null>(null);
  const [criarFagas, definirCriarFagas] = useState(true);
  const [removerAusentes, definirRemoverAusentes] = useState(false);
  const [previa, definirPrevia] = useState<RespostaAtualizacao | null>(null);
  const [erro, definirErro] = useState<string | null>(null);
  const [trabalhando, definirTrabalhando] = useState(false);

  const turmasDaPlanilha = (lido?.turmas ?? []).map((t) => ({ nome: t.nome, tipo: t.tipo, config: t.config, dias: t.dias, horario: t.horario, alunos: t.alunos }));

  useEffect(() => {
    if (!lido) return;
    let ativo = true;
    definirTrabalhando(true);
    atualizarTurmas(turmasDaPlanilha, { criarFagas, removerAusentes, simular: true })
      .then((r) => {
        if (!ativo) return;
        definirPrevia(r);
        definirErro(null);
      })
      .catch((falha) => {
        if (!ativo) return;
        definirPrevia(null);
        tratar(falha, "Não foi possível conferir a planilha.");
        definirErro(falha instanceof ErroApi ? falha.message : "Não foi possível conferir a planilha.");
      })
      .finally(() => ativo && definirTrabalhando(false));
    return () => {
      ativo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lido, criarFagas, removerAusentes]);

  function ler(tabela: string[][]) {
    try {
      definirLido(lerPlanilhaDeAlunos(tabela));
      definirErro(null);
    } catch (falha) {
      definirLido(null);
      definirPrevia(null);
      definirErro(falha instanceof Error ? falha.message : "Não foi possível ler a planilha.");
    }
  }

  async function aplicar() {
    definirTrabalhando(true);
    definirErro(null);
    try {
      const r = await atualizarTurmas(turmasDaPlanilha, { criarFagas, removerAusentes, simular: false });
      const novos = r.resumo.reduce((s, x) => s + x.novos.length, 0);
      const movidos = r.resumo.reduce((s, x) => s + x.movidos.length, 0);
      aoConcluir(`Turmas atualizadas: ${novos} aluno(s) novo(s), ${movidos} mudaram de turma. Nenhuma FAGA foi apagada.`);
    } catch (falha) {
      tratar(falha, "Não foi possível atualizar.");
      definirErro(falha instanceof ErroApi ? falha.message : "Não foi possível atualizar.");
      definirTrabalhando(false);
    }
  }

  const mudancas = previa?.resumo ?? [];
  const nada = previa !== null && mudancas.every((m) => !m.nova && !m.novos.length && !m.movidos.length && !m.ausentes.length) && previa.fagasNovas === 0;

  return (
    <section aria-labelledby="titulo-atualizar">
      <h2 id="titulo-atualizar" className={estilos.titulo}>
        Atualizar turmas com planilha
      </h2>
      <p className={estilos.texto}>
        Envie a planilha nova. O portal reconhece cada aluno pelo nome: quem já tem FAGA continua com ela, mesmo que tenha mudado de turma, dia ou horário. Alunos novos entram na turma certa e as turmas que não existiam são criadas. Você confere o que vai mudar antes de gravar.
      </p>
      {semUnidade && (
        <p className={estilos.erro} role="alert">
          <Icone nome="alerta" tamanho={16} />
          Escolha a unidade no alto da página antes de atualizar.
        </p>
      )}
      <div className={estilos.barra}>
        <button type="button" className={estilos.secundario} onClick={aoVoltar}>
          <Icone nome="seta-esquerda" tamanho={16} />
          Voltar
        </button>
        <CampoPlanilha rotulo="Escolher a planilha" colunas="Aluno, Matéria, Dias Agendamento, Horas Agendamento, Data Início, Data Final Prevista" aoLer={ler} aoFalhar={(m) => definirErro(m)} />
      </div>
      {erro && (
        <p className={estilos.erro} role="alert">
          <Icone nome="alerta" tamanho={16} />
          {erro}
        </p>
      )}

      {lido && (
        <>
          <div className={estilos.opcoes}>
            <label>
              <input type="checkbox" checked={criarFagas} onChange={(e) => definirCriarFagas(e.target.checked)} />
              Criar a FAGA em branco dos alunos novos
            </label>
            <label>
              <input type="checkbox" checked={removerAusentes} onChange={(e) => definirRemoverAusentes(e.target.checked)} />
              Tirar da turma quem não está na planilha (a FAGA dele fica como avulsa, nada é apagado)
            </label>
          </div>

          {previa && (
            <>
              <h3 className={estilos.subtitulo}>O que vai mudar</h3>
              {nada ? (
                <p className={estilos.texto}>Nada a mudar: as turmas já estão iguais à planilha.</p>
              ) : (
                <ul className={estilos.lista}>
                  {mudancas.map((m) => (
                    <li key={m.turma} className={estilos.turma}>
                      <strong>
                        {m.turma}
                        {m.nova && <span className={estilos.selo}>turma nova</span>}
                      </strong>
                      <ul>
                        {m.novos.length > 0 && <li>Entram: {m.novos.join(", ")}</li>}
                        {m.movidos.length > 0 && <li>Chegam de outra turma (com a FAGA): {m.movidos.join(", ")}</li>}
                        {m.atualizados > 0 && <li>{m.atualizados} aluno(s) com nível e datas atualizados</li>}
                        {m.ausentes.length > 0 && (
                          <li>
                            {removerAusentes ? "Saem da turma" : "Não estão na planilha (continuam na turma)"}: {m.ausentes.join(", ")}
                          </li>
                        )}
                      </ul>
                    </li>
                  ))}
                </ul>
              )}
              <p className={estilos.texto}>
                {previa.fagasNovas} FAGA(s) nova(s) em branco · {previa.fagasMovidas} FAGA(s) acompanhando o aluno para outra turma · nenhuma FAGA apagada.
              </p>
              <button type="button" className={estilos.primario} disabled={trabalhando || semUnidade || nada} onClick={() => void aplicar()}>
                {trabalhando ? "Aguarde…" : "Atualizar turmas"}
              </button>
            </>
          )}
        </>
      )}
    </section>
  );
}
