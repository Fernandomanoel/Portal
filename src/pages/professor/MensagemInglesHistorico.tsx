import { useMemo, useState } from "react";

import { Icone } from "@/components/Icone";
import type { Envio } from "@/types/envio";
import estilos from "./MensagemInglesHistorico.module.css";

/** Frases de desempenho por nível. `{A}` vira «Aluno» ou «Aluna» e `{o}` vira «o» ou «a». */
const DESEMPENHO: { nivel: string; frases: string[] }[] = [
  {
    nivel: "Excelente",
    frases: [
      "{A} tem um excelente desempenho. Entende praticamente tudo o que é perguntado e monta frases corretas e naturais, com segurança.",
      "{A} se destaca na turma. Domina o conteúdo do bloco, escreve com clareza e quase não comete erros de gramática.",
      "{A} mostra ótimo desempenho: compreende bem, responde com rapidez e usa o vocabulário do bloco com facilidade.",
    ],
  },
  {
    nivel: "Bom",
    frases: [
      "{A} tem um bom desempenho. Entende a maioria do que é perguntado e, apesar de demorar um pouco para formar frases, as monta bem.",
      "{A} vai bem no bloco. Compreende o que lê e escreve frases corretas, com alguns deslizes que não atrapalham o entendimento.",
      "{A} tem bom desempenho na escrita. Aplica a gramática estudada e só precisa de mais agilidade para responder.",
      "{A} acompanha bem a turma. Tem boa compreensão e boa participação, e vem melhorando a cada aula.",
    ],
  },
  {
    nivel: "Regular",
    frases: [
      "{A} tem um desempenho regular. Entende o básico do que é perguntado, mas ainda precisa revisar a gramática do bloco para escrever com mais segurança.",
      "{A} compreende bem, mas comete erros de gramática na hora de montar as frases. Vale reforçar os exercícios de revisão.",
      "{A} sabe o vocabulário, mas tem dificuldade para organizar as frases. Recomenda-se praticar mais a escrita em casa.",
      "{A} oscila: acerta bem o que é mais simples e erra nas estruturas novas. Com revisão constante, deve evoluir.",
    ],
  },
  {
    nivel: "Precisa melhorar",
    frases: [
      "{A} ainda tem dificuldade em compreender o que é perguntado e em formar frases. Precisa de revisão do conteúdo do bloco e de mais prática.",
      "O desempenho de {o} {a} ficou abaixo do esperado. É importante rever o material, refazer os exercícios e tirar dúvidas em aula.",
      "{A} deixou várias questões sem resposta ou com erros básicos. Sugere-se retomar o bloco com acompanhamento do professor.",
    ],
  },
];

const hojeBr = () => new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
const notaBr = (v: number) => v.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** «8,5» ou «8.5» → número de 0 a 10; null se vazio ou inválido. */
function lerNumero(texto: string): number | null {
  const limpo = texto.trim().replace(",", ".");
  if (!/^\d{1,2}(\.\d{1,2})?$/.test(limpo)) return null;
  const v = Number(limpo);
  return v >= 0 && v <= 10 ? v : null;
}

const mostrar = (texto: string, valido: number | null) => (valido === null ? "(pendente)" : texto.trim().replace(".", ","));

function nivelPadrao(nota: number) {
  return nota >= 9 ? "Excelente" : nota >= 7 ? "Bom" : nota >= 5 ? "Regular" : "Precisa melhorar";
}

