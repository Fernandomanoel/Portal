import { LIMITES_TURMA, type AlunoTurma, type Faga, type Turma } from "../src/types/faga.js";
import { sanearFaga } from "./fagas.js";
import { corpoDeFagaDoAluno, type DadosTurma } from "./turmas.js";

/**
 * Atualiza as turmas da unidade a partir de uma planilha nova sem perder nenhuma FAGA: o aluno é reconhecido pelo nome,
 * continua com a FAGA que já tem e só muda de lugar (turma, dias, horário, nível, datas). Quem não está na planilha
 * fica como está, a menos que se peça para tirar da turma (a FAGA dele vira avulsa, nunca é apagada).
 */

const semAcento = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
const chaveTurma = (t: Pick<Turma, "tipo" | "dias" | "horario">) => `${t.tipo}|${[...t.dias].sort().join(",")}|${semAcento(t.horario)}`;

export interface ResumoTurmaAtualizada {
  turma: string;
  nova: boolean;
  novos: string[];
  movidos: string[];
  atualizados: number;
  ausentes: string[];
}

export interface PlanoAtualizacao {
  turmas: Turma[];
  fagasNovas: Faga[];
  fagasAlteradas: Faga[];
  resumo: ResumoTurmaAtualizada[];
}

export function planejarAtualizacao(opcoes: {
  turmas: Turma[];
  fagas: Faga[];
  lote: DadosTurma[];
  unidade: string;
  criarFagas: boolean;
  removerAusentes: boolean;
  agora: string;
  autor: string;
  novoId: () => string;
}): PlanoAtualizacao | string {
  const { unidade, agora, autor } = opcoes;
  const trabalho = new Map(opcoes.turmas.map((t) => [t.id, { ...t, alunos: t.alunos.map((a) => ({ ...a })) }]));
  const mexidas = new Set<string>();
  const novas = new Set<string>();
  const resumos = new Map<string, ResumoTurmaAtualizada>();
  const fagasPorAluno = new Map<string, Faga>();
  for (const f of opcoes.fagas) if (f.turmaId && f.alunoId) fagasPorAluno.set(`${f.turmaId}|${f.alunoId}`, f);
  const fagasMexidas = new Map<string, Faga>();
  const fagasNovas: Faga[] = [];

  const lugar = new Map<string, { turmaId: string; alunoId: string }>();
  for (const t of trabalho.values()) for (const a of t.alunos) if (!lugar.has(semAcento(a.nome))) lugar.set(semAcento(a.nome), { turmaId: t.id, alunoId: a.id });

  const resumoDe = (t: Turma) => {
    let r = resumos.get(t.id);
    if (!r) resumos.set(t.id, (r = { turma: t.nome, nova: novas.has(t.id), novos: [], movidos: [], atualizados: 0, ausentes: [] }));
    return r;
  };
  const porChave = new Map<string, string>();
  for (const t of [...trabalho.values()].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"))) if (!porChave.has(chaveTurma(t))) porChave.set(chaveTurma(t), t.id);

  const vistos = new Set<string>();
  for (const lida of opcoes.lote) {
    let destino = trabalho.get(porChave.get(chaveTurma(lida)) ?? "");
    if (!destino) {
      destino = { id: opcoes.novoId(), unidade, ...lida, alunos: [], criadoEm: agora, alteradoEm: agora, criadoPor: autor };
      trabalho.set(destino.id, destino);
      novas.add(destino.id);
      porChave.set(chaveTurma(destino), destino.id);
    }
    const resumo = resumoDe(destino);
    for (const s of lida.alunos) {
      const chave = semAcento(s.nome);
      vistos.add(chave);
      const onde = lugar.get(chave);
      const origem = onde ? trabalho.get(onde.turmaId) : undefined;
      const atual = origem?.alunos.find((a) => a.id === onde?.alunoId);
      if (origem && atual) {
        const campos: Partial<AlunoTurma> = { nivel: s.nivel || atual.nivel, proximoNivel: s.proximoNivel || atual.proximoNivel, inicio: s.inicio || atual.inicio, fim: s.fim || atual.fim, livro: atual.livro || s.livro };
        if (origem.id === destino.id) {
          Object.assign(atual, campos);
          resumo.atualizados += 1;
        } else {
          origem.alunos = origem.alunos.filter((a) => a.id !== atual.id);
          destino.alunos.push({ ...atual, ...campos });
          mexidas.add(origem.id);
          resumo.movidos.push(atual.nome);
          const faga = fagasPorAluno.get(`${origem.id}|${atual.id}`);
          if (faga) fagasMexidas.set(faga.id, { ...faga, turmaId: destino.id, alunoId: atual.id, alteradoEm: agora });
          lugar.set(chave, { turmaId: destino.id, alunoId: atual.id });
        }
        mexidas.add(destino.id);
      } else {
        const aluno: AlunoTurma = { ...s };
        destino.alunos.push(aluno);
        mexidas.add(destino.id);
        resumo.novos.push(aluno.nome);
        lugar.set(chave, { turmaId: destino.id, alunoId: aluno.id });
        if (opcoes.criarFagas) {
          const corpo = sanearFaga(corpoDeFagaDoAluno(destino, aluno));
          if (typeof corpo === "string") return corpo;
          fagasNovas.push({ id: opcoes.novoId(), unidade, ...corpo, criadoEm: agora, alteradoEm: agora, criadoPor: autor });
        }
      }
    }
  }

  // Quem estava numa turma e não aparece na planilha.
  for (const t of trabalho.values()) {
    if (novas.has(t.id)) continue;
    const ausentes = t.alunos.filter((a) => !vistos.has(semAcento(a.nome)));
    if (!ausentes.length) continue;
    resumoDe(t).ausentes = ausentes.map((a) => a.nome);
    if (opcoes.removerAusentes) {
      t.alunos = t.alunos.filter((a) => vistos.has(semAcento(a.nome)));
      mexidas.add(t.id);
      for (const a of ausentes) {
        const faga = fagasPorAluno.get(`${t.id}|${a.id}`);
        if (faga) fagasMexidas.set(faga.id, { ...faga, turmaId: undefined, alunoId: undefined, alteradoEm: agora });
      }
    }
  }

  for (const t of trabalho.values()) if (t.alunos.length > LIMITES_TURMA.alunos) return `A turma «${t.nome}» passaria de ${LIMITES_TURMA.alunos} alunos.`;
  const turmas = [...mexidas].map((id) => ({ ...trabalho.get(id)!, alteradoEm: agora }));
  return { turmas, fagasNovas, fagasAlteradas: [...fagasMexidas.values()], resumo: [...resumos.values()].filter((r) => r.novos.length || r.movidos.length || r.atualizados || r.ausentes.length || r.nova) };
}
