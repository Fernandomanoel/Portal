import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type FormEvent } from "react";

import { CabecalhoPagina } from "@/components/CabecalhoPagina";
import { Icone } from "@/components/Icone";
import { FagaImpressao } from "@/components/faga/FagaImpressao";
import { FagaTrilha } from "@/components/faga/FagaTrilha";
import { AtualizarFaga } from "@/components/faga/AtualizarFaga";
import { DialogoRapido, type PedidoDialogo } from "@/components/faga/DialogoRapido";
import { ImportarFaga } from "@/components/faga/ImportarFaga";
import { useMenuContexto, type ItemMenu } from "@/components/faga/MenuContexto";
import { apagarFaga, apagarTurma, criarFaga, dadosDaFaga, listarFagas, listarTurmas, salvarFaga, salvarTurma, transferirFaga, transferirTurma, type DadosFagaEnvio } from "@/lib/apiFagas";
import { ErroApi, listarUnidades } from "@/lib/apiProvas";
import { descricaoDaTurma, modeloDoLivro } from "@/lib/modeloFaga";
import { MODELOS_FAGA } from "@/data/modelosFaga";
import { normalizar } from "@/lib/busca";
import { CONFIG_MODULOS_INGLES, DIAS_DA_SEMANA, faixaConcluida, LIMITES_FAGA, type Faga, type FaixaFaga, type Turma } from "@/types/faga";
import type { Unidade } from "@/types/unidade";
import { TurmaFaga } from "./TurmaFaga";
import { useProfessor } from "./ProfessorLayout";
import estilos from "./ProfessorFagaPage.module.css";

const novoId = () => crypto.randomUUID().replace(/-/g, "").slice(0, 12);

const vazia = (): DadosFagaEnvio => ({
  aluno: "",
  livro: "",
  etapaInicio: "",
  etapaFim: "",
  horas: "",
  faixas: [],
  config: { ...CONFIG_MODULOS_INGLES },
  autoavaliacao: true,
  topicos: [],
});

const resumo = (f: Faga) => {
  const atividades = f.faixas.flatMap((x) => x.atividades);
  return { feitas: atividades.filter((a) => a.feita).length, total: atividades.length };
};

type Aberta = { id: string | null; dados: DadosFagaEnvio; original: string };

