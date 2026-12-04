import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 4 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 4 - WRITTEN TEST",
  "tema": {
    "de": "#e6d0fb",
    "para": "#e4a4f4",
    "destaque": "#5c2791",
    "forma": "malha",
    "angulo": 115
  },
  "tarefas": [
    {
      "titulo": "TASK 1: Fill in the blanks with the proper preposition:",
      "instrucoes": [
        "to - Movimento ou destinatário (cartas, mensagens) - She sent a message to her mom.",
        "on - Dias da semana, superfícies - We play soccer on Fridays.",
        "in - Meses, anos, partes do dia - She was born in July.",
        "at - Lugares específicos, horários - We arrived at school. / Let’s meet at 5 p.m.",
        "with - Companhia ou ferramenta - He’s with his sister. / She cuts paper with scissors.",
        "by - Meios de transporte, autoria - She came by car. / A book by J.K. Rowling"
      ],
      "questoes": [
        {
          "rotulo": "a)",
          "tipo": "escolha",
          "enunciado": "My boyfriend writes a lot of letters ________ his parents.",
          "opcoes": [
            "to",
            "for",
            "by"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "b)",
          "tipo": "escolha",
          "enunciado": "I need to talk ________ the soccer player ________ the phone.",
          "opcoes": [
            "to, on",
            "on, for",
            "in, at"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "c)",
          "tipo": "escolha",
          "enunciado": "She doesn’t come ________ school ________ January.",
          "opcoes": [
            "to, in",
            "on, for",
            "in, at"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "d)",
          "tipo": "escolha",
          "enunciado": "My grandparents have cows, horses, and pigs ________ their farm.",
          "opcoes": [
            "on",
            "in",
            "at"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "e)",
          "tipo": "escolha",
          "enunciado": "Does your grandmother cook ________ you ________ the weekend?",
          "opcoes": [
            "in, at",
            "for, on",
            "at, to"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "f)",
          "tipo": "escolha",
          "enunciado": "He wants to drink soda ________ the party.",
          "opcoes": [
            "on",
            "in",
            "at"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "g)",
          "tipo": "escolha",
          "enunciado": "I want to say some things ________ the mailman.",
          "opcoes": [
            "to",
            "for",
            "with"
          ],
          "pontos": 1.43
        }
      ]
    },
    {
      "titulo": "TASK 2: Complete the sentences using the information in parenthesis:",
      "instrucoes": [
        "Use do/does no começo de frase para fazer perguntas.",
        "Use don’t/doesn’t para frases negativas.",
        "Com he/she/it, usa-se does/doesn’t e o verbo sem -s.",
        "Inicie a resposta com letra maiúscula."
      ],
      "questoes": [
        {
          "rotulo": "a)",
          "tipo": "lacunas",
          "enunciado": "______________________________ (she/live) on the farm with her parents?",
          "pontos": 1.43
        },
        {
          "rotulo": "b)",
          "tipo": "lacunas",
          "enunciado": "______________________________ (the tennis player/not like) to play on this court.",
          "pontos": 1.43
        },
        {
          "rotulo": "c)",
          "tipo": "lacunas",
          "enunciado": "______________________________ (that person/read) a lot at lunchtime.",
          "pontos": 1.43
        },
        {
          "rotulo": "d)",
          "tipo": "lacunas",
          "enunciado": "______________________________ (the people/not smoke) at the stadium.",
          "pontos": 1.43
        },
        {
          "rotulo": "e)",
          "tipo": "lacunas",
          "enunciado": "______________________________ (the mailman/come) to your house on Saturday?",
          "pontos": 1.43
        }
      ]
    },
    {
      "titulo": "TASK 3: Select the question that matches each answer below:",
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "escolha",
          "enunciado": "“Yes, John wants to go to the game.”",
          "opcoes": [
            "Does John want to go to the game?",
            "Does John go to the game?",
            "Why does John go to the game?"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3.2",
          "tipo": "escolha",
          "enunciado": "“Yes, the mailman and the baseball player need to take the bus.”",
          "opcoes": [
            "Does the mailman and the baseball player need to take the bus?",
            "Does the mailman and does the baseball player need to take the bus?",
            "Do the mailman and the baseball player need to take the bus?"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3.3",
          "tipo": "escolha",
          "enunciado": "“Yes, I like football very much.”",
          "opcoes": [
            "Do you play football?",
            "Do you like football?",
            "Do you want football?"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3.4",
          "tipo": "escolha",
          "enunciado": "“A lot of people: my father, my mother, my three sisters and my brother live with me.”",
          "opcoes": [
            "“How many people live with you?”",
            "“How much people live with you?”",
            "“What do people live with you?”"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3.5",
          "tipo": "escolha",
          "enunciado": "“Yes, I send emails to all my relatives.”",
          "opcoes": [
            "“Do you send letters to your relatives?”",
            "“Do you always send emails to your relatives?”",
            "“How many emails do you send to your relatives?”"
          ],
          "pontos": 2.86
        }
      ]
    },
    {
      "titulo": "TASK 4: Write sentences using A LOT or A LOT OF and the words given:",
      "instrucoes": [
        "a lot of - Antes de substantivos (contáveis ou incontáveis) - She has a lot of friends.",
        "a lot - Final de frase (sem substantivo) - They read a lot.",
        "Inicie as frases com letra maiúscula."
      ],
      "questoes": [
        {
          "rotulo": "4.1",
          "tipo": "texto",
          "enunciado": "Postcards.",
          "pontos": 7.14
        },
        {
          "rotulo": "4.2",
          "tipo": "texto",
          "enunciado": "Cooler:",
          "pontos": 7.14
        },
        {
          "rotulo": "c)",
          "tipo": "texto",
          "enunciado": "To talk:",
          "pontos": 7.14
        },
        {
          "rotulo": "d)",
          "tipo": "texto",
          "enunciado": "Wine:",
          "pontos": 7.14
        },
        {
          "rotulo": "e)",
          "tipo": "texto",
          "enunciado": "To read:",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "TASK 5: Rewrite the sentences correcting the mistakes:",
      "questoes": [
        {
          "rotulo": "a)",
          "tipo": "texto",
          "enunciado": "I only need to say one thing for you.",
          "pontos": 4.29
        },
        {
          "rotulo": "b)",
          "tipo": "texto",
          "enunciado": "The teacher talks English very well.",
          "pontos": 4.29
        },
        {
          "rotulo": "c)",
          "tipo": "texto",
          "enunciado": "He wants to speak that he doesn’t have money.",
          "pontos": 4.29
        },
        {
          "rotulo": "d)",
          "tipo": "texto",
          "enunciado": "His girlfriend doesn’t live by himself.",
          "pontos": 4.29
        },
        {
          "rotulo": "e)",
          "tipo": "texto",
          "enunciado": "We have a lot of to do today.",
          "pontos": 4.29
        },
        {
          "rotulo": "f)",
          "tipo": "texto",
          "enunciado": "The chicken eats all the food by herself.",
          "pontos": 4.29
        },
        {
          "rotulo": "g)",
          "tipo": "texto",
          "enunciado": "My boyfriend and my brother doesn’t like football very much.",
          "pontos": 4.29
        },
        {
          "rotulo": "h)",
          "tipo": "texto",
          "enunciado": "The players likes to talk to their parents.",
          "pontos": 2.81
        }
      ]
    }
  ]
};

export default prova;
