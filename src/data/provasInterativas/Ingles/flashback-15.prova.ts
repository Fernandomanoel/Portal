import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 15 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 15 - WRITTEN TEST",
  "tema": {
    "de": "#d0edfb",
    "para": "#a4c1f4",
    "destaque": "#276e91",
    "forma": "malha",
    "angulo": 200
  },
  "tarefas": [
    {
      "titulo": "1. You hired someone to work for you. You need to give instructions to this person. Write five sentences in which you say what you want the person to do. Start all your sentences with: I WANT YOU TO...",
      "questoes": [
        {
          "rotulo": "1 -",
          "tipo": "lacunas",
          "enunciado": "I want you to ____________________________________",
          "pontos": 2.86
        },
        {
          "rotulo": "2 -",
          "tipo": "lacunas",
          "enunciado": "I want you to ____________________________________",
          "pontos": 2.86
        },
        {
          "rotulo": "3 -",
          "tipo": "lacunas",
          "enunciado": "I want you to ____________________________________",
          "pontos": 2.86
        },
        {
          "rotulo": "4 -",
          "tipo": "lacunas",
          "enunciado": "I want you to ____________________________________",
          "pontos": 2.86
        },
        {
          "rotulo": "5 -",
          "tipo": "lacunas",
          "enunciado": "I want you to ____________________________________",
          "pontos": 2.86
        }
      ]
    },
    {
      "titulo": "2. Make questions to the answers below, using HOW LONG:",
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "texto",
          "enunciado": "It will take me a year to build it.",
          "pontos": 7.14
        },
        {
          "rotulo": "2.2",
          "tipo": "texto",
          "enunciado": "It can take us two months to find him.",
          "pontos": 7.14
        },
        {
          "rotulo": "2.3",
          "tipo": "texto",
          "enunciado": "It took Phillip five minutes to do it.",
          "pontos": 7.14
        },
        {
          "rotulo": "2.4",
          "tipo": "texto",
          "enunciado": "It usually takes Norma fifteen minutes to lock them.",
          "pontos": 7.14
        },
        {
          "rotulo": "2.5",
          "tipo": "texto",
          "enunciado": "It would take them half an hour to prepare it.",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "3. Fill in the blanks:",
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "lacunas",
          "enunciado": "__________ bracelet is this? I guess it's Donna's.",
          "pontos": 2.86
        },
        {
          "rotulo": "3.2",
          "tipo": "lacunas",
          "enunciado": "They went on a __________ __________ because they wanted to visit all the important places in the city.",
          "pontos": 2.86
        },
        {
          "rotulo": "3.3",
          "tipo": "lacunas",
          "enunciado": "It was a __________ __________ party. John didn't know we were there waiting for him.",
          "pontos": 2.86
        },
        {
          "rotulo": "3.4",
          "tipo": "lacunas",
          "enunciado": "__________ my hand, Julie. We are going to cross the street now.",
          "pontos": 2.86
        },
        {
          "rotulo": "3.5",
          "tipo": "lacunas",
          "enunciado": "Are you __________ OK? You look so pale!",
          "pontos": 2.86
        },
        {
          "rotulo": "3.6",
          "tipo": "lacunas",
          "enunciado": "Why do you want to __________ the truth from her? You shouldn't do that.",
          "pontos": 2.86
        },
        {
          "rotulo": "3.7",
          "tipo": "lacunas",
          "enunciado": "I'm the __________ of this shop. It belongs to me.",
          "pontos": 2.86
        },
        {
          "rotulo": "3.8",
          "tipo": "lacunas",
          "enunciado": "What time can you __________ the girls? Is seven o'clock fine with you?",
          "pontos": 2.86
        },
        {
          "rotulo": "3.9",
          "tipo": "lacunas",
          "enunciado": "Your son __________ all day. I think he has a cold.",
          "pontos": 2.86
        },
        {
          "rotulo": "3.10",
          "tipo": "lacunas",
          "enunciado": "Please don't tell anybody about the money. Keep it __________",
          "pontos": 2.86
        }
      ]
    },
    {
      "titulo": "4. Composition:",
      "instrucoes": [
        "- Do you get scared when you walk alone at night?",
        "- Do you live in a dangerous area?",
        "- Did someone ever rob you?",
        "- What did he / she steal from you?",
        "- Do you think there is violence in your country?",
        "- Do you believe the police help a lot? (Why or why not?)"
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Write a composition based on the questions below:",
          "pontos": 21.4,
          "linhas": 10,
          "placeholder": "Write your text here…"
        }
      ]
    }
  ]
};

export default prova;
