import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 27: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 27",
  "tema": {
    "de": "#d4d0fb",
    "para": "#c4a4f4",
    "destaque": "#312791",
    "forma": "riscos",
    "angulo": 200
  },
  "tarefas": [
    {
      "titulo": "TASK 1:",
      "instrucoes": [
        "Use the words job, work, career and employment to fill in the next sentences. Sometimes, multiple options will be possible."
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "The result of our collaborative ________ was the excellent acceptance of our product.",
          "opcoes": [
            "job",
            "work",
            "career",
            "employment"
          ],
          "pontos": 6.24
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "This new website was designed to bring together research and ________ interests of women in management.",
          "opcoes": [
            "job",
            "work",
            "career",
            "employment"
          ],
          "pontos": 6.24
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "This new website was designed to bring together research and ________ interests of women in management.",
          "opcoes": [
            "job",
            "work",
            "career",
            "employment"
          ],
          "pontos": 6.24
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "No efficient measures have been adopted in this country in order to promote significantly both ________ and economic growth.",
          "opcoes": [
            "job",
            "work",
            "career",
            "employment"
          ],
          "pontos": 6.24
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "Her ________ involved typing texts, revising them, and suggesting new terms for contracts.",
          "opcoes": [
            "job",
            "work",
            "career",
            "employment"
          ],
          "pontos": 6.24
        },
        {
          "rotulo": "1.6",
          "tipo": "escolha",
          "enunciado": "In the chemical area, ________ rates are significantly higher in the U.S.A. than in Canada.",
          "opcoes": [
            "job",
            "work",
            "career",
            "employment"
          ],
          "pontos": 6.24
        },
        {
          "rotulo": "1.7",
          "tipo": "escolha",
          "enunciado": "In every company, safe environments, reasonable ________ demands, and regular coworker support are valued items.",
          "opcoes": [
            "job",
            "working",
            "career",
            "employment"
          ],
          "pontos": 6.24
        },
        {
          "rotulo": "1.8",
          "tipo": "escolha",
          "enunciado": "Students generally have ________ aspirations that could be investigated earlier in life.",
          "opcoes": [
            "job",
            "working",
            "career",
            "employment"
          ],
          "pontos": 6.24
        }
      ]
    },
    {
      "titulo": "TASK 2:",
      "instrucoes": [
        "Agree with the following negative or affirmative statements using so, too, either, or neither. When more than one form is possible, use both."
      ],
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "escolha",
          "enunciado": "Paul: I hate veggies!\nHenry:",
          "opcoes": [
            "Me neither!",
            "So do I!",
            "I hate veggies, too!",
            "I hate veggies either!"
          ],
          "varias": true,
          "complemento": "Marcar tudo o que for aplicável.",
          "pontos": 4.92
        },
        {
          "rotulo": "2.2",
          "tipo": "escolha",
          "enunciado": "Nick: Jane has never travelled to India.\nMaggie:",
          "opcoes": [
            "Neither have I!",
            "Neither did I!",
            "So did I!",
            "Either have I!"
          ],
          "varias": true,
          "complemento": "Marcar tudo o que for aplicável.",
          "pontos": 4.92
        },
        {
          "rotulo": "2.3",
          "tipo": "escolha",
          "enunciado": "Paula: \"Last week, I had to study hard for the monthly tests.”\nJean:",
          "opcoes": [
            "\"So had I\"",
            "\"Neither had I\"",
            "\"Me neither!\"",
            "\"So did I!\""
          ],
          "varias": true,
          "complemento": "Marcar tudo o que for aplicável.",
          "pontos": 4.92
        },
        {
          "rotulo": "2.4",
          "tipo": "escolha",
          "enunciado": "Cedric: “I am not sure about this trip. It looks dangerous...”\nRobin:",
          "opcoes": [
            "\"I'm not sure either...\"",
            "\"Neither am I...\"",
            "\"Me too...\"",
            "\"Me neither...\""
          ],
          "varias": true,
          "complemento": "Marcar tudo o que for aplicável.",
          "pontos": 4.92
        },
        {
          "rotulo": "2.5",
          "tipo": "escolha",
          "enunciado": "John: “I will never talk to Andy again!”\nMary:",
          "opcoes": [
            "\"I won't either...\"",
            "\"Neither will I!\"",
            "\"I too\"",
            "\"I will not neither!\""
          ],
          "varias": true,
          "complemento": "Marcar tudo o que for aplicável.",
          "pontos": 4.92
        }
      ]
    },
    {
      "titulo": "TASK 3:",
      "instrucoes": [
        "Select the most appropriate word to complete each sentence."
      ],
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "escolha",
          "enunciado": "It’s time Kelly took the bull by the ... and finished her masters! She’s been doing it for years!",
          "opcoes": [
            "horns",
            "tail",
            "head"
          ],
          "pontos": 4.92
        },
        {
          "rotulo": "3.2",
          "tipo": "escolha",
          "enunciado": "I am in ... minds about my major. I am not sure veterinary medicine will be good choice.",
          "opcoes": [
            "two",
            "no",
            "one"
          ],
          "pontos": 4.92
        },
        {
          "rotulo": "3.3",
          "tipo": "escolha",
          "enunciado": "Whenever Julianne plans a trip, her first impulse is to travel ..., but then she packs two bags!",
          "opcoes": [
            "light",
            "ahead",
            "on"
          ],
          "pontos": 4.92
        },
        {
          "rotulo": "3.4",
          "tipo": "escolha",
          "enunciado": "God, what a day! A flat tire, a blackout, and now extra hours at work. What else can ... wrong today?",
          "opcoes": [
            "going",
            "go",
            "went"
          ],
          "pontos": 4.92
        },
        {
          "rotulo": "3.5",
          "tipo": "escolha",
          "enunciado": "Do you know if Joseph is going through a difficult time? He is always ... the weather these days.",
          "opcoes": [
            "under",
            "up",
            "better"
          ],
          "pontos": 4.92
        }
      ]
    },
    {
      "titulo": "TASK 4: Composition:",
      "instrucoes": [
        "Tourism has become more and more important in the economy of different countries in the world.",
        "Analyze the tourism industry in your country, stating the good and bad points and suggesting one or two courses of action the government should adopt in order to help this sector develop even more."
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Essay:",
          "pontos": 0.88,
          "linhas": 12,
          "placeholder": "Write your essay here…"
        }
      ]
    }
  ]
};

export default prova;
