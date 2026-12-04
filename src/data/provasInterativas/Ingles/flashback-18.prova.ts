import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 18 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 18 - WRITTEN TEST",
  "tema": {
    "de": "#e0d0fb",
    "para": "#d9a4f4",
    "destaque": "#4e2791",
    "forma": "ondas",
    "angulo": 145
  },
  "tarefas": [
    {
      "titulo": "1. Write sentences using wish. Follow the model:",
      "instrucoes": [
        "I need to call Sue, but I don’t know her phone number.",
        "I wish I knew Sue’s phone number."
      ],
      "questoes": [
        {
          "rotulo": "2.",
          "tipo": "texto",
          "enunciado": "It rains so much in this town...",
          "pontos": 6.67
        },
        {
          "rotulo": "3.",
          "tipo": "texto",
          "enunciado": "My bedroom is so small...",
          "pontos": 6.67
        },
        {
          "rotulo": "4.",
          "tipo": "texto",
          "enunciado": "Mommy is mad at me...",
          "pontos": 6.67
        },
        {
          "rotulo": "5.",
          "tipo": "texto",
          "enunciado": "Your friend is driving so fast.",
          "pontos": 6.67
        }
      ]
    },
    {
      "titulo": "2. Complete the sentences with the appropriate form of the words given.",
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "lacunas",
          "enunciado": "Teenagers are more likely to ______ Pop singers in Twitter. (follow)",
          "pontos": 6.67
        },
        {
          "rotulo": "1.2",
          "tipo": "lacunas",
          "enunciado": "Susan’s become famous as the first woman to ______ the State Soccer League. (join)",
          "pontos": 6.67
        },
        {
          "rotulo": "1.3",
          "tipo": "lacunas",
          "enunciado": "Horseback ______ is harder than it looks. It takes a professional to do so. (ride)",
          "pontos": 6.67
        },
        {
          "rotulo": "1.4",
          "tipo": "lacunas",
          "enunciado": "You should look for professional help. I’m not good at ______ problems. (manage)",
          "pontos": 6.67
        },
        {
          "rotulo": "1.5",
          "tipo": "lacunas",
          "enunciado": "______ pills were found in his pocket after the incident. (sleep)",
          "pontos": 6.67
        }
      ]
    },
    {
      "titulo": "3. Complete the sentences:",
      "instrucoes": [
        "Use a forma condicional if."
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "texto",
          "enunciado": "She could have come to the party...",
          "pontos": 6.67
        },
        {
          "rotulo": "1.2",
          "tipo": "texto",
          "enunciado": "She could have cleaned the apartment...",
          "pontos": 6.67
        },
        {
          "rotulo": "1.3",
          "tipo": "texto",
          "enunciado": "She could have bought new bed linen...",
          "pontos": 6.67
        },
        {
          "rotulo": "1.4",
          "tipo": "texto",
          "enunciado": "She could have finished the project in time...",
          "pontos": 6.67
        },
        {
          "rotulo": "1.5",
          "tipo": "texto",
          "enunciado": "She could have taken me to school...",
          "pontos": 6.67
        }
      ]
    },
    {
      "titulo": "Composition",
      "instrucoes": [],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "You’ve just heard about a catastrophe in Asia, and “Doctors without Borders” is already sending their troops to help. But they also need food supplies and money to support people and help them get back on their feet. Write a project on how you would help these citizens affected by the catastrophe.",
          "pontos": 6.62,
          "linhas": 10,
          "placeholder": "Write your text here…"
        }
      ]
    }
  ]
};

export default prova;