export function ProfessorFagaPage() {
  const { sessaoVencida, unidadeAtual } = useProfessor();
  const [fagas, definirFagas] = useState<Faga[] | null>(null);
  const [erro, definirErro] = useState<string | null>(null);
  const [turmas, definirTurmas] = useState<Turma[]>([]);
  const [aberta, definirAberta] = useState<Aberta | null>(null);
  const [turmaAberta, definirTurmaAberta] = useState<{ turma: Turma | null } | null>(null);
  const [busca, definirBusca] = useState("");
  const rolagem = useRef(0);
  const origemTurma = useRef<string | null>(null);
  const [importando, definirImportando] = useState(false);
  const [atualizando, definirAtualizando] = useState(false);
  const [aviso, definirAviso] = useState<string | null>(null);
  const [pedido, definirPedido] = useState<PedidoDialogo | null>(null);
  const [unidades, definirUnidades] = useState<Unidade[]>([]);
  const { menu, noPonto, noBotao } = useMenuContexto();

  const tratar = useCallback(
    (falha: unknown, padrao: string) => {
      if (falha instanceof ErroApi && falha.status === 401) sessaoVencida();
      else definirErro(falha instanceof ErroApi ? falha.message : padrao);
    },
    [sessaoVencida],
  );

  const carregar = useCallback(async () => {
    try {
      const [f, t] = await Promise.all([listarFagas(), listarTurmas()]);
      definirFagas(f.dados);
      definirTurmas(t.dados);
      definirErro(null);
      return t.dados;
    } catch (falha) {
      tratar(falha, "Não foi possível carregar as FAGAs.");
    }
    return null;
  }, [tratar]);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  useEffect(() => {
    listarUnidades().then(definirUnidades).catch(() => definirUnidades([]));
  }, []);

  const visiveis = useMemo(() => {
    const termo = normalizar(busca);
    return (fagas ?? []).filter((f) => !termo || normalizar(`${f.aluno} ${f.livro}`).includes(termo));
  }, [fagas, busca]);
  const idsDeTurma = useMemo(() => new Set(turmas.map((t) => t.id)), [turmas]);
  const avulsas = visiveis.filter((f) => !f.turmaId || !idsDeTurma.has(f.turmaId));
  const turmasVisiveis = useMemo(() => {
    const termo = normalizar(busca);
    return turmas.filter((t) => !termo || normalizar(`${t.nome} ${t.alunos.map((a) => `${a.nome} ${a.livro ?? ""}`).join(" ")}`).includes(termo));
  }, [turmas, busca]);

  function abrir(f: Faga | null) {
    const dados = f ? dadosDaFaga(f) : vazia();
    definirAberta({ id: f?.id ?? null, dados, original: JSON.stringify(dados) });
  }

  const naLista = !importando && !atualizando && !turmaAberta && !aberta && fagas !== null;
  useLayoutEffect(() => {
    if (naLista) window.scrollTo(0, rolagem.current);
    else window.scrollTo(0, 0);
  }, [naLista]);
  const guardarRolagem = () => {
    rolagem.current = window.scrollY;
  };

  if (atualizando) {
    return (
      <AtualizarFaga
        semUnidade={unidadeAtual === null}
        tratar={tratar}
        aoVoltar={() => definirAtualizando(false)}
        aoConcluir={(mensagem) => {
          definirAtualizando(false);
          definirAviso(mensagem);
          void carregar();
        }}
      />
    );
  }

  if (importando) {
    return (
      <ImportarFaga
        turmasExistentes={turmas}
        semUnidade={unidadeAtual === null}
        tratar={tratar}
        aoVoltar={() => definirImportando(false)}
        aoConcluir={(mensagem) => {
          definirImportando(false);
          definirAviso(mensagem);
          void carregar();
        }}
      />
    );
  }

  if (turmaAberta) {
    return (
      <TurmaFaga
        key={turmaAberta.turma?.id ?? "nova"}
        turma={turmaAberta.turma}
        fagas={fagas ?? []}
        semUnidade={turmaAberta.turma === null && unidadeAtual === null}
        tratar={tratar}
        aoAbrirFaga={(f) => {
          origemTurma.current = turmaAberta.turma?.id ?? null;
          definirTurmaAberta(null);
          abrir(f);
        }}
        aoVoltar={() => {
          definirTurmaAberta(null);
          void carregar();
        }}
      />
    );
  }

  if (aberta) {
    return (
      <Editor
        key={aberta.id ?? "nova"}
        aberta={aberta}
        turma={turmas.find((t) => t.id === fagas?.find((f) => f.id === aberta.id)?.turmaId) ?? null}
        unidadeDaFaga={fagas?.find((f) => f.id === aberta.id)?.unidade ?? null}
        semUnidade={aberta.id === null && unidadeAtual === null}
        tratar={tratar}
        aoVoltar={() => {
          definirAberta(null);
          const origem = origemTurma.current;
          origemTurma.current = null;
          void carregar().then((lista) => {
            const turma = origem ? lista?.find((t) => t.id === origem) : undefined;
            if (turma) definirTurmaAberta({ turma });
          });
        }}
      />
    );
  }

  const abrirTurma = (t: Turma) => {
    guardarRolagem();
    definirTurmaAberta({ turma: t });
  };
  const abrirAvulsa = (f: Faga) => {
    origemTurma.current = null;
    guardarRolagem();
    abrir(f);
  };
  const aposAcao = (mensagem: string) => async () => {
    definirAviso(mensagem);
    await carregar();
  };
  const unidadesDestino = async (atual: string) => (await listarUnidades()).filter((u) => u.id !== atual).map((u) => ({ valor: u.id, rotulo: u.nome }));

  const itensTurma = (t: Turma): ItemMenu[] => [
    { rotulo: "Abrir turma", icone: "seta-direita", aoEscolher: () => abrirTurma(t) },
    {
      rotulo: "Renomear",
      icone: "lapis",
      aoEscolher: () =>
        definirPedido({
          titulo: "Renomear turma",
          campo: { rotulo: "Novo nome", valor: t.nome },
          confirmar: "Renomear",
          aoConfirmar: async (nome) => {
            await salvarTurma(t.id, { nome, tipo: t.tipo, config: t.config, dias: t.dias, horario: t.horario, alunos: t.alunos });
            await aposAcao("Turma renomeada.")();
          },
        }),
    },
    {
      rotulo: "Mover para outra unidade",
      icone: "seta-direita",
      aoEscolher: async () => {
        const itens = await unidadesDestino(t.unidade ?? "").catch(() => []);
        if (!itens.length) return definirAviso("Não há outra unidade disponível.");
        definirPedido({
          titulo: `Mover «${t.nome}»`,
          texto: "A turma e as FAGAs dos alunos vão juntas e deixam de aparecer nesta unidade.",
          escolha: { rotulo: "Unidade de destino", itens },
          confirmar: "Mover",
          aoConfirmar: async (unidade) => {
            await transferirTurma(t.id, unidade);
            await aposAcao("Turma movida.")();
          },
        });
      },
    },
    { rotulo: "Atualizar com planilha…", icone: "recomecar", separar: true, aoEscolher: () => { guardarRolagem(); definirAviso(null); definirAtualizando(true); } },
    {
      rotulo: "Apagar turma",
      icone: "lixeira",
      perigo: true,
      separar: true,
      aoEscolher: () =>
        definirPedido({
          titulo: `Apagar «${t.nome}»?`,
          texto: "As FAGAs dos alunos não são apagadas: ficam na lista de alunos sem turma.",
          confirmar: "Apagar turma",
          perigo: true,
          aoConfirmar: async () => {
            await apagarTurma(t.id);
            await aposAcao("Turma apagada. As FAGAs continuam em «Alunos sem turma».")();
          },
        }),
    },
  ];

  const itensAvulsa = (f: Faga): ItemMenu[] => [
    { rotulo: "Abrir FAGA", icone: "seta-direita", aoEscolher: () => abrirAvulsa(f) },
    {
      rotulo: "Renomear aluno",
      icone: "lapis",
      aoEscolher: () =>
        definirPedido({
          titulo: "Renomear aluno",
          campo: { rotulo: "Nome do aluno", valor: f.aluno },
          confirmar: "Renomear",
          aoConfirmar: async (aluno) => {
            await salvarFaga(f.id, { ...dadosDaFaga(f), aluno });
            await aposAcao("Aluno renomeado.")();
          },
        }),
    },
    ...(turmas.some((t) => t.unidade === f.unidade)
      ? [
          {
            rotulo: "Colocar numa turma",
            icone: "pessoas" as const,
            aoEscolher: () =>
              definirPedido({
                titulo: `Colocar ${f.aluno} numa turma`,
                escolha: { rotulo: "Turma", itens: turmas.filter((t) => t.unidade === f.unidade).map((t) => ({ valor: t.id, rotulo: t.nome })) },
                confirmar: "Colocar",
                aoConfirmar: async (turmaId) => {
                  const turma = turmas.find((t) => t.id === turmaId);
                  if (!turma) return;
                  const alunoId = novoId();
                  await salvarTurma(turma.id, { nome: turma.nome, tipo: turma.tipo, config: turma.config, dias: turma.dias, horario: turma.horario, alunos: [...turma.alunos, { id: alunoId, nome: f.aluno, livro: f.livro }] });
                  await salvarFaga(f.id, { ...dadosDaFaga(f), turmaId: turma.id, alunoId });
                  await aposAcao(`${f.aluno} entrou em ${turma.nome}.`)();
                },
              }),
          },
        ]
      : []),
    {
      rotulo: "Mover para outra unidade",
      icone: "seta-direita",
      aoEscolher: async () => {
        const itens = await unidadesDestino(f.unidade).catch(() => []);
        if (!itens.length) return definirAviso("Não há outra unidade disponível.");
        definirPedido({
          titulo: `Mover a FAGA de ${f.aluno}`,
          escolha: { rotulo: "Unidade de destino", itens },
          confirmar: "Mover",
          aoConfirmar: async (unidade) => {
            await transferirFaga(f.id, unidade);
            await aposAcao("FAGA movida.")();
          },
        });
      },
    },
    {
      rotulo: "Apagar FAGA",
      icone: "lixeira",
      perigo: true,
      separar: true,
      aoEscolher: () =>
        definirPedido({
          titulo: `Apagar a FAGA de ${f.aluno}?`,
          texto: "Isso apaga as aulas e as marcações dessa ficha. Não dá para desfazer.",
          confirmar: "Apagar FAGA",
          perigo: true,
          aoConfirmar: async () => {
            await apagarFaga(f.id);
            await aposAcao("FAGA apagada.")();
          },
        }),
    },
  ];

  const menuPlanilha: ItemMenu[] = [
    { rotulo: "Importar planilha nova", icone: "planilha", aoEscolher: () => { guardarRolagem(); definirAviso(null); definirImportando(true); } },
    { rotulo: "Atualizar turmas existentes", icone: "recomecar", aoEscolher: () => { guardarRolagem(); definirAviso(null); definirAtualizando(true); } },
  ];

  const ordemDia = (t: Turma) => Math.min(...t.dias.map((d) => (d + 6) % 7), 7);
  const turmasOrdenadas = [...turmasVisiveis].sort((a, b) => ordemDia(a) - ordemDia(b) || a.horario.localeCompare(b.horario) || a.nome.localeCompare(b.nome, "pt-BR"));
  const diasTexto = (t: Turma) => DIAS_DA_SEMANA.filter((d) => t.dias.includes(d.id)).map((d) => d.curto).join(" e ");

  const renderTurmas = (listaT: Turma[]) => (
    <ul className={estilos.linhas}>
      {listaT.map((t) => {
        const daTurma = (fagas ?? []).filter((f) => f.turmaId === t.id);
        const atividades = daTurma.flatMap((f) => f.faixas.flatMap((x) => x.atividades));
        const pct = atividades.length ? Math.round((atividades.filter((a) => a.feita).length / atividades.length) * 100) : 0;
        const itens = itensTurma(t);
        return (
          <li key={t.id} className={estilos.linha} onContextMenu={noPonto(itens)}>
            <button type="button" className={estilos.principal} onClick={() => abrirTurma(t)}>
              <span className={estilos.nome}>
                {t.nome}
                {t.tipo === "speed" && <em className={estilos.selo}>Speed</em>}
              </span>
              <span className={estilos.detalhe}>
                {diasTexto(t) || "Dias não definidos"}
                {t.horario ? ` · ${t.horario}` : ""}
              </span>
              <span className={estilos.numero}>
                {t.alunos.length} aluno(s)
                <small>{daTurma.length} com FAGA</small>
              </span>
              <span className={estilos.avanco}>
                <span className={estilos.progresso} aria-hidden="true">
                  <span style={{ width: `${pct}%` }} />
                </span>
                <small>{pct}%</small>
              </span>
            </button>
            <button type="button" className={estilos.mais} aria-label={`Ações da turma ${t.nome}`} aria-haspopup="menu" onClick={noBotao(itens)}>
              <Icone nome="mais-opcoes" tamanho={18} />
            </button>
          </li>
        );
      })}
    </ul>
  );
  const renderAvulsas = (listaA: Faga[]) => (
    <ul className={estilos.linhas}>
      {listaA.map((f) => {
        const { feitas, total } = resumo(f);
        const pct = total ? Math.round((feitas / total) * 100) : 0;
        const itens = itensAvulsa(f);
        return (
          <li key={f.id} className={estilos.linha} onContextMenu={noPonto(itens)}>
            <button type="button" className={estilos.principal} onClick={() => abrirAvulsa(f)}>
              <span className={estilos.nome}>{f.aluno}</span>
              <span className={estilos.detalhe}>{f.livro || "Livro não informado"}</span>
              <span className={estilos.numero}>
                {f.faixas.length} aula(s)
                <small>
                  {feitas} de {total} atividades
                </small>
              </span>
              <span className={estilos.avanco}>
                <span className={estilos.progresso} aria-hidden="true">
                  <span style={{ width: `${pct}%` }} />
                </span>
                <small>{pct}%</small>
              </span>
            </button>
            <button type="button" className={estilos.mais} aria-label={`Ações da FAGA de ${f.aluno}`} aria-haspopup="menu" onClick={noBotao(itens)}>
              <Icone nome="mais-opcoes" tamanho={18} />
            </button>
          </li>
        );
      })}
    </ul>
  );
  const nomeUnidade = (id: string) => unidades.find((u) => u.id === id)?.nome ?? id;
  const idsUnidades = [...new Set([...unidades.map((u) => u.id), ...turmasOrdenadas.map((t) => t.unidade), ...avulsas.map((f) => f.unidade)])].filter(Boolean);

  return (
    <>
      <CabecalhoPagina titulo="FAGA" texto="Fichas de acompanhamento dos alunos de Inglês." />
      {erro && (
        <p className={estilos.erro} role="alert">
          <Icone nome="alerta" tamanho={16} />
          {erro}
        </p>
      )}
      {aviso && (
        <p className={estilos.aviso} role="status">
          {aviso}
        </p>
      )}
      <div className={estilos.barra}>
        <button type="button" className={estilos.primario} onClick={() => definirTurmaAberta({ turma: null })}>
          <Icone nome="mais" tamanho={16} />
          Nova turma
        </button>
        <button type="button" className={estilos.secundario} onClick={() => abrir(null)}>
          <Icone nome="mais" tamanho={16} />
          FAGA avulsa
        </button>
        <button type="button" className={estilos.secundario} onClick={noBotao(menuPlanilha)} aria-haspopup="menu">
          <Icone nome="planilha" tamanho={16} />
          Planilha
          <Icone nome="seta-baixo" tamanho={14} />
        </button>
        <label className={estilos.busca}>
          <Icone nome="busca" tamanho={16} />
          <input type="search" value={busca} onChange={(e) => definirBusca(e.target.value)} placeholder="Buscar aluno, turma ou livro" aria-label="Buscar aluno, turma ou livro" />
        </label>
      </div>

      {fagas === null ? (
        <p aria-live="polite">Carregando…</p>
      ) : unidadeAtual === null ? (
        <>
          <p className={estilos.dica}>Todas as unidades: cada unidade fica separada abaixo. Escolha uma unidade no alto da página para criar turmas ou atualizar com planilha.</p>
          {idsUnidades.map((uid) => {
            const ts = turmasOrdenadas.filter((t) => t.unidade === uid);
            const as = avulsas.filter((f) => f.unidade === uid);
            if (!ts.length && !as.length) return null;
            return (
              <details key={uid} className={estilos.unidade} open>
                <summary>
                  <strong>{nomeUnidade(uid)}</strong>
                  <span>
                    {ts.length} turma(s) · {ts.reduce((n, t) => n + t.alunos.length, 0) + as.length} aluno(s)
                  </span>
                </summary>
                {ts.length > 0 && (
                  <>
                    <h3 className={estilos.secaoMenor}>Turmas</h3>
                    {renderTurmas(ts)}
                  </>
                )}
                {as.length > 0 && (
                  <>
                    <h3 className={estilos.secaoMenor}>Alunos sem turma</h3>
                    {renderAvulsas(as)}
                  </>
                )}
              </details>
            );
          })}
          {turmasOrdenadas.length === 0 && avulsas.length === 0 && <p className={estilos.vazio}>Nada encontrado.</p>}
        </>
      ) : (
        <>
          <h2 className={estilos.secao}>
            Turmas <span>{turmasVisiveis.length}</span>
          </h2>
          {turmasOrdenadas.length === 0 ? (
            <p className={estilos.vazio}>{turmas.length ? "Nenhuma turma com esse nome." : "Nenhuma turma ainda. Use «Nova turma» ou «Planilha»."}</p>
          ) : (
            renderTurmas(turmasOrdenadas)
          )}

          <h2 className={estilos.secao}>
            Alunos sem turma <span>{avulsas.length}</span>
          </h2>
          {avulsas.length === 0 ? (
            <p className={estilos.vazio}>{fagas.length ? "Todos os alunos estão em turmas." : "Nenhuma FAGA avulsa."}</p>
          ) : (
            renderAvulsas(avulsas)
          )}
        </>
      )}
      {menu}
      {pedido && <DialogoRapido pedido={pedido} aoFechar={() => definirPedido(null)} />}
    </>
  );
}

