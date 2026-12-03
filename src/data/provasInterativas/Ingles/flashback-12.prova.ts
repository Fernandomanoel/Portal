import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 12 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 12 - WRITTEN TEST",
  "tema": {
    "de": "#d0d3fb",
    "para": "#b7a4f4",
    "destaque": "#272e91",
    "forma": "riscos",
    "angulo": 145
  },
  "tarefas": [
    {
      "titulo": "1. Complete the sentences: (Use WILL)",
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "lacunas",
          "enunciado": "I (run) __________ this weekend.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.2",
          "tipo": "lacunas",
          "enunciado": "They (take a walk) __________ in the park.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.3",
          "tipo": "lacunas",
          "enunciado": "Your fiancé (give) __________ you a ring.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.4",
          "tipo": "lacunas",
          "enunciado": "The receptionist (answer) __________ , because she is busy now.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.5",
          "tipo": "lacunas",
          "enunciado": "I (save) __________ money to buy a new house.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.6",
          "tipo": "lacunas",
          "enunciado": "He (go jogging) __________ because he has a backache.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.7",
          "tipo": "lacunas",
          "enunciado": "You have to decide if you (use) __________ your spare tire.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.8",
          "tipo": "lacunas",
          "enunciado": "The telephone (ring) __________. It's not working properly.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.9",
          "tipo": "lacunas",
          "enunciado": "__________ you (prepare) dinner for Norma?",
          "pontos": 7.14
        },
        {
          "rotulo": "1.10",
          "tipo": "lacunas",
          "enunciado": "__________ they (get married) anymore?",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "2. Write sentences using the information given:",
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "texto",
          "enunciado": "the weather today / as... as... / yesterday",
          "pontos": 2.86
        },
        {
          "rotulo": "2.2",
          "tipo": "texto",
          "enunciado": "Mary / as much as / Norma",
          "pontos": 2.86
        },
        {
          "rotulo": "2.3",
          "tipo": "texto",
          "enunciado": "shoes / in Los Angeles / expensive (superlative form)",
          "pontos": 2.86
        },
        {
          "rotulo": "2.4",
          "tipo": "texto",
          "enunciado": "this restaurant / spicy (superlative form) / food",
          "pontos": 2.86
        }
      ]
    },
    {
      "titulo": "3. Choose the correct option and fill in the blanks:",
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "escolha",
          "enunciado": "Susy: Harold, ________ you come here please? ________ like to talk to you.",
          "opcoes": [
            "will, would",
            "would, will",
            "will, will",
            "would, would"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3.2",
          "tipo": "escolha",
          "enunciado": "Harold: Is everything ok, Susy?\nSusy: Did you ________ my car yesterday?\nHarold: Yes, I did.",
          "opcoes": [
            "use",
            "wear",
            "wore"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3.3",
          "tipo": "escolha",
          "enunciado": "Susy: Did you have problems with it?\nHarold: Yes, but I took it to the mechanic and he said that you knew you ________ have problems with it because it was ________ car you had. Don't you have plans to buy a new car?",
          "opcoes": [
            "would, the worst",
            "will, the worse",
            "would, the worse",
            "will, the worst"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3.4",
          "tipo": "escolha",
          "enunciado": "Susy: I ________ to buy a new car, but I don't have money now.",
          "opcoes": [
            "like",
            "would",
            "would like"
          ],
          "pontos": 2.86
        }
      ]
    },
    {
      "titulo": "4. Composition:",
      "instrucoes": [],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Describe the rooms of your house. Use the words you learned so far.",
          "pontos": 5.72,
          "linhas": 10,
          "placeholder": "Write your text here…"
        }
      ]
    }
  ]
};

export default prova;
