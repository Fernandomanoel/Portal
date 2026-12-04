import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 16 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 16 - WRITTEN TEST",
  "tema": {
    "de": "#d0dbfb",
    "para": "#a7a4f4",
    "destaque": "#274391",
    "forma": "riscos",
    "angulo": 115
  },
  "tarefas": [
    {
      "titulo": "1. Change the direct questions below into indirect questions:",
      "instrucoes": [
        "Transforme perguntas diretas em frases mais educadas e com estrutura afirmativa.",
        "Exemplo:",
        "Direta: Do they speak English?",
        "Indireta: I wonder if they speak English."
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "texto",
          "enunciado": "Does he belong to this church?",
          "complemento": "I don't know ____________",
          "pontos": 2.86
        },
        {
          "rotulo": "1.2",
          "tipo": "texto",
          "enunciado": "Why are you so aggressive?",
          "complemento": "I don't understand ____________",
          "pontos": 2.86
        },
        {
          "rotulo": "1.3",
          "tipo": "texto",
          "enunciado": "Were her children naughty?",
          "complemento": "I want to know ____________",
          "pontos": 2.86
        },
        {
          "rotulo": "1.4",
          "tipo": "texto",
          "enunciado": "Did he miss her?",
          "complemento": "I am not sure ____________",
          "pontos": 2.86
        },
        {
          "rotulo": "1.5",
          "tipo": "texto",
          "enunciado": "What do you want to tell the bellboy?",
          "complemento": "I am asking you ____________",
          "pontos": 2.86
        }
      ]
    },
    {
      "titulo": "2. Suggest alternatives.",
      "instrucoes": [
        "Sugira uma alternativa para o caso da condição não acontecer.",
        "Exemplo:",
        "If it's sunny, we'll play tennis.",
        "If it isn't sunny, we'll play cards."
      ],
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "texto",
          "enunciado": "If the teacher doesn't explain it to me, I won't understand it.",
          "pontos": 7.14
        },
        {
          "rotulo": "2.2",
          "tipo": "texto",
          "enunciado": "If you play well, they'll be proud of you.",
          "pontos": 7.14
        },
        {
          "rotulo": "2.3",
          "tipo": "texto",
          "enunciado": "If you don't get off here, you'll have to walk for more than fifteen minutes.",
          "pontos": 7.14
        },
        {
          "rotulo": "2.4",
          "tipo": "texto",
          "enunciado": "If you want to go back home tonight, you can't miss this bus.",
          "pontos": 7.14
        },
        {
          "rotulo": "2.5",
          "tipo": "texto",
          "enunciado": "If you don't tell your mother, she'll find out and get angry.",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "3. Make conditional sentences:",
      "instrucoes": [
        "Junte duas frases em uma condicional lógica com if.",
        "He doesn’t study. He fails the tests.",
        "➤ If he doesn’t study, he fails the tests."
      ],
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "texto",
          "enunciado": "She isn't bilingual. She won't get the job.",
          "pontos": 7.14
        },
        {
          "rotulo": "3.2",
          "tipo": "texto",
          "enunciado": "He is aggressive. I have to shout at him.",
          "pontos": 7.14
        },
        {
          "rotulo": "3.3",
          "tipo": "texto",
          "enunciado": "We don't belong to that club. We can't go to the swimming pool.",
          "pontos": 7.14
        },
        {
          "rotulo": "3.4",
          "tipo": "texto",
          "enunciado": "I am overweight. I don't do any physical activities.",
          "pontos": 7.14
        },
        {
          "rotulo": "3.5",
          "tipo": "texto",
          "enunciado": "We don't trust each other. We don't tell each other anything.",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "4. Composition:",
      "instrucoes": [
        "Siga uma ordem lógica, cubra todos os tópicos e use conectores.",
        "Dê conselhos práticos.",
        "Use conectores: First, Then, Also, Finally",
        "Use verbos modais: should, must, can",
        "- Talk about the benefits of exercising;",
        "- The importance of a medical checkup;",
        "- The benefits of a healthy diet;",
        "- The good feeling that come from being healthy."
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Write a paragraph saying what people should do if they want to start exercising.",
          "pontos": 14.3,
          "linhas": 10,
          "placeholder": "Write your text here…"
        }
      ]
    }
  ]
};

export default prova;
