import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 17 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 17 - WRITTEN TEST",
  "tema": {
    "de": "#d4d0fb",
    "para": "#c4a4f4",
    "destaque": "#312791",
    "forma": "bolhas",
    "angulo": 175
  },
  "tarefas": [
    {
      "titulo": "1. Complete the sentences with borrow or lend:",
      "instrucoes": [
        "Lend significa emprestar, enquanto borrow significa pegar emprestado."
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "Sorry, but I’m afraid I forgot my pen at home. Could I ________ yours?",
          "opcoes": [
            "borrow",
            "lend"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "Hey, Susie, could you be a sweetheart and ________ me ten bucks?",
          "opcoes": [
            "borrow",
            "lend"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "She’s famous for ________ things from her friends and never giving stuff back.",
          "opcoes": [
            "borrowing",
            "lending"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "He didn’t ________ that tuxedo from a friend. He actually bought it.",
          "opcoes": [
            "borrow",
            "lend"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "Jonathan came in late and asked me if I could ________ him my books.",
          "opcoes": [
            "borrow",
            "lend"
          ],
          "pontos": 4.76
        }
      ]
    },
    {
      "titulo": "2. Complete the sentences with the verbs given using the simple past tense or the present perfect tense.",
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "lacunas",
          "enunciado": "Monica __________ to Dubai several times. That’s her favorite vacation spot. (to go)",
          "pontos": 4.76
        },
        {
          "rotulo": "2.2",
          "tipo": "lacunas",
          "enunciado": "For no obvious reason, Peter __________ home earlier from work today. (to come)",
          "pontos": 4.76
        },
        {
          "rotulo": "2.3",
          "tipo": "lacunas",
          "enunciado": "She experienced intense pain when she __________ her leg. (to break)",
          "pontos": 4.76
        },
        {
          "rotulo": "2.4",
          "tipo": "lacunas",
          "enunciado": "__________ Ann lately? (to see)",
          "pontos": 4.76
        },
        {
          "rotulo": "2.5",
          "tipo": "lacunas",
          "enunciado": "I __________ from her in weeks. (to hear)",
          "pontos": 4.76
        },
        {
          "rotulo": "2.6",
          "tipo": "lacunas",
          "enunciado": "Gee! I just can’t remember where I __________ my necklace! (to put)",
          "pontos": 4.76
        },
        {
          "rotulo": "2.7",
          "tipo": "lacunas",
          "enunciado": "She __________ to the same school since kindergarten. (to go)",
          "pontos": 4.76
        },
        {
          "rotulo": "2.8",
          "tipo": "lacunas",
          "enunciado": "I __________ a terrible time at the restaurant last night. (to have)",
          "pontos": 4.76
        },
        {
          "rotulo": "2.9",
          "tipo": "lacunas",
          "enunciado": "They __________ each other since he moved to San Francisco. (to see)",
          "pontos": 4.76
        },
        {
          "rotulo": "2.10",
          "tipo": "lacunas",
          "enunciado": "They still __________ whether they want kids or not. (to decide)",
          "pontos": 4.76
        },
        {
          "rotulo": "2.11",
          "tipo": "lacunas",
          "enunciado": "Mandy __________ really disappointed with her boss when he promoted Kayla. (to be)",
          "pontos": 4.76
        }
      ]
    },
    {
      "titulo": "3. Rewrite the sentences in the present perfect tense. Make the necessary changes.",
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "texto",
          "enunciado": "Maggie didn’t do the dishes.",
          "pontos": 4.76
        },
        {
          "rotulo": "3.2",
          "tipo": "texto",
          "enunciado": "What did you do on your vacation?",
          "pontos": 4.76
        },
        {
          "rotulo": "3.3",
          "tipo": "texto",
          "enunciado": "Did you hear about the Jacksons? I think they’re moving.",
          "pontos": 4.76
        },
        {
          "rotulo": "3.4",
          "tipo": "texto",
          "enunciado": "Sonja found herself a new job.",
          "pontos": 4.76
        },
        {
          "rotulo": "3.5",
          "tipo": "texto",
          "enunciado": "She lived in Miami, in Austin and in Omaha.",
          "pontos": 4.8
        }
      ]
    }
  ]
};

export default prova;
