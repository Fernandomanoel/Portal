import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 10 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 10 - WRITTEN TEST",
  "tema": {
    "de": "#d0d7fb",
    "para": "#afa4f4",
    "destaque": "#273891",
    "forma": "bolhas",
    "angulo": 115
  },
  "tarefas": [
    {
      "titulo": "1. Complete the questions: (use MUST or MUSTN'T)",
      "instrucoes": [
        "Use MUST para obrigações, conselhos fortes ou necessidade.",
        "Use MUSTN’T para proibições (coisas que não se pode fazer)"
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "escolha",
          "enunciado": "This is a secret. You ________ tell anybody.",
          "opcoes": [
            "must",
            "mustn't"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "2",
          "tipo": "escolha",
          "enunciado": "We ________ make any noise in the library.",
          "opcoes": [
            "must",
            "mustn't"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "3",
          "tipo": "escolha",
          "enunciado": "He ________ do his exercises otherwise his teacher will get upset.",
          "opcoes": [
            "must",
            "mustn't"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "4",
          "tipo": "escolha",
          "enunciado": "I ________ hurry or I will miss the bus.",
          "opcoes": [
            "must",
            "mustn't"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "5",
          "tipo": "escolha",
          "enunciado": "Children and adults ________ eat fruit and vegetables.",
          "opcoes": [
            "must",
            "mustn't"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "6",
          "tipo": "escolha",
          "enunciado": "It's his birthday, I ________ make a cake.",
          "opcoes": [
            "must",
            "mustn't"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "7",
          "tipo": "escolha",
          "enunciado": "Tomorrow I have English class. I ________ forget to put everything in the backpack.",
          "opcoes": [
            "must",
            "mustn't"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "8",
          "tipo": "escolha",
          "enunciado": "This movie is great, I ________ tell everybody to watch it!",
          "opcoes": [
            "must",
            "mustn't"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "9",
          "tipo": "escolha",
          "enunciado": "We ________ speak loud at the hospital.",
          "opcoes": [
            "must",
            "mustn't"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "10",
          "tipo": "escolha",
          "enunciado": "I ________ make new plans for my life, I want to change some things.",
          "opcoes": [
            "must",
            "mustn't"
          ],
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "2. Complete the sentences with the correct tense of DO or MAKE:",
      "instrucoes": [
        "Use DO para ações, tarefas ou trabalho.",
        "Use MAKE para produção/criação de algo ou resultados/consequências."
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "lacunas",
          "enunciado": "How many mistakes did you ________ on the test?",
          "pontos": 2.86
        },
        {
          "rotulo": "2",
          "tipo": "lacunas",
          "enunciado": "What did you ________ with your credit card?",
          "pontos": 2.86
        },
        {
          "rotulo": "3",
          "tipo": "lacunas",
          "enunciado": "Don't forget to ________ your homework for next class!",
          "pontos": 2.86
        },
        {
          "rotulo": "4",
          "tipo": "lacunas",
          "enunciado": "That teller is ________ a loan now.",
          "pontos": 2.86
        },
        {
          "rotulo": "5",
          "tipo": "lacunas",
          "enunciado": "She is not thinking about ________ chocolate cake on my birthday.",
          "pontos": 2.86
        }
      ]
    },
    {
      "titulo": "3. Complete the sentences with SOMEBODY, ANYBODY, NOBODY or EVERYBODY:",
      "instrucoes": [
        "Somebody – Alguém (afirmativa)",
        "Anybody – Alguém (em pergunta) / Nenhum (em negativa)",
        "Nobody – Ninguém (frase afirmativa com sentido negativo)",
        "Everybody – Todo mundo"
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "escolha",
          "enunciado": "________ here knows how to sing his songs. We don't like him.",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody",
            "everybody"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "2",
          "tipo": "escolha",
          "enunciado": "________ said she is a famous singer. Do you know her?",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody",
            "everybody"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "3",
          "tipo": "escolha",
          "enunciado": "Is ________ coming to town this weekend?",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody",
            "everybody"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "4",
          "tipo": "escolha",
          "enunciado": "I know ________ that works at that newsstand. I like them all!",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody",
            "everybody"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "5",
          "tipo": "escolha",
          "enunciado": "Did you see ________ talking to the teller?",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody",
            "everybody"
          ],
          "pontos": 1.43
        }
      ]
    },
    {
      "titulo": "4. Composition:",
      "instrucoes": [
        "Organize sua resposta respondendo claramente às 5 perguntas do enunciado. Use passado simples!",
        "Dica de estrutura:",
        "What was it about? – It was about...",
        "When did you watch it? – I watched it...",
        "Where? – at home / at the cinema...",
        "Why did you like it? – I liked it because...",
        "Use past verbs: watched, liked, was, had, etc."
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Write about a movie you watched and liked. What was it about? When did you watch it? Where did you watch it? Why did you like it?",
          "pontos": 7.15,
          "linhas": 8,
          "placeholder": "Write about the movie here…"
        }
      ]
    }
  ]
};

export default prova;
