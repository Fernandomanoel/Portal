import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 26: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 26",
  "tema": {
    "de": "#d0dbfb",
    "para": "#a7a4f4",
    "destaque": "#274391",
    "forma": "malha",
    "angulo": 160
  },
  "tarefas": [
    {
      "titulo": "TASK 1:",
      "instrucoes": [
        "Read the following sentences and fill in the gaps with the comparative or superlative form of the words given."
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "I prefer Luke’s armchair because it is ________ Regina’s.",
          "opcoes": [
            "more comfortable than",
            "most comfortable",
            "comfortabler than",
            "comfortablest"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "Airplanes are much ________ and ________ helicopters.",
          "opcoes": [
            "fastest / safest",
            "faster / safer than",
            "more fast / most safe",
            "faster / than safer"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "I bought you the Italian coat, which was ________ in the store.",
          "opcoes": [
            "the most expensive",
            "the expensiviest",
            "more expensive",
            "expensiver"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "In this school, there are ________ boys ________ girls: 50 of each.",
          "opcoes": [
            "as many / as",
            "more / than",
            "as much / than",
            "as many / than"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "Robert is ________ anyone else in the family.",
          "opcoes": [
            "the youngest",
            "younger than",
            "youngest than",
            "the younger"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.6",
          "tipo": "escolha",
          "enunciado": "The mathematics test is not ________ the physics one.",
          "opcoes": [
            "difficulter than",
            "the difficultest",
            "as difficult as",
            "as difficult than"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.7",
          "tipo": "escolha",
          "enunciado": "Washington is ________ from New York than New Jersey.",
          "opcoes": [
            "farer than",
            "farest than",
            "farther than",
            "further than"
          ],
          "pontos": 5.26
        },
        {
          "rotulo": "1.8",
          "tipo": "escolha",
          "enunciado": "It’s easy to decide who’s getting the promotion. Ken is ________ in the department.",
          "opcoes": [
            "the most talented",
            "the talentedest",
            "more talented than",
            "talentender than"
          ],
          "pontos": 5.26
        }
      ]
    },
    {
      "titulo": "TASK 2:",
      "instrucoes": [
        "Transform the following active sentences into passive ones, respecting their new beginning.",
        "FOR EXAMPLE:",
        "The teachers have already corrected all tests.",
        "The tests have already been corrected by the teachers."
      ],
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "texto",
          "enunciado": "The teachers have already corrected all tests.",
          "complemento": "— All tests have...",
          "pontos": 5.26
        },
        {
          "rotulo": "2.2",
          "tipo": "texto",
          "enunciado": "The dentist pulled out my last wisdom tooth yesterday.",
          "complemento": "— My last wisdom tooth was...",
          "pontos": 5.26
        },
        {
          "rotulo": "2.3",
          "tipo": "texto",
          "enunciado": "The village dwellers donated all the materials for the Johnsons after the Earthquake.",
          "complemento": "— All the materials for the Johnsons were...",
          "pontos": 5.26
        },
        {
          "rotulo": "2.4",
          "tipo": "texto",
          "enunciado": "The workers will fix the ladder before dawn.",
          "complemento": "— The ladder will be...",
          "pontos": 5.26
        },
        {
          "rotulo": "2.5",
          "tipo": "texto",
          "enunciado": "They have made the life of taxpayers even more difficult.",
          "complemento": "— The life of taxpayers have been...",
          "pontos": 5.26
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
          "pontos": 5.26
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
          "pontos": 5.26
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
          "pontos": 5.26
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
          "pontos": 5.26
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
          "pontos": 5.26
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
          "pontos": 5.32,
          "linhas": 12,
          "placeholder": "Write your essay here…"
        }
      ]
    }
  ]
};

export default prova;
