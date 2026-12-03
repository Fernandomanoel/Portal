import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 2 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 2 - WRITTEN TEST",
  "tema": {
    "de": "#d0d3fb",
    "para": "#b7a4f4",
    "destaque": "#272e91",
    "forma": "bolhas",
    "angulo": 160
  },
  "tarefas": [
    {
      "titulo": "TASK 1: Fill in the blanks with the correct form of the verbs:",
      "banco": [
        "to sell",
        "to get up",
        "to prefer",
        "to exercise",
        "to go (2x)",
        "to buy",
        "to visit",
        "to sleep",
        "to start"
      ],
      "instrucoes": [
        "Ao conjugar um verbo removemos a partícula \"to\"."
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "lacunas",
          "enunciado": "I will __________________________ my parents on Saturdays.",
          "pontos": 2.86
        },
        {
          "rotulo": "2",
          "tipo": "lacunas",
          "enunciado": "I want to _____________________ in the park.",
          "pontos": 2.86
        },
        {
          "rotulo": "3",
          "tipo": "lacunas",
          "enunciado": "Don’t ________________________________ your car! It’s a good one!",
          "pontos": 2.86
        },
        {
          "rotulo": "4",
          "tipo": "lacunas",
          "enunciado": "I’m tired of my job and I want to ________________ a better one.",
          "pontos": 2.86
        },
        {
          "rotulo": "5",
          "tipo": "lacunas",
          "enunciado": "I want to ____________________ to a restaurant downtown.",
          "pontos": 2.86
        },
        {
          "rotulo": "6",
          "tipo": "lacunas",
          "enunciado": "Do you _____________________ to go to school in the morning or in the afternoon?",
          "pontos": 2.86
        },
        {
          "rotulo": "7",
          "tipo": "lacunas",
          "enunciado": "I _______________ ____________ (negative) late every day.",
          "pontos": 2.86
        },
        {
          "rotulo": "8",
          "tipo": "lacunas",
          "enunciado": "I ___________ __________ early every Monday.",
          "pontos": 2.86
        },
        {
          "rotulo": "9",
          "tipo": "lacunas",
          "enunciado": "Where do you ______________________ when you want to eat a pizza?",
          "pontos": 2.86
        },
        {
          "rotulo": "10",
          "tipo": "lacunas",
          "enunciado": "I ____________ ___________ (negative) my groceries at the mall.",
          "pontos": 2.86
        }
      ]
    },
    {
      "titulo": "TASK 2: Answer about yourself.",
      "instrucoes": [
        "Respostas pessoais."
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "texto",
          "enunciado": "Do you like to eat at the mall?",
          "pontos": 7.14
        },
        {
          "rotulo": "2",
          "tipo": "texto",
          "enunciado": "Do you sleep late every day?",
          "pontos": 7.14
        },
        {
          "rotulo": "3",
          "tipo": "texto",
          "enunciado": "Where do you like to have lunch?",
          "pontos": 7.14
        },
        {
          "rotulo": "4",
          "tipo": "texto",
          "enunciado": "Where do you like buy your clothes?",
          "pontos": 7.14
        },
        {
          "rotulo": "5",
          "tipo": "texto",
          "enunciado": "Do you prefer to go to school by car or bus?",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "TASK 3: Match the words to the possible combinations:",
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "escolha",
          "enunciado": "restaurant",
          "opcoes": [
            "to go to the",
            "to go to",
            "to go"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "2",
          "tipo": "escolha",
          "enunciado": "school",
          "opcoes": [
            "to go to the",
            "to go to",
            "to go"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3",
          "tipo": "escolha",
          "enunciado": "home",
          "opcoes": [
            "to go to the",
            "to go to",
            "to go"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "4",
          "tipo": "escolha",
          "enunciado": "drugstore",
          "opcoes": [
            "to go to the",
            "to go to",
            "to go"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "5",
          "tipo": "escolha",
          "enunciado": "downtown",
          "opcoes": [
            "to go to the",
            "to go to",
            "to go"
          ],
          "pontos": 4.29
        }
      ]
    },
    {
      "titulo": "TASK 4: Write sentences using “to prefer/to” or “to prefer/rather than” using the words related to the pictures:",
      "instrucoes": [
        "Example:",
        "I prefer dresses to skirts.",
        "I prefer to buy dresses rather than blouses."
      ],
      "imagem": {
        "url": "/provas/ingles/flashback-2-roupas.jpg",
        "alt": "Nove peças de roupa: blusa listrada, saia jeans, casaco, camisa xadrez, vestido rosa, paletó, camiseta verde, calça preta e gravatas"
      },
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "lacunas",
          "enunciado": "I prefer ____________________",
          "pontos": 4.29
        },
        {
          "rotulo": "2",
          "tipo": "lacunas",
          "enunciado": "I prefer ____________________",
          "pontos": 4.29
        },
        {
          "rotulo": "3",
          "tipo": "lacunas",
          "enunciado": "I prefer ____________________",
          "pontos": 4.29
        },
        {
          "rotulo": "4",
          "tipo": "lacunas",
          "enunciado": "I prefer ____________________",
          "pontos": 4.24
        }
      ]
    }
  ]
};

export default prova;
