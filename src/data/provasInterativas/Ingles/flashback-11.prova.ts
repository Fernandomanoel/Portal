import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 11 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 11 - WRITTEN TEST",
  "tema": {
    "de": "#d0e3fb",
    "para": "#a4aff4",
    "destaque": "#275591",
    "forma": "malha",
    "angulo": 175
  },
  "tarefas": [
    {
      "titulo": "1. Complete the sentences with SHOULD, SHOULDN'T, COULD or COULDN'T:",
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "We ________ go there. It was raining.",
          "opcoes": [
            "should",
            "shouldn't",
            "could",
            "couldn't"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "________ we call the doctor?",
          "opcoes": [
            "should",
            "shouldn't",
            "could",
            "couldn't"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "________ you open the door for me please?",
          "opcoes": [
            "should",
            "shouldn't",
            "could",
            "couldn't"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "She ________ ask him for the wheel. She doesn't know where it is.",
          "opcoes": [
            "should",
            "shouldn't",
            "could",
            "couldn't"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "She asked me if I ________ understand what she was saying.",
          "opcoes": [
            "should",
            "shouldn't",
            "could",
            "couldn't"
          ],
          "pontos": 2.86
        }
      ]
    },
    {
      "titulo": "2. Fill in the blanks with the words in parentheses in the genitive case:",
      "instrucoes": [
        "O genitive case é uma regra gramatical que indica posse ou pertencimento. É também conhecido como possessive case.",
        "Acrescenta-se apóstrofo (') + s ao substantivo possuidor.",
        "Exemplo: \"John's car\" (O carro do John), \"Maria's house\" (A casa da Maria)"
      ],
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "lacunas",
          "enunciado": "______________ aren't small. (the shoes of those women)",
          "pontos": 7.14
        },
        {
          "rotulo": "2.2",
          "tipo": "lacunas",
          "enunciado": "We bought ______________ here. (the clothes of my brother)",
          "pontos": 7.14
        },
        {
          "rotulo": "2.3",
          "tipo": "lacunas",
          "enunciado": "______________ is hot all year. (the weather of Mexico)",
          "pontos": 7.14
        },
        {
          "rotulo": "2.4",
          "tipo": "lacunas",
          "enunciado": "I stayed at ______________ on our last vacation. (the house of my uncle and of my aunt)",
          "pontos": 7.14
        },
        {
          "rotulo": "2.5",
          "tipo": "lacunas",
          "enunciado": "Did you put ______________ in the closet? (the hangers of your friend)",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "3. Complete the sentences with the comparative form of the words in parentheses:",
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "lacunas",
          "enunciado": "This course is ______________ than the Portuguese course. (interesting)",
          "pontos": 7.14
        },
        {
          "rotulo": "3.2",
          "tipo": "lacunas",
          "enunciado": "They aren't ______________ than their uncle. (famous)",
          "pontos": 7.14
        },
        {
          "rotulo": "3.3",
          "tipo": "lacunas",
          "enunciado": "It's ______________ to get up early when it's hot. (easy)",
          "pontos": 7.14
        },
        {
          "rotulo": "3.4",
          "tipo": "lacunas",
          "enunciado": "Are you feeling ______________ today? (good)",
          "pontos": 7.14
        },
        {
          "rotulo": "3.5",
          "tipo": "lacunas",
          "enunciado": "These flip-flops are ______________ those ones. (beautiful)",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "4. Composition:",
      "instrucoes": [
        "Write a paragraph about \"going window-shopping\". Keep the following questions in mind:",
        "1. Do you like to go window-shopping?",
        "2. Do you usually go window-shopping before you buy something? Why?",
        "3. Do you prefer to go window-shopping:",
        "- downtown or at the mall?",
        "- during the week or on the weekend?",
        "- alone or with somebody?"
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Write a paragraph about “going window-shopping”.",
          "pontos": 14.3,
          "linhas": 10,
          "placeholder": "Write your text here…"
        }
      ]
    }
  ]
};

export default prova;
