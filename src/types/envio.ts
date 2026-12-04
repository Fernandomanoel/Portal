import type { AreaId, PermissaoId } from "./acesso.js";

/**
 * Formatos trocados entre a prova, a área do professor e o servidor
 * (`servidor/`). Um arquivo só para os dois lados não divergirem.
 */

/** Saída da prova travada: trocou de aba, de janela ou saiu da tela cheia. */
export interface SaidaProva {
  em: string;
  motivo: "aba" | "janela" | "tela-cheia";
  /** Preenchidos quando o professor liberou a prova de novo. */
  liberadaEm?: string;
  liberadaPor?: string;
}

export interface ArquivoEnviado {
  nome: string;
  tipo: string;
  tamanho: number;
  /** Caminho interno no armazenamento; o professor baixa pela rota do envio. */
  caminho: string;
}

export interface Envio {
  id: string;
  /** Caminho do `.prova.ts` dentro de `provasInterativas/` ("IA/prompts"). */
  provaId: string;
  provaTitulo: string;
  tipoProva: "multipla_escolha" | "descritiva" | "pratica" | "mista" | "autocorrigida" | "escrita";
  nomeAluno: string;
  /** Unidade que liberou a prova (senha da aba Provas). Envios antigos não têm: valem como a unidade padrão. */
  unidade?: string;
  /** Área da prova (a pasta `Ingles/` é de Inglês). Envios antigos não têm: valem como Informática. */
  area?: AreaId;
  iniciadaEm: string;
  enviadaEm: string;
  /** Múltipla escolha: índice escolhido por questão. Descritiva: o texto.
   *  Mista: mistura os dois, na ordem das perguntas da prova. */
  respostas: (number | string | null)[];
  /** Prova autocorrigida: quantos testes cada questão gastou. */
  tentativas?: number[];
  /** Múltipla escolha e mista, corrigida pelo servidor no envio. `aRevisar`
   *  só existe na mista: quantas dissertativas não bateram com nenhuma
   *  resposta aceita (a nota fica pendente até o professor conferir). */
  correcao?: { acertos: number; total: number; aRevisar?: number };
  /** 0 a 10. Nula até o professor corrigir (descritiva, escrita e prática). */
  nota: number | null;
  comentario?: string;
  /** Prova escrita (Inglês): pontos que o professor deu a cada questão, na ordem da prova; null = ainda não corrigida. */
  pontosQuestoes?: (number | null)[];
  corrigidaEm?: string;
  corrigidaPor?: string;
  arquivo?: ArquivoEnviado;
  saidas: SaidaProva[];
  /** O envio e o arquivo somem do banco nesta data (7 dias depois do envio). */
  apagarEm: string;
}

/** O que o aluno recebe depois de enviar: sem gabarito, sem respostas. */
export interface ReciboEnvio {
  id: string;
  nota: number | null;
  correcao?: { acertos: number; total: number; aRevisar?: number };
  enviadaEm: string;
}

export interface Professor {
  usuario: string;
  nome: string;
  /** Id da unidade do professor; `*` é a coordenação, que vê todas. */
  unidade: string;
  /** Só em usuário cadastrado pela tela: as unidades liberadas (`*` = todas). Sem isso vale `unidade`. */
  unidades?: string[];
  /** Sem isso valem as permissões padrão. */
  permissoes?: PermissaoId[];
  /** Sem isso o usuário é de Informática. */
  areas?: AreaId[];
  /** Professor da variável PROFESSORES com `"administrador": true`: pode gerenciar usuários. */
  administrador?: boolean;
  origem?: "variavel" | "cadastro";
}

/** Mesmo formato de `LancarNotaInput` em contrato/api.ts. */
export interface LancarNotaInput {
  nota: number;
  comentario?: string;
}

/** Correção da prova escrita: o mesmo contrato da nota, mais os pontos de cada questão (opcional). */
export interface LancarNotaEscritaInput extends LancarNotaInput {
  pontosQuestoes?: (number | null)[];
}

export const DIAS_GUARDADOS = 3;
export const LIMITE_ARQUIVO_MB = 4;
