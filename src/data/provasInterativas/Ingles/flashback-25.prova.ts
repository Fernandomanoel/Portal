import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 25: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 25",
  "tema": {
    "de": "#d0edfb",
    "para": "#a4c1f4",
    "destaque": "#276e91",
    "forma": "ondas",
    "angulo": 135
  },
  "tarefas": [
    {
      "titulo": "TASK 1:",
      "instrucoes": [
        "Match the columns respecting the relative pronouns."
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "I love stores ________ sell imported goods.",
          "opcoes": [
            "that",
            "whose",
            "when"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "I don't appreciate people ________ always believe they're right.",
          "opcoes": [
            "that",
            "who",
            "when"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "I have never seen a train ________ cuts through the mountains.",
          "opcoes": [
            "which",
            "who",
            "that"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "I don't believe there are relationships ________ lasts forever.",
          "opcoes": [
            "that",
            "which",
            "who"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "I hate evenings ________ are too hot.",
          "opcoes": [
            "that",
            "which",
            "who"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.6",
          "tipo": "escolha",
          "enunciado": "I hate mornings ________ I have to wake up early.",
          "opcoes": [
            "where",
            "what",
            "when"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.7",
          "tipo": "escolha",
          "enunciado": "When I travel, I generally visit places ________ I can learn about the place's history.",
          "opcoes": [
            "who",
            "what",
            "where"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.8",
          "tipo": "escolha",
          "enunciado": "There is no point in forgiving politicians ________ are involved in crimes.",
          "opcoes": [
            "who",
            "what",
            "where"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.9",
          "tipo": "escolha",
          "enunciado": "Criminals always return to the site ________ the crime happened",
          "opcoes": [
            "who",
            "what",
            "where"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.10",
          "tipo": "escolha",
          "enunciado": "I can't stand books ________ last forever.",
          "opcoes": [
            "who",
            "what",
            "that"
          ],
          "pontos": 4.29
        }
      ]
    },
    {
      "titulo": "TASK 2:",
      "instrucoes": [
        "Complete the following sentences with may, ought to, should, could, or must.",
        "REMEMBER:",
        "May = pode (possibilidade/permissão)",
        "Ought to / Should = deveria (conselho/recomendação)",
        "Could = poderia / conseguia (capacidade passada/pedido)",
        "Must = deve / tem que (obrigação/dedução)"
      ],
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "lacunas",
          "enunciado": "I _______________ eat dinner a little earlier today to improve my digestion.",
          "pontos": 4.29
        },
        {
          "rotulo": "2.2",
          "tipo": "lacunas",
          "enunciado": "Maggie needs a high grade in her test tomorrow. She _______________ study a lot for it.",
          "pontos": 4.29
        },
        {
          "rotulo": "2.3",
          "tipo": "lacunas",
          "enunciado": "John is all sweaty and panting. He _______________ be really tired.",
          "pontos": 4.29
        },
        {
          "rotulo": "2.4",
          "tipo": "lacunas",
          "enunciado": "Side effects of this medication _______________ include upset stomach and fever.",
          "pontos": 4.29
        },
        {
          "rotulo": "2.5",
          "tipo": "lacunas",
          "enunciado": "Considering the amount of work at the company, the Smiths _______________ need to work late all week.",
          "pontos": 4.29
        }
      ]
    },
    {
      "titulo": "TASK 3:",
      "instrucoes": [
        "Fill in the gaps with the correct form of the verbs given.",
        "REMEMBER: Use the -ing form (gerund) after certain verbs and expressions, such as enjoy, fancy, consider and how about. Use the to + infinitive after expressions such as want, would like, would love and decide. Remember that some verbs are followed by -ing, while others are followed by to + verb. Always pay attention to the word or expression that comes before the verb!"
      ],
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "lacunas",
          "enunciado": "[TO DIET] Does Henry fancy _______________?",
          "pontos": 4.29
        },
        {
          "rotulo": "3.2",
          "tipo": "lacunas",
          "enunciado": "[TO WATCH] Would you like _______________ a game tonight?",
          "pontos": 4.29
        },
        {
          "rotulo": "3.3",
          "tipo": "lacunas",
          "enunciado": "[TO VISIT] How about _______________ the dentist tomorrow?",
          "pontos": 4.29
        },
        {
          "rotulo": "3.4",
          "tipo": "lacunas",
          "enunciado": "[TO TAKE] Would you consider _______________ a pain killer for your backache?",
          "pontos": 4.29
        },
        {
          "rotulo": "3.5",
          "tipo": "lacunas",
          "enunciado": "[TO GO OUT] Would you like _______________ with Sam and I tonight?",
          "pontos": 4.29
        }
      ]
    },
    {
      "titulo": "TASK 4: Composition:",
      "instrucoes": [
        "Your vacation is coming up and, among the arrangements you need to make for your trip to Europe, you would like to have a physical checkup before traveling. Your wife/husband, however, is not very keen on the idea. Write her/him an email listing the benefits of doing it, and suggesting when you could do it in relation to the other arrangements both of you have to make (pack, buy currency, check itinerary, etc.)."
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Essay:",
          "pontos": 14.2,
          "linhas": 12,
          "placeholder": "Write your essay here…"
        }
      ]
    }
  ]
};

export default prova;
