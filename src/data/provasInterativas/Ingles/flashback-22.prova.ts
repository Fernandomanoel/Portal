import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 22 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 22 - WRITTEN TEST",
  "tema": {
    "de": "#d0d3fb",
    "para": "#b7a4f4",
    "destaque": "#272e91",
    "forma": "malha",
    "angulo": 115
  },
  "tarefas": [
    {
      "titulo": "1. Complete the sentences with the appropriate form of the verbs given.",
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "lacunas",
          "enunciado": "She __________ about his plans yet. (to tell - present perfect)",
          "pontos": 5
        },
        {
          "rotulo": "1.2",
          "tipo": "lacunas",
          "enunciado": "All goals __________ by the end of the week. (to meet – future)",
          "pontos": 5
        },
        {
          "rotulo": "1.3",
          "tipo": "lacunas",
          "enunciado": "Reviews __________ by renowned movie critics. (to make – past)",
          "pontos": 5
        },
        {
          "rotulo": "1.4",
          "tipo": "lacunas",
          "enunciado": "She __________ to have a stiff upper lip and never show her feelings. (to teach – past)",
          "pontos": 5
        },
        {
          "rotulo": "1.5",
          "tipo": "lacunas",
          "enunciado": "I __________ that this is the best baked potato in town. (to tell – past)",
          "pontos": 5
        },
        {
          "rotulo": "1.6",
          "tipo": "lacunas",
          "enunciado": "The new furniture __________ tomorrow morning. (to deliver - future)",
          "pontos": 5
        },
        {
          "rotulo": "1.7",
          "tipo": "lacunas",
          "enunciado": "She __________ by the top dog, and now she’s acting all bossy. (to hire – past)",
          "pontos": 5
        },
        {
          "rotulo": "1.8",
          "tipo": "lacunas",
          "enunciado": "They __________ walking around the park together. (to see – present perfect)",
          "pontos": 5
        },
        {
          "rotulo": "1.9",
          "tipo": "lacunas",
          "enunciado": "__________ all these letters by tomorrow morning? (you - to deliver – future)",
          "pontos": 5
        },
        {
          "rotulo": "1.10",
          "tipo": "lacunas",
          "enunciado": "He __________ for not delivering a good job. (to fire – past)",
          "pontos": 5
        }
      ]
    },
    {
      "titulo": "2. Fill in the blanks with to be used to and the verb given in the appropriate form.",
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "lacunas",
          "enunciado": "Don’t worry! I __________ late at night and I can give you a ride. (to drive)",
          "pontos": 5
        },
        {
          "rotulo": "2.2",
          "tipo": "lacunas",
          "enunciado": "We __________ on weekends. You should join us. (to hike)",
          "pontos": 5
        },
        {
          "rotulo": "2.3",
          "tipo": "lacunas",
          "enunciado": "Mary Alice and I __________ camping together and we always have a blast. (to go)",
          "pontos": 5
        },
        {
          "rotulo": "2.4",
          "tipo": "lacunas",
          "enunciado": "Are you __________ late on weekends? (to sleep)",
          "pontos": 5
        },
        {
          "rotulo": "2.5",
          "tipo": "lacunas",
          "enunciado": "I am __________ friends over for dinner. You should join us. (to have)",
          "pontos": 5
        }
      ]
    },
    {
      "titulo": "3. Link the expressions to the corresponding picture.",
      "banco": [
        "1. To get seasick",
        "2. Volunteer work",
        "3. To be worried",
        "4. To get sunburnt"
      ],
      "questoes": [
        {
          "rotulo": "Picture 1",
          "tipo": "escolha",
          "enunciado": "",
          "opcoes": [
            "To get seasick",
            "Volunteer work",
            "To be worried",
            "To get sunburnt"
          ],
          "imagem": {
            "url": "/provas/ingles/flashback-22-1.jpg",
            "alt": "Rapaz de costas, com a pele queimada, segurando uma prancha na praia"
          },
          "pontos": 5
        },
        {
          "rotulo": "Picture 2",
          "tipo": "escolha",
          "enunciado": "",
          "opcoes": [
            "To get seasick",
            "Volunteer work",
            "To be worried",
            "To get sunburnt"
          ],
          "imagem": {
            "url": "/provas/ingles/flashback-22-2.jpg",
            "alt": "Mulher com a mão no rosto, de olhos fechados"
          },
          "pontos": 5
        },
        {
          "rotulo": "Picture 3",
          "tipo": "escolha",
          "enunciado": "",
          "opcoes": [
            "To get seasick",
            "Volunteer work",
            "To be worried",
            "To get sunburnt"
          ],
          "imagem": {
            "url": "/provas/ingles/flashback-22-3.jpg",
            "alt": "Rapaz debruçado sobre o mar"
          },
          "pontos": 5
        },
        {
          "rotulo": "Picture 4",
          "tipo": "escolha",
          "enunciado": "",
          "opcoes": [
            "To get seasick",
            "Volunteer work",
            "To be worried",
            "To get sunburnt"
          ],
          "imagem": {
            "url": "/provas/ingles/flashback-22-4.jpg",
            "alt": "Rapaz sorrindo, de luvas amarelas, recolhendo lixo ao ar livre"
          },
          "pontos": 5
        }
      ]
    },
    {
      "titulo": "COMPOSITION",
      "instrucoes": [
        "You work for an NGO (Non-Governmental Organization) and you’re looking for donors to help your social cause. Write a letter to the CEO of an international company describing your social cause, its social impacts, and why donating money to your cause would help your institution and make his company look better for investors."
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Write the letter:",
          "pontos": 5,
          "linhas": 10,
          "placeholder": "Write your text here…"
        }
      ]
    }
  ]
};

export default prova;