/** Registro do histórico do aluno de Inglês: desempenho, data, bloco e as notas, com «(pendente)» no que falta. */
export function MensagemInglesHistorico({ envio }: { envio: Envio }) {
  const notaEscrita = envio.nota ?? 0;
  const [genero, definirGenero] = useState<"Aluno" | "Aluna">("Aluno");
  const [nivel, definirNivel] = useState(nivelPadrao(notaEscrita));
  const [indice, definirIndice] = useState(0);
  const [bloco, definirBloco] = useState("");
  const [data, definirData] = useState(hojeBr());
  const [oral, definirOral] = useState("");
  const [home, definirHome] = useState("");
  const [compl, definirCompl] = useState("");
  const [editada, definirEditada] = useState<string | null>(null);
  const [copiada, definirCopiada] = useState(false);

  const frases = DESEMPENHO.find((n) => n.nivel === nivel)?.frases ?? DESEMPENHO[1].frases;
  const frase = frases[Math.min(indice, frases.length - 1)].replaceAll("{A}", genero).replaceAll("{o}", genero === "Aluna" ? "da" : "do").replaceAll("{a}", genero === "Aluna" ? "aluna" : "aluno");

  const vOral = lerNumero(oral);
  const vHome = lerNumero(home);
  const vCompl = lerNumero(compl);
  const media = useMemo(() => {
    if (vOral === null || vHome === null || vCompl === null) return null;
    const m = (Math.round(notaEscrita * 10) / 10 + vOral + vHome + vCompl) / 4;
    return (Math.round(m * 100) / 100).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 });
  }, [notaEscrita, vOral, vHome, vCompl]);

  const texto =
    editada ??
    `${frase}\n\nData: ${data || "(pendente)"} --> ${bloco.trim() || "(pendente)"}\nNota escrita: ${notaBr(notaEscrita)}          Nota oral: ${mostrar(oral, vOral)}\nHomeworks: ${mostrar(home, vHome)}           Complementares: ${mostrar(compl, vCompl)}\nmédia: ${media ?? "(pendente)"}`;

  const muda = <T,>(definir: (v: T) => void) => (valor: T) => {
    definir(valor);
    definirEditada(null);
    definirCopiada(false);
  };

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      document.querySelector<HTMLTextAreaElement>("#historico-ingles")?.select();
      document.execCommand("copy");
    }
    definirCopiada(true);
  }

  return (
    <section className={estilos.caixa} aria-labelledby="titulo-historico-ingles">
      <h2 id="titulo-historico-ingles" className={estilos.titulo}>
        Mensagem do histórico e da nota
      </h2>
      <p className={estilos.suave}>Escolha o desempenho, preencha o que já tem e copie. O que faltar sai como «(pendente)».</p>

      <div className={estilos.linha} role="group" aria-label="Quem fez a prova">
        {(["Aluno", "Aluna"] as const).map((g) => (
          <button key={g} type="button" className={genero === g ? `${estilos.opcao} ${estilos.ativa}` : estilos.opcao} aria-pressed={genero === g} onClick={() => muda(definirGenero)(g)}>
            {g}
          </button>
        ))}
      </div>

      <div className={estilos.campo}>
        <span>Desempenho</span>
        <div className={estilos.linha} role="group" aria-label="Nível do desempenho">
          {DESEMPENHO.map((n) => (
            <button
              key={n.nivel}
              type="button"
              className={nivel === n.nivel ? `${estilos.opcao} ${estilos.ativa}` : estilos.opcao}
              aria-pressed={nivel === n.nivel}
              onClick={() => {
                muda(definirNivel)(n.nivel);
                definirIndice(0);
              }}
            >
              {n.nivel}
            </button>
          ))}
        </div>
        <label className={estilos.campo}>
          <span>Frase</span>
          <select value={Math.min(indice, frases.length - 1)} onChange={(e) => muda(definirIndice)(Number(e.target.value))}>
            {frases.map((f, i) => (
              <option key={f} value={i}>
                {f.replaceAll("{A}", genero).replaceAll("{o}", genero === "Aluna" ? "da" : "do").replaceAll("{a}", genero === "Aluna" ? "aluna" : "aluno").slice(0, 70)}…
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={estilos.grade}>
        <label className={estilos.campo}>
          <span>Data</span>
          <input value={data} onChange={(e) => muda(definirData)(e.target.value)} maxLength={10} placeholder="17/06/2026" />
        </label>
        <label className={estilos.campo}>
          <span>Livro e bloco</span>
          <input value={bloco} onChange={(e) => muda(definirBloco)(e.target.value)} maxLength={60} placeholder="Book 2a - Bloco 1" />
        </label>
        <label className={estilos.campo}>
          <span>Nota oral</span>
          <input value={oral} onChange={(e) => muda(definirOral)(e.target.value)} inputMode="decimal" maxLength={5} placeholder="pendente" />
        </label>
        <label className={estilos.campo}>
          <span>Homeworks</span>
          <input value={home} onChange={(e) => muda(definirHome)(e.target.value)} inputMode="decimal" maxLength={5} placeholder="pendente" />
        </label>
        <label className={estilos.campo}>
          <span>Complementares</span>
          <input value={compl} onChange={(e) => muda(definirCompl)(e.target.value)} inputMode="decimal" maxLength={5} placeholder="pendente" />
        </label>
        <div className={estilos.campo}>
          <span>Média (nota escrita, oral, homeworks e complementares)</span>
          <output className={estilos.media}>{media ?? "(pendente)"}</output>
        </div>
      </div>

      <label className={estilos.campo}>
        <span>Texto final (pode editar)</span>
        <textarea id="historico-ingles" className={estilos.texto} value={texto} rows={9} onChange={(e) => { definirEditada(e.target.value); definirCopiada(false); }} />
      </label>
      <button type="button" className={estilos.copiar} onClick={copiar}>
        <Icone nome={copiada ? "check" : "copiar"} tamanho={16} />
        {copiada ? "Copiado" : "Copiar mensagem"}
      </button>
    </section>
  );
}
