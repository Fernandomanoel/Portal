import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 9 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 9 - WRITTEN TEST",
  "tema": {
    "de": "#d0f4fb",
    "para": "#a4cff4",
    "destaque": "#277f91",
    "forma": "riscos",
    "angulo": 200
  },
  "tarefas": [
    {
      "titulo": "1. Complete the sentences using CAN or CAN'T:",
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "escolha",
          "enunciado": "He ________ move the furniture. It's too heavy.",
          "opcoes": [
            "can",
            "can't"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "2",
          "tipo": "escolha",
          "enunciado": "________ you please not sit on top of the shelf? It will break.",
          "opcoes": [
            "can",
            "can't"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3",
          "tipo": "escolha",
          "enunciado": "I ________ clean the house. It's very easy.",
          "opcoes": [
            "can",
            "can't"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "4",
          "tipo": "escolha",
          "enunciado": "I ________ clean the house. I don't have time for that.",
          "opcoes": [
            "can",
            "can't"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "5",
          "tipo": "escolha",
          "enunciado": "________ you please close the faucet? I don't want to waste water.",
          "opcoes": [
            "can",
            "can't"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "6",
          "tipo": "escolha",
          "enunciado": "They ________ get there without a map. They get lost easily.",
          "opcoes": [
            "can",
            "can't"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "7",
          "tipo": "escolha",
          "enunciado": "She ________ buy another carpet. She doesn't have money.",
          "opcoes": [
            "can",
            "can't"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "8",
          "tipo": "escolha",
          "enunciado": "We ________ change the light bulb right now. We don't have a new one.",
          "opcoes": [
            "can",
            "can't"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "9",
          "tipo": "escolha",
          "enunciado": "I bought a new lamp but I ________ find an outlet to connect it.",
          "opcoes": [
            "can",
            "can't"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "10",
          "tipo": "escolha",
          "enunciado": "________ you tell me if you like the couch?",
          "opcoes": [
            "can",
            "can't"
          ],
          "pontos": 2.86
        }
      ]
    },
    {
      "titulo": "2. Fill in the blanks with the correct form of THERE TO BE:",
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "escolha",
          "enunciado": "________ a lamp on the night stand when you arrived?",
          "opcoes": [
            "There was",
            "Was there",
            "Were there",
            "There were"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "2",
          "tipo": "escolha",
          "enunciado": "________ shaving cream in the medicine cabinet. We have to buy it.",
          "opcoes": [
            "There is",
            "There isn't",
            "There was",
            "There were"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "3",
          "tipo": "escolha",
          "enunciado": "________ four albums in my bag. But I don't know where they are now.",
          "opcoes": [
            "There is",
            "There isn't",
            "There are",
            "There were"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "4",
          "tipo": "escolha",
          "enunciado": "________ anything I can do to help you? Yes, I need winter clothes.",
          "opcoes": [
            "Is there",
            "Was there",
            "There are",
            "There were"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "5",
          "tipo": "escolha",
          "enunciado": "________ two broken skis in my car, only one.",
          "opcoes": [
            "There isn't",
            "There aren't",
            "Is there",
            "Are there"
          ],
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "3. Follow the pattern:",
      "instrucoes": [
        "This is his hat.",
        "This hat is his."
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "texto",
          "enunciado": "These are our gloves.",
          "pontos": 4.29
        },
        {
          "rotulo": "2",
          "tipo": "texto",
          "enunciado": "This is my camera.",
          "pontos": 4.29
        },
        {
          "rotulo": "3",
          "tipo": "texto",
          "enunciado": "Those are her suitcases.",
          "pontos": 4.29
        },
        {
          "rotulo": "4",
          "tipo": "texto",
          "enunciado": "That is their rocker.",
          "pontos": 4.29
        },
        {
          "rotulo": "5",
          "tipo": "texto",
          "enunciado": "This is your furniture.",
          "pontos": 4.29
        }
      ]
    },
    {
      "titulo": "4. Composition:",
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Suppose you need to move to another city. What do you have to do before you move?",
          "pontos": 14.25,
          "linhas": 8,
          "placeholder": "Write your composition here…"
        }
      ]
    }
  ]
};

export default prova;
