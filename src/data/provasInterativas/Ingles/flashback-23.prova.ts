import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 23 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 23 - WRITTEN TEST",
  "tema": {
    "de": "#ddd0fb",
    "para": "#d4a4f4",
    "destaque": "#472791",
    "forma": "riscos",
    "angulo": 175
  },
  "tarefas": [
    {
      "titulo": "1. Complete the sentences with who, which, when, and where.",
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "The mayor, ________ told us not to panic, was the first to leave town after the incidents.",
          "opcoes": [
            "who",
            "which",
            "when",
            "where"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "The place ________ you live is famous all over the country.",
          "opcoes": [
            "who",
            "which",
            "when",
            "where"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "I don’t know ________ she came from, but it’s certainly from another state.",
          "opcoes": [
            "who",
            "which",
            "when",
            "where"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "Is this that car ________ has auto park assist?",
          "opcoes": [
            "when",
            "where",
            "which",
            "who"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "There will come a time ________ you’ll regret being so rude to your mother.",
          "opcoes": [
            "who",
            "where",
            "when",
            "which"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.6",
          "tipo": "escolha",
          "enunciado": "1492 was the year ________ Columbus got to America.",
          "opcoes": [
            "who",
            "where",
            "when",
            "which"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.7",
          "tipo": "escolha",
          "enunciado": "I don't know what her favorite color is, but it’s certainly one ________ stands out.",
          "opcoes": [
            "who",
            "which",
            "where",
            "when"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.8",
          "tipo": "escolha",
          "enunciado": "The man ________ lived here has moved to the country side.",
          "opcoes": [
            "who",
            "where",
            "when",
            "which"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.9",
          "tipo": "escolha",
          "enunciado": "This living room is bigger than the house ________ I live.",
          "opcoes": [
            "who",
            "when",
            "where",
            "which"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.10",
          "tipo": "escolha",
          "enunciado": "That’s the woman ________ told me about the accident.",
          "opcoes": [
            "who",
            "where",
            "when",
            "which"
          ],
          "pontos": 5.26
        }
      ]
    },
    {
      "titulo": "2. Rewrite the sentences substituting the parts in bold with to be supposed to in the correct form.",
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "texto",
          "enunciado": "What are you doing here? **You shouldn’t** have left the house without my permission.",
          "pontos": 5.26
        },
        {
          "rotulo": "2.2",
          "tipo": "texto",
          "enunciado": "As a teacher, **she needs to make sure** that all students get good grades on the SAT.",
          "pontos": 5.26
        },
        {
          "rotulo": "2.3",
          "tipo": "texto",
          "enunciado": "**You didn’t have to** give her all your money. She could have worked to make some.",
          "pontos": 5.26
        },
        {
          "rotulo": "2.4",
          "tipo": "texto",
          "enunciado": "**Is it my obligation** to know how many people are coming to the party?",
          "pontos": 5.26
        },
        {
          "rotulo": "2.5",
          "tipo": "texto",
          "enunciado": "**Kids shouldn’t** be in charge of such a delicate situation.",
          "pontos": 5.26
        },
        {
          "rotulo": "2.6",
          "tipo": "texto",
          "enunciado": "**I thought you were responsible for** making this all happen without any supervision.",
          "pontos": 5.26
        },
        {
          "rotulo": "2.7",
          "tipo": "texto",
          "enunciado": "**Shouldn’t you** be driving our kids to school? I think they’re already late.",
          "pontos": 5.26
        },
        {
          "rotulo": "2.8",
          "tipo": "texto",
          "enunciado": "Kids **shouldn’t** be left unsupervised.",
          "pontos": 5.26
        }
      ]
    },
    {
      "titulo": "COMPOSITION:",
      "instrucoes": [],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "You’re considering running for mayor. Write electors a letter telling them why they should vote for you, and explaining your plans for the city if you are elected.",
          "pontos": 5.32,
          "linhas": 10,
          "placeholder": "Write your text here…"
        }
      ]
    }
  ]
};

export default prova;