function Editor({ aberta, turma, unidadeDaFaga, semUnidade, tratar, aoVoltar }: { aberta: Aberta; turma: Turma | null; unidadeDaFaga: string | null; semUnidade: boolean; tratar: (f: unknown, p: string) => void; aoVoltar: () => void }) {
  const [id, definirId] = useState(aberta.id);
  const [dados, definirDados] = useState<DadosFagaEnvio>(aberta.dados);
  const [original, definirOriginal] = useState(aberta.original);
  const [salvando, definirSalvando] = useState(false);
  const [mensagem, definirMensagem] = useState<string | null>(null);
  const [apagando, definirApagando] = useState(false);
  const [faixaApagando, definirFaixaApagando] = useState<string | null>(null);
  const [unidades, definirUnidades] = useState<Unidade[]>([]);
  const [destino, definirDestino] = useState("");
  const sujo = JSON.stringify(dados) !== original;

  useEffect(() => {
    if (id) listarUnidades().then(definirUnidades).catch(() => definirUnidades([]));
  }, [id]);

  useEffect(() => {
    if (!sujo) return;
    const avisar = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", avisar);
    return () => window.removeEventListener("beforeunload", avisar);
  }, [sujo]);

  const mudar = (parcial: Partial<DadosFagaEnvio>) => definirDados((d) => ({ ...d, ...parcial }));
  const mudarFaixa = (faixaId: string, parcial: Partial<FaixaFaga>) => mudar({ faixas: dados.faixas.map((f) => (f.id === faixaId ? { ...f, ...parcial } : f)) });

  function adicionarFaixa(base?: FaixaFaga) {
    const nova: FaixaFaga = base
      ? { ...base, id: novoId(), titulo: `${base.titulo} (cópia)`.trim(), inicio: "", fim: "", atividades: base.atividades.map((a) => ({ id: novoId(), rotulo: a.rotulo, feita: false })) }
      : { id: novoId(), titulo: "", bloco: dados.faixas.at(-1)?.bloco ?? "", inicio: "", fim: "", professor: dados.faixas.at(-1)?.professor ?? "", atividades: [] };
    if (dados.faixas.length >= LIMITES_FAGA.faixas) return definirMensagem(`A FAGA aceita até ${LIMITES_FAGA.faixas} faixas.`);
    mudar({ faixas: base ? [...dados.faixas.slice(0, dados.faixas.indexOf(base) + 1), nova, ...dados.faixas.slice(dados.faixas.indexOf(base) + 1)] : [...dados.faixas, nova] });
  }

  function aplicarModelo(livro: string) {
    const modelo = modeloDoLivro(livro);
    if (modelo) mudar({ livro: modelo.livro, faixas: modelo.faixas, topicos: modelo.topicos, config: modelo.config });
  }

  async function transferir() {
    if (!id || !destino) return;
    const alvo = unidades.find((u) => u.id === destino)?.nome ?? destino;
    if (!window.confirm(`Transferir a FAGA de ${dados.aluno} para ${alvo}? Ela deixa de aparecer nesta unidade${turma ? " e sai da turma" : ""}.`)) return;
    try {
      await transferirFaga(id, destino);
      aoVoltar();
    } catch (falha) {
      tratar(falha, "Não foi possível transferir a FAGA.");
      definirMensagem(falha instanceof ErroApi ? falha.message : "Não foi possível transferir a FAGA.");
    }
  }

  function mover(indice: number, delta: number) {
    const destino = indice + delta;
    if (destino < 0 || destino >= dados.faixas.length) return;
    const lista = [...dados.faixas];
    [lista[indice], lista[destino]] = [lista[destino], lista[indice]];
    mudar({ faixas: lista });
  }

  async function salvar(evento?: FormEvent) {
    evento?.preventDefault();
    definirSalvando(true);
    definirMensagem(null);
    try {
      const salva = id ? await salvarFaga(id, dados) : await criarFaga(dados);
      definirId(salva.id);
      definirOriginal(JSON.stringify(dadosDaFaga(salva)));
      definirMensagem("FAGA salva.");
    } catch (falha) {
      tratar(falha, "Não foi possível salvar a FAGA.");
      definirMensagem(falha instanceof ErroApi ? falha.message : "Não foi possível salvar a FAGA.");
    } finally {
      definirSalvando(false);
    }
  }

  async function excluir() {
    if (id) {
      try {
        await apagarFaga(id);
      } catch (falha) {
        tratar(falha, "Não foi possível excluir a FAGA.");
        definirApagando(false);
        return;
      }
    }
    aoVoltar();
  }

  const voltar = () => {
    if (sujo && !window.confirm("Há alterações sem salvar. Sair mesmo assim?")) return;
    aoVoltar();
  };

  return (
    <form onSubmit={salvar}>
      <CabecalhoPagina titulo={id ? "FAGA do aluno" : "Nova FAGA"} texto={turma ? `Turma: ${turma.nome} (${descricaoDaTurma(turma)}). Marque o que o aluno concluiu e salve antes de sair.` : "Preencha os dados, monte as aulas e marque o que o aluno concluiu. Salve antes de sair."} />

      {semUnidade && (
        <p className={estilos.erro} role="alert">
          <Icone nome="alerta" tamanho={16} />
          Escolha a unidade do aluno no alto da página antes de salvar uma FAGA nova.
        </p>
      )}

      <div className={estilos.barra}>
        <button type="button" className={estilos.secundario} onClick={voltar}>
          <Icone nome="seta-esquerda" tamanho={16} />
          Voltar à lista
        </button>
        <button type="submit" className={estilos.primario} disabled={salvando || !sujo || !dados.aluno.trim() || semUnidade}>
          {salvando ? "Salvando…" : sujo ? "Salvar alterações" : "Tudo salvo"}
        </button>
        <button type="button" className={estilos.secundario} onClick={() => window.print()} disabled={!dados.aluno.trim()}>
          <Icone nome="imprimir" tamanho={16} />
          Imprimir FAGA
        </button>
        {id &&
          (apagando ? (
            <span className={estilos.confirmar}>
              Excluir esta FAGA?
              <button type="button" className={estilos.perigo} onClick={() => void excluir()}>
                Sim, excluir
              </button>
              <button type="button" className={estilos.secundario} onClick={() => definirApagando(false)}>
                Cancelar
              </button>
            </span>
          ) : (
            <button type="button" className={estilos.secundario} onClick={() => definirApagando(true)}>
              <Icone nome="lixeira" tamanho={16} />
              Excluir FAGA
            </button>
          ))}
        {mensagem && (
          <span className={estilos.aviso} role="status">
            {mensagem}
          </span>
        )}
      </div>

      <fieldset className={estilos.dados}>
        <legend>Dados do aluno</legend>
        <label className={estilos.largo}>
          Aluno
          <input value={dados.aluno} onChange={(e) => mudar({ aluno: e.target.value })} maxLength={LIMITES_FAGA.texto} required />
        </label>
        <label>
          Livro
          <input value={dados.livro} onChange={(e) => mudar({ livro: e.target.value })} maxLength={LIMITES_FAGA.texto} placeholder="Ex.: FB25" />
        </label>
        <label>
          Início da etapa
          <input type="date" value={dados.etapaInicio} onChange={(e) => mudar({ etapaInicio: e.target.value })} />
        </label>
        <label>
          Fim da etapa
          <input type="date" value={dados.etapaFim} onChange={(e) => mudar({ etapaFim: e.target.value })} />
        </label>
        <label>
          Carga horária
          <input value={dados.horas} onChange={(e) => mudar({ horas: e.target.value })} maxLength={40} placeholder="Ex.: 40 h" />
        </label>
        {dados.faixas.length === 0 && (
          <label className={estilos.largo}>
            Começar de um livro (traz as aulas e atividades da FAGA em papel)
            <select value="" onChange={(e) => aplicarModelo(e.target.value)}>
              <option value="">Em branco: montar à mão</option>
              {[...new Set(MODELOS_FAGA.map((m) => m.colecao))].map((colecao) => (
                <optgroup key={colecao} label={colecao}>
                  {MODELOS_FAGA.filter((m) => m.colecao === colecao).map((m) => (
                    <option key={m.livro} value={m.livro}>
                      {m.livro}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
        )}
        <label className={estilos.marcar}>
          <input type="checkbox" checked={dados.autoavaliacao} onChange={(e) => mudar({ autoavaliacao: e.target.checked })} />
          Imprimir também a folha de autoavaliação
        </label>
      </fieldset>

      <h2 className={estilos.subtitulo}>Aulas</h2>
      {dados.faixas.length === 0 && <p className={estilos.dica}>Nenhuma aula ainda. Adicione a primeira: cada aula tem as suas atividades, que você marca quando o aluno concluir.</p>}

      <ol className={estilos.faixas}>
        {dados.faixas.map((faixa, i) => (
          <li key={faixa.id} className={faixaConcluida(faixa) ? `${estilos.faixa} ${estilos.faixaFeita}` : estilos.faixa}>
            <div className={estilos.faixaCampos}>
              <label className={estilos.largo}>
                Aula
                <input value={faixa.titulo} onChange={(e) => mudarFaixa(faixa.id, { titulo: e.target.value })} maxLength={LIMITES_FAGA.texto} placeholder="Ex.: Unit 73 – First Class" />
              </label>
              <label>
                Bloco
                <input value={faixa.bloco} onChange={(e) => mudarFaixa(faixa.id, { bloco: e.target.value })} maxLength={LIMITES_FAGA.texto} placeholder="Ex.: Unit 73" />
              </label>
              <label>
                Início
                <input type="date" value={faixa.inicio} onChange={(e) => mudarFaixa(faixa.id, { inicio: e.target.value })} />
              </label>
              <label>
                Término
                <input type="date" value={faixa.fim} onChange={(e) => mudarFaixa(faixa.id, { fim: e.target.value })} />
              </label>
              <label>
                Professor
                <input value={faixa.professor} onChange={(e) => mudarFaixa(faixa.id, { professor: e.target.value })} maxLength={LIMITES_FAGA.texto} />
              </label>
            </div>

            <div className={estilos.corpo}>
              <FagaTrilha atividades={faixa.atividades} aoAlternar={(aid) => mudarFaixa(faixa.id, { atividades: faixa.atividades.map((x) => (x.id === aid ? { ...x, feita: !x.feita } : x)) })} />
              <p className={estilos.dicaTrilha}>Clique na bolinha para marcar a atividade como concluída.</p>
            </div>

            <details className={estilos.editar}>
              <summary>Adicionar ou remover atividades desta aula</summary>
            <ul className={estilos.atividades} aria-label={`Atividades de ${faixa.titulo || "aula"}`}>
                {faixa.atividades.map((a) => (
                  <li key={a.id} className={a.feita ? `${estilos.atividade} ${estilos.atividadeFeita}` : estilos.atividade}>
                    <button type="button" aria-pressed={a.feita} onClick={() => mudarFaixa(faixa.id, { atividades: faixa.atividades.map((x) => (x.id === a.id ? { ...x, feita: !x.feita } : x)) })}>
                      <span className={estilos.bolinha} aria-hidden="true">
                        {a.feita && <Icone nome="check" tamanho={12} />}
                      </span>
                      {a.rotulo}
                    </button>
                    <button type="button" className={estilos.tirar} aria-label={`Remover ${a.rotulo}`} onClick={() => mudarFaixa(faixa.id, { atividades: faixa.atividades.filter((x) => x.id !== a.id) })}>
                      <Icone nome="x" tamanho={12} />
                    </button>
                  </li>
                ))}
              </ul>
              <NovaAtividade
                aoAdicionar={(rotulo) => {
                  if (faixa.atividades.length >= LIMITES_FAGA.atividades) return definirMensagem(`Cada aula aceita até ${LIMITES_FAGA.atividades} atividades.`);
                  mudarFaixa(faixa.id, { atividades: [...faixa.atividades, { id: novoId(), rotulo, feita: false }] });
                }}
              />
            </details>

            <div className={estilos.faixaAcoes}>
              <button type="button" className={estilos.mini} onClick={() => mover(i, -1)} disabled={i === 0} aria-label="Subir aula">
                <Icone nome="seta-cima" tamanho={14} />
              </button>
              <button type="button" className={estilos.mini} onClick={() => mover(i, 1)} disabled={i === dados.faixas.length - 1} aria-label="Descer aula">
                <Icone nome="seta-baixo" tamanho={14} />
              </button>
              <button type="button" className={estilos.mini} onClick={() => adicionarFaixa(faixa)}>
                <Icone nome="copiar" tamanho={14} />
                Duplicar aula
              </button>
              {faixaApagando === faixa.id ? (
                <span className={estilos.confirmar}>
                  Excluir esta aula?
                  <button type="button" className={estilos.perigo} onClick={() => { mudar({ faixas: dados.faixas.filter((x) => x.id !== faixa.id) }); definirFaixaApagando(null); }}>
                    Sim, excluir
                  </button>
                  <button type="button" className={estilos.mini} onClick={() => definirFaixaApagando(null)}>
                    Cancelar
                  </button>
                </span>
              ) : (
                <button type="button" className={estilos.mini} onClick={() => definirFaixaApagando(faixa.id)}>
                  <Icone nome="lixeira" tamanho={14} />
                  Excluir aula
                </button>
              )}
            </div>
          </li>
        ))}
      </ol>

      <button type="button" className={estilos.secundario} onClick={() => adicionarFaixa()}>
        <Icone nome="mais" tamanho={16} />
        Adicionar aula
      </button>

      {id && (
        <fieldset className={estilos.transferir}>
          <legend>Mudar de unidade</legend>
          <label>
            Transferir a FAGA de {dados.aluno || "este aluno"} para
            <select value={destino} onChange={(e) => definirDestino(e.target.value)}>
              <option value="">Escolher unidade…</option>
              {unidades
                .filter((u) => u.id !== unidadeDaFaga)
                .map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.nome}
                  </option>
                ))}
            </select>
          </label>
          <button type="button" className={estilos.secundario} onClick={() => void transferir()} disabled={!destino || sujo}>
            Transferir FAGA
          </button>
          {sujo && <small>Salve a FAGA antes de transferir.</small>}
        </fieldset>
      )}

      <FagaImpressao faga={dados} />
    </form>
  );
}

function NovaAtividade({ aoAdicionar }: { aoAdicionar: (rotulo: string) => void }) {
  const [texto, definirTexto] = useState("");
  const adicionar = () => {
    const limpo = texto.trim();
    if (!limpo) return;
    aoAdicionar(limpo.slice(0, 60));
    definirTexto("");
  };
  return (
    <div className={estilos.nova}>
      <input
        value={texto}
        onChange={(e) => definirTexto(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            adicionar();
          }
        }}
        placeholder="Nova atividade (ex.: Grammar) e Enter"
        maxLength={60}
        aria-label="Nova atividade"
      />
      <button type="button" className={estilos.mini} onClick={adicionar} disabled={!texto.trim()}>
        <Icone nome="mais" tamanho={14} />
        Adicionar atividade
      </button>
    </div>
  );
}
