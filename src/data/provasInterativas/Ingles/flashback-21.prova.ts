import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 21 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 21 - WRITTEN TEST",
  "tema": {
    "de": "#d0e3fb",
    "para": "#a4aff4",
    "destaque": "#275591",
    "forma": "ondas",
    "angulo": 200
  },
  "tarefas": [
    {
      "titulo": "1. Complete the sentences with the appropriate preposition.",
      "instrucoes": [
        "Leia a frase com atenção e pense na relação entre as palavras para escolher a preposição correta (ex.: lugar, tempo, movimento, causa).",
        "Exemplos comuns: in, on, at, from, to, into, with, between, by.",
        "Dica: preposições indicam onde, quando ou como algo acontece."
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "lacunas",
          "enunciado": "I can’t believe I forgot my documents ________ the drawer.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.2",
          "tipo": "lacunas",
          "enunciado": "Her car is the red one parked ________ to yours and mine.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.3",
          "tipo": "lacunas",
          "enunciado": "If you want to pass the exam, you should buckle ________ and study.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.4",
          "tipo": "lacunas",
          "enunciado": "Erik comes ________ a very traditional family, with strict moral values.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.5",
          "tipo": "lacunas",
          "enunciado": "She walked ________ the room looking for her missing earring.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.6",
          "tipo": "lacunas",
          "enunciado": "Let’s call it a date? I’ll pick you up ________ 8 o'clock then.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.7",
          "tipo": "lacunas",
          "enunciado": "How did you go ________ this situation without any help?",
          "pontos": 7.14
        },
        {
          "rotulo": "1.8",
          "tipo": "lacunas",
          "enunciado": "________ you and me: he’s not that into you.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.9",
          "tipo": "lacunas",
          "enunciado": "I took this money ________ my savings.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.10",
          "tipo": "lacunas",
          "enunciado": "Get ________, you’re ten minutes late. You don’t want to miss the flight!",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "2. Complete the text with the following words:",
      "instrucoes": [
        "Leia o texto todo primeiro para entender o tema geral (jardinagem e seus benefícios).",
        "Depois, preencha com as palavras que fazem sentido no contexto.",
        "Dica: observe se a palavra deve ser um substantivo, adjetivo ou verbo.",
        "Preste atenção na gramática para combinar o tempo verbal e plural/singular."
      ],
      "banco": [
        "rewarding",
        "bustle",
        "plants",
        "gardening",
        "physical",
        "gardens",
        "beauty"
      ],
      "questoes": [
        {
          "tipo": "escolha",
          "enunciado": "The ________ of colorful healthy ________ is an expression of the care florists have while gardening and the results are ________ . There are still many other reasons for ________: as an exercise (gardening requires quite a lot of ________ energy); to learn (gardeners say that the more they learn about plants, the more they want to know); to make money (gardening can lead to a job at a local garden center or it can even be the start of one’s own company); to make memories (for example, planting a special type of flower or plant makes them remember good moments). Most importantly, many people say that they feel at peace when they are in their ________. Gardens play an important role in well-being. It can be a private escape and a tranquil retreat from the hustle and ________ of everyday life.",
          "opcoes": [
            "beauty, plants, rewarding, gardening, physical, gardens, bustle",
            "gardening, plants, gardens, rewarding, beauty, physical, bustle",
            "physical, gardening, bustle, beauty, plants, gardens, rewarding"
          ],
          "rotulo": "1.",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "3. Rewrite the sentences below using the appropriate expression to replace the bolded parts.",
      "instrucoes": [
        "Pense em expressões equivalentes em inglês que transmitem a mesma ideia."
      ],
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "texto",
          "enunciado": "He was so tired, that he decided to **sleep a little** before lunch.",
          "pontos": 7.14
        },
        {
          "rotulo": "3.2",
          "tipo": "texto",
          "enunciado": "The prime minister believes that investments in education will never **be compensated**.",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "COMPOSITION:",
      "instrucoes": [
        "Estrutura recomendada:",
        "1. Saudação formal (ex: Dear Sir/Madam, To whom it may concern)",
        "2. Introdução (por que você está escrevendo)",
        "3. Explicação do problema",
        "4. Consequências desse problema",
        "5. Sugestões de solução",
        "6. Conclusão com pedido de ação e agradecimento.",
        "You’re an environmentalist and you’ve just found out that oil companies are dumping their waste into the Atlantic Ocean. Write them a letter expressing your opinion about this and telling them how to make up for the environmental damages that they are causing."
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Write the letter:",
          "pontos": 7.18,
          "linhas": 10,
          "placeholder": "Write your text here…"
        }
      ]
    }
  ]
};

export default prova;
