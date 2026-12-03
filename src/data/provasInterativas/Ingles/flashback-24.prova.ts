import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 24 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 24 - WRITTEN TEST",
  "tema": {
    "de": "#e6d0fb",
    "para": "#e4a4f4",
    "destaque": "#5c2791",
    "forma": "bolhas",
    "angulo": 145
  },
  "tarefas": [
    {
      "titulo": "1. Underline the correct word to complete the questions below:",
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "How ________ is this chair?",
          "opcoes": [
            "heavy",
            "tall"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "How ________ is that tree?",
          "opcoes": [
            "long",
            "tall"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "How ________ do you live from here?",
          "opcoes": [
            "far",
            "short"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "How ________ is the Amazon River?",
          "opcoes": [
            "wide",
            "thick"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "How ________ is the ozone layer?",
          "opcoes": [
            "thick",
            "long"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.6",
          "tipo": "escolha",
          "enunciado": "How ________ is your apartment?",
          "opcoes": [
            "short",
            "small"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.7",
          "tipo": "escolha",
          "enunciado": "How ________ is your brother?",
          "opcoes": [
            "big",
            "tall"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.8",
          "tipo": "escolha",
          "enunciado": "How ________ is Mount Everest?",
          "opcoes": [
            "high",
            "tall"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.9",
          "tipo": "escolha",
          "enunciado": "How ________ is the road to the beach?",
          "opcoes": [
            "long",
            "light"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.10",
          "tipo": "escolha",
          "enunciado": "How ________ is your sister’s hair now that she’s had it cut?",
          "opcoes": [
            "short",
            "small"
          ],
          "pontos": 4.76
        }
      ]
    },
    {
      "titulo": "2. Complete the sentences with somebody, anybody, and nobody",
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "escolha",
          "enunciado": "I thought there was ________ in the house, but I unexpectedly ran into your sister.",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.2",
          "tipo": "escolha",
          "enunciado": "Is there ________ home?",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.3",
          "tipo": "escolha",
          "enunciado": "I’ve heard that she’s going out with ________ new. Do you know who it is?",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.4",
          "tipo": "escolha",
          "enunciado": "Since she didn’t tell me her secret, I thought she hadn’t told ________ else.",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.5",
          "tipo": "escolha",
          "enunciado": "I invited 50 people over to my party, but unfortunately ________ showed up.",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.6",
          "tipo": "escolha",
          "enunciado": "I heard that ________ bought the Petersons house. We should pass by and say hello.",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.7",
          "tipo": "escolha",
          "enunciado": "Margaret told me that ________ who hadn’t been invited barged into her party. How rude.",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.8",
          "tipo": "escolha",
          "enunciado": "There wasn’t ________ I knew at the party and that’s why I came home early.",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.9",
          "tipo": "escolha",
          "enunciado": "Do you know of ________ who has dogs available for adoption? My daughter is pestering me for one.",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.10",
          "tipo": "escolha",
          "enunciado": "I was saving money to buy that wallet, but ________ bought it first.",
          "opcoes": [
            "somebody",
            "anybody",
            "nobody"
          ],
          "pontos": 4.76
        }
      ]
    },
    {
      "titulo": "COMPOSITION",
      "instrucoes": [],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Your son wants to write a letter to Santa Claus asking for a new bike. Help him by adding all sorts of information, the highlights of his past year, and how he behaved both at home and at school. You should also tell Santa about the importance of helping the underdog at this time of the year.",
          "pontos": 4.8,
          "linhas": 10,
          "placeholder": "Write your text here…"
        }
      ]
    }
  ]
};

export default prova;
