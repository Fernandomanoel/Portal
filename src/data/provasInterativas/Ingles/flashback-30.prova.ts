import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 30: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 30",
  "tema": {
    "de": "#d0d7fb",
    "para": "#afa4f4",
    "destaque": "#273891",
    "forma": "malha",
    "angulo": 145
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
          "tipo": "texto",
          "enunciado": "Does Mr. Clarkson come here every day?",
          "complemento": "Can you tell me...?",
          "pontos": 5.61
        },
        {
          "rotulo": "1.2",
          "tipo": "texto",
          "enunciado": "Will the patient recover in the next few months?",
          "complemento": "Do you have any idea...?",
          "pontos": 5.61
        },
        {
          "rotulo": "1.3",
          "tipo": "texto",
          "enunciado": "Have you been sleeping late recently?",
          "complemento": "Can you tell me...?",
          "pontos": 5.61
        },
        {
          "rotulo": "1.4",
          "tipo": "texto",
          "enunciado": "Has Anna visited Japan recently?",
          "complemento": "Do you know...?",
          "pontos": 5.61
        },
        {
          "rotulo": "1.5",
          "tipo": "texto",
          "enunciado": "Are the cooks preparing our lunch right now?",
          "complemento": "Do you know...?",
          "pontos": 5.61
        },
        {
          "rotulo": "1.6",
          "tipo": "texto",
          "enunciado": "What time is it?",
          "complemento": "Do you have any idea...?",
          "pontos": 5.61
        },
        {
          "rotulo": "1.7",
          "tipo": "texto",
          "enunciado": "Should we leave our personal belongings at the front desk?",
          "complemento": "Can you tell me...?",
          "pontos": 5.61
        },
        {
          "rotulo": "1.7",
          "tipo": "texto",
          "enunciado": "Is the boarding going to be delayed?",
          "complemento": "Do you know...?",
          "pontos": 5.61
        }
      ]
    },
    {
      "titulo": "TASK 2:",
      "instrucoes": [
        "Fill-in the gaps with the following compound adjectives."
      ],
      "banco": [
        "brand-new (2x)",
        "up-to-date",
        "bottle-green",
        "long-sleeved",
        "well-known",
        "narrow-minded"
      ],
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "lacunas",
          "enunciado": "Mike only uses ______________ materials in his paintings. He only wants the best.",
          "pontos": 3.74
        },
        {
          "rotulo": "2.2",
          "tipo": "lacunas",
          "enunciado": "After they regenerated the city center, many ______________ stores were inaugurated.",
          "pontos": 3.74
        },
        {
          "rotulo": "2.3",
          "tipo": "lacunas",
          "enunciado": "Boy scouts have to wear ______________ uniforms, a neutral color.",
          "pontos": 3.74
        },
        {
          "rotulo": "2.4",
          "tipo": "lacunas",
          "enunciado": "Boy scouts have to wear ______________ uniforms, a neutral color.",
          "pontos": 3.74
        },
        {
          "rotulo": "2.5",
          "tipo": "lacunas",
          "enunciado": "In tropical countries, it is impossible to wear ______________ shirts because of the heat.",
          "pontos": 3.74
        },
        {
          "rotulo": "2.6",
          "tipo": "lacunas",
          "enunciado": "Pelé is the most ______________ sportsperson in the world.",
          "pontos": 3.74
        },
        {
          "rotulo": "2.7",
          "tipo": "lacunas",
          "enunciado": "When preparing for the SAT, students need to keep ______________ notes all the time.",
          "pontos": 3.74
        },
        {
          "rotulo": "2.8",
          "tipo": "lacunas",
          "enunciado": "Choosing corrupt governors shows how ______________ voters are",
          "pontos": 3.74
        }
      ]
    },
    {
      "titulo": "TASK 3:",
      "instrucoes": [
        "Choose the correct option to complete the sentences."
      ],
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "escolha",
          "enunciado": "By the end of the match all of us were ________ tired.",
          "opcoes": [
            "rather",
            "highly"
          ],
          "pontos": 3.74
        },
        {
          "rotulo": "3.2",
          "tipo": "escolha",
          "enunciado": "Kelly isn’t just a good piano player ________ fantastic.",
          "opcoes": [
            "pretty",
            "absolutely"
          ],
          "pontos": 3.74
        },
        {
          "rotulo": "3.3",
          "tipo": "escolha",
          "enunciado": "Robert is ________ lazy. In fact, he is the laziest student in class.",
          "opcoes": [
            "completely",
            "extremely"
          ],
          "pontos": 3.74
        },
        {
          "rotulo": "3.4",
          "tipo": "escolha",
          "enunciado": "Sandy is ________ mad! She tore her husband’s clothes after the quarrel.",
          "opcoes": [
            "completely",
            "highly"
          ],
          "pontos": 3.74
        },
        {
          "rotulo": "3.5",
          "tipo": "escolha",
          "enunciado": "Uma looked ________ stunning in her red long dress.",
          "opcoes": [
            "totally",
            "absolutely"
          ],
          "pontos": 3.74
        },
        {
          "rotulo": "3.6",
          "tipo": "escolha",
          "enunciado": "Nowadays, big city dwellers live a fairly / rather stressful life.",
          "opcoes": [
            "fairly",
            "rather"
          ],
          "pontos": 3.74
        }
      ]
    },
    {
      "titulo": "TASK 4: Composition:",
      "instrucoes": [
        "Clothing etiquette varies significantly depending on the culture and the occasion. In many situations, the way people dress conveys respect, professionalism, or social awareness, directly affecting the outcome of an event or interaction.",
        "Write a well-structured text about dress code norms in your country.",
        "Structure your text around these three key elements:",
        "1. The Circumstances: Select two distinct occasions (e.g., corporate office, court of law, religious service, formal party) and detail the expected attire for each.",
        "2. The Impact: Explain how inappropriate dressing could negatively impact a person in those settings (e.g., loss of credibility, refusal of entry, misjudgment by peers).",
        "3. Personal Perspective: Briefly state whether you believe strict dress codes are necessary or outdated in modern society."
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Essay:",
          "pontos": 2.76,
          "linhas": 12,
          "placeholder": "Write your essay here…"
        }
      ]
    }
  ]
};

export default prova;
