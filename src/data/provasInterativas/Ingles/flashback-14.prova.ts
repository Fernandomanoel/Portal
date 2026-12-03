import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 14 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 14 - WRITTEN TEST",
  "tema": {
    "de": "#e6d0fb",
    "para": "#e4a4f4",
    "destaque": "#5c2791",
    "forma": "ondas",
    "angulo": 160
  },
  "tarefas": [
    {
      "titulo": "1. Answer the following questions/comments. Use a verb after the words given:",
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "lacunas",
          "enunciado": "Are you going to answer the phone?\n________________________ after ________________________",
          "pontos": 7.14
        },
        {
          "rotulo": "1.2",
          "tipo": "lacunas",
          "enunciado": "I'd like to listen to music now.\n________________________ instead of ________________________",
          "pontos": 7.14
        },
        {
          "rotulo": "1.3",
          "tipo": "lacunas",
          "enunciado": "Can we eat lobster?\n________________________ before ________________________",
          "pontos": 7.14
        },
        {
          "rotulo": "1.4",
          "tipo": "lacunas",
          "enunciado": "Will you explain it again?\n________________________ after ________________________",
          "pontos": 7.14
        },
        {
          "rotulo": "1.5",
          "tipo": "lacunas",
          "enunciado": "Why don't we order the Caesar salad?\n________________________ instead of ________________________",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "2. Read the answers below and think of questions to them. Your questions must contain question tags:",
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "texto",
          "enunciado": "Yes, you can make a call from there.",
          "pontos": 4.29
        },
        {
          "rotulo": "2.2",
          "tipo": "texto",
          "enunciado": "Yes, that's my profession! Who gave you this information?",
          "pontos": 4.29
        },
        {
          "rotulo": "2.3",
          "tipo": "texto",
          "enunciado": "Yes, I am the new supervisor.",
          "pontos": 4.29
        },
        {
          "rotulo": "2.4",
          "tipo": "texto",
          "enunciado": "Yes, because she is on a diet.",
          "pontos": 4.29
        },
        {
          "rotulo": "2.5",
          "tipo": "texto",
          "enunciado": "No, it is not mine. Mine is in my purse.",
          "pontos": 4.29
        }
      ]
    },
    {
      "titulo": "3. Reply to the sentences by using SO or NEITHER.",
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "texto",
          "enunciado": "She doesn't want to see the wine list. (I)",
          "pontos": 5.71
        },
        {
          "rotulo": "3.2",
          "tipo": "texto",
          "enunciado": "He ordered seafood. (she)",
          "pontos": 5.71
        },
        {
          "rotulo": "3.3",
          "tipo": "texto",
          "enunciado": "They can't eat fried eggs. (we)",
          "pontos": 5.71
        },
        {
          "rotulo": "3.4",
          "tipo": "texto",
          "enunciado": "She mustn't listen to his conversation. (he)",
          "pontos": 5.71
        },
        {
          "rotulo": "3.5",
          "tipo": "texto",
          "enunciado": "He is looking for my cellular phone. (we)",
          "pontos": 5.71
        }
      ]
    },
    {
      "titulo": "4. Composition:",
      "instrucoes": [
        "- Do you try to eat healthy food?",
        "- Do you believe people should eat only seafood and chicken?",
        "- Are steamed vegetables part of your meals?",
        "- Do you avoid eating meat and fried food?",
        "- What sort of food should children eat, in your opinion? Why?"
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Write about eating habits considering the questions below:",
          "pontos": 14.3,
          "linhas": 10,
          "placeholder": "Write your text here…"
        }
      ]
    }
  ]
};

export default prova;
