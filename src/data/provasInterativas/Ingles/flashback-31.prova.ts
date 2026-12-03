import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 31: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 31",
  "tema": {
    "de": "#d0e3fb",
    "para": "#a4aff4",
    "destaque": "#275591",
    "forma": "bolhas",
    "angulo": 135
  },
  "tarefas": [
    {
      "titulo": "TASK 1:",
      "instrucoes": [
        "Rewrite the following questions.",
        "For example:",
        "Q: Is the show going to be here?",
        "A: Can you tell me if the show is going to be here?"
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "If it gets any hotter than this, our water supply (to disappear)",
          "opcoes": [
            "will disappear",
            "won't disappear",
            "have disappeared"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "In case a war breaks out, (to be) lots of casualties.",
          "opcoes": [
            "there will be",
            "will be",
            "there be"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "The governors will certainly have a lot of trouble controlling inflation if they (to act) now.",
          "opcoes": [
            "don't act",
            "doesn't act",
            "to act"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "If we (to bake) a cake now, it will no longer be fresh for tomorrow’s party.",
          "opcoes": [
            "to bake",
            "bake",
            "baked"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "It won't be safe to drive the car if you (to change) the tires. The mechanic can do it for you.",
          "opcoes": [
            "don't change",
            "doesn't change",
            "change"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.6",
          "tipo": "escolha",
          "enunciado": "If the price of gas gets too high, I probably (to need) to start using public transport.",
          "opcoes": [
            "will probably need",
            "should probably need",
            "can probably need"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.7",
          "tipo": "escolha",
          "enunciado": "The whole team (to celebrate) the championship if they play well today.",
          "opcoes": [
            "will celebrate",
            "will to celebrate",
            "will celebrated"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.8",
          "tipo": "escolha",
          "enunciado": "People will rebel against the system if the police (to do) their job well.",
          "opcoes": [
            "don't do",
            "doesn't do",
            "won't do"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.9",
          "tipo": "escolha",
          "enunciado": "I (to be) able to sleep if there is too much noise.",
          "opcoes": [
            "don't be",
            "won't be",
            "didn't be"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.10",
          "tipo": "escolha",
          "enunciado": "I (to be) able to sleep if there is too much noise.",
          "opcoes": [
            "don't be",
            "won't be",
            "didn't be"
          ],
          "pontos": 4.29
        }
      ]
    },
    {
      "titulo": "TASK 2:",
      "instrucoes": [
        "Read the situations and complete the sentences with your own ideas. Use the correct conditional structure.",
        "For example:",
        "SITUATION: Sarah spends too much time on social media. As a result, she doesn't have enough time to study.",
        "SUGGESTED ANSWER: If Sarah spends too much time on social media, she won't have enough time to study.",
        "SUGGESTED ANSWER: Sarah would have enough time to study if she didn't spend too much time on social media."
      ],
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "texto",
          "enunciado": "SITUATION: Ryan spends too much money on stuff. As a result, she doesn't have enough money to buy a car.",
          "pontos": 5.71
        },
        {
          "rotulo": "2.2",
          "tipo": "texto",
          "enunciado": "SITUATION: I don't have a car, so I am not able to travel to work more comfortably.",
          "pontos": 5.71
        },
        {
          "rotulo": "2.3",
          "tipo": "texto",
          "enunciado": "SITUATION: Jim is a couch potato and, because of this, he is overweight.",
          "pontos": 5.71
        },
        {
          "rotulo": "2.4",
          "tipo": "texto",
          "enunciado": "SITUATION: Unfortunately, tomorrow is Wednesday, and not Saturday. So, I can’t sleep late.",
          "pontos": 5.71
        }
      ]
    },
    {
      "titulo": "TASK 3:",
      "instrucoes": [
        "Formulate complete and grammatically correct sentences using all the provided words for each item.",
        "Do not omit any of the words listed. You may add extra words (such as articles, prepositions, or auxiliary verbs) to make the sentence natural and correct. Change the verbs into the specified tense.",
        "EXAMPLE:",
        "I / not see / Lisa / this week [Present Perfect]",
        "I have not seen Lisa this week."
      ],
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "texto",
          "enunciado": "I /not talk / Lisa / yesterday [Simple Past]",
          "pontos": 4.29
        },
        {
          "rotulo": "3.2",
          "tipo": "texto",
          "enunciado": "They / be / married / 1980 [Present Perfect]",
          "pontos": 5.71
        },
        {
          "rotulo": "3.3",
          "tipo": "texto",
          "enunciado": "I / get / my dog / two years [Simple Past]",
          "pontos": 4.29
        },
        {
          "rotulo": "3.4",
          "tipo": "texto",
          "enunciado": "it / rain / all day [Present Perfect]",
          "pontos": 5.71
        }
      ]
    },
    {
      "titulo": "TASK 4: Composition:",
      "instrucoes": [
        "Staying fit is vital at any age, but fitness needs and physical limitations change over time.",
        "Write a well-structured text examining how fitness habits and facility access vary by age group in your country.",
        "Use the prompts below to guide your writing:",
        "Choose 2 Age Groups: (e.g., Children/Teens, Working Adults, or Senior Citizens).",
        "Compare Exercises: Contrast high-impact/intensity activities with low-impact/mobility-focused routines suitable for each group.",
        "Assess Accessibility: Discuss whether local infrastructure (free public outdoor gyms, private fitness centers, green areas) effectively meets their needs.",
        "Write 150–200 words."
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Essay:",
          "pontos": 14.26,
          "linhas": 12,
          "placeholder": "Write your essay here…"
        }
      ]
    }
  ]
};

export default prova;
