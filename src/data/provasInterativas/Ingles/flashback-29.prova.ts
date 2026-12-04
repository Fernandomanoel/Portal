import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 29: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 29",
  "tema": {
    "de": "#d0f4fb",
    "para": "#a4cff4",
    "destaque": "#277f91",
    "forma": "ondas",
    "angulo": 175
  },
  "tarefas": [
    {
      "titulo": "TASK 1:",
      "instrucoes": [
        "Put the adjectives in parentheses in the correct order to complete the sentences.",
        "You can remember the standard sequence using the acronym OSASCOMP:",
        "1. Opinion (how you feel about it) — lovely, beautiful, horrible, nice",
        "2. Size (how big or small) — big, small, tall, huge",
        "3. Age (how old or new) — old, new, young, ancient",
        "4. Shape (the form) — round, square, flat",
        "5. Colour (the hue) — red, blue, green, yellow",
        "6. Origin (where it comes from) — American, Japanese, French",
        "7. Material (what it is made of) — wooden, metal, plastic, silk",
        "8. Purpose (what it is used for) — sleeping (bag), cooking (pot), writing (paper)"
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "Paige is a ________ lady who has got a promotion recently.",
          "opcoes": [
            "C-A-B",
            "B-A-C",
            "B-C-A",
            "C-B-A"
          ],
          "complemento": "a) intelligent\nb) young\nc) nice",
          "pontos": 4.41
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "Curt put all his ________ belongings in a box.",
          "opcoes": [
            "C-B-D-A",
            "A-B-C-D",
            "D-A-C-B",
            "B-A-D-C"
          ],
          "complemento": "A) wooden\nB) round\nC) small\nD) black",
          "pontos": 4.41
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "Mr. Lee wears a ________ shirt to go to work.",
          "opcoes": [
            "A-B-C",
            "C-A-B",
            "B-A-C",
            "C-B-A"
          ],
          "complemento": "A) Clean\nB) Old-fashioned\nC) Flannel",
          "pontos": 4.41
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "I’ll give this ________ book to my mother as a gift for her birthday. (Spanish / new / beautiful)",
          "opcoes": [
            "A-B-C",
            "C-A-B",
            "B-A-C",
            "C-B-A"
          ],
          "complemento": "A) Spanish\nB) New\nC) Beautiful",
          "pontos": 4.41
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "We have watched a ________ movie. (classic / wonderful / Italian)",
          "opcoes": [
            "A-B-C",
            "C-A-B",
            "B-A-C",
            "B-C-A"
          ],
          "complemento": "A) Italian\nB) wonderful\nC) classic",
          "pontos": 4.41
        },
        {
          "rotulo": "1.6",
          "tipo": "escolha",
          "enunciado": "Roberta has this ________ hair.",
          "opcoes": [
            "A-B-C",
            "C-A-B",
            "B-A-C",
            "B-C-A"
          ],
          "complemento": "A) curly\nB) wonderful\nC) red",
          "pontos": 4.41
        },
        {
          "rotulo": "1.7",
          "tipo": "escolha",
          "enunciado": "Steve has created a ________ sculpture.",
          "opcoes": [
            "A-B-C",
            "C-A-B",
            "B-A-C",
            "B-C-A"
          ],
          "complemento": "A) Fantastic\nB) Huge\nC) Stainless-steel",
          "pontos": 4.41
        },
        {
          "rotulo": "1.8",
          "tipo": "escolha",
          "enunciado": "America is full of houses. (brick / lovely / old).",
          "opcoes": [
            "A-B-C",
            "C-A-B",
            "B-A-C",
            "B-C-A"
          ],
          "complemento": "A) Brick\nB) Lovely\nC) Old",
          "pontos": 4.41
        },
        {
          "rotulo": "1.9",
          "tipo": "escolha",
          "enunciado": "Who is that ________ surfer over there?",
          "opcoes": [
            "A-B-C",
            "C-A-B",
            "B-A-C",
            "B-C-A"
          ],
          "complemento": "A) Swiss\nB) Weird\nC) Blond",
          "pontos": 4.41
        },
        {
          "rotulo": "1.10",
          "tipo": "escolha",
          "enunciado": "Among other things, we bought a ________ bowl. (serving / tiny / Japanese)",
          "opcoes": [
            "A-B-C",
            "C-A-B",
            "B-A-C",
            "B-C-A"
          ],
          "complemento": "A) serving\nB) tiny\nC) Japanese",
          "pontos": 4.41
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
          "pontos": 2.94
        },
        {
          "rotulo": "2.2",
          "tipo": "lacunas",
          "enunciado": "After they regenerated the city center, many ______________ stores were inaugurated.",
          "pontos": 2.94
        },
        {
          "rotulo": "2.3",
          "tipo": "lacunas",
          "enunciado": "Boy scouts have to wear ______________ uniforms, a neutral color.",
          "pontos": 2.94
        },
        {
          "rotulo": "2.4",
          "tipo": "lacunas",
          "enunciado": "Boy scouts have to wear ______________ uniforms, a neutral color.",
          "pontos": 2.94
        },
        {
          "rotulo": "2.5",
          "tipo": "lacunas",
          "enunciado": "In tropical countries, it is impossible to wear ______________ shirts because of the heat.",
          "pontos": 2.94
        },
        {
          "rotulo": "2.6",
          "tipo": "lacunas",
          "enunciado": "Pelé is the most ______________ sportsperson in the world.",
          "pontos": 2.94
        },
        {
          "rotulo": "2.7",
          "tipo": "lacunas",
          "enunciado": "When preparing for the SAT, students need to keep ______________ notes all the time.",
          "pontos": 2.94
        },
        {
          "rotulo": "2.8",
          "tipo": "lacunas",
          "enunciado": "Choosing corrupt governors shows how ______________ voters are",
          "pontos": 2.94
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
          "pontos": 2.94
        },
        {
          "rotulo": "3.2",
          "tipo": "escolha",
          "enunciado": "Kelly isn’t just a good piano player ________ fantastic.",
          "opcoes": [
            "pretty",
            "absolutely"
          ],
          "pontos": 2.94
        },
        {
          "rotulo": "3.3",
          "tipo": "escolha",
          "enunciado": "Robert is ________ lazy. In fact, he is the laziest student in class.",
          "opcoes": [
            "completely",
            "extremely"
          ],
          "pontos": 2.94
        },
        {
          "rotulo": "3.4",
          "tipo": "escolha",
          "enunciado": "Sandy is ________ mad! She tore her husband’s clothes after the quarrel.",
          "opcoes": [
            "completely",
            "highly"
          ],
          "pontos": 2.94
        },
        {
          "rotulo": "3.5",
          "tipo": "escolha",
          "enunciado": "Uma looked ________ stunning in her red long dress.",
          "opcoes": [
            "totally",
            "absolutely"
          ],
          "pontos": 2.94
        },
        {
          "rotulo": "3.6",
          "tipo": "escolha",
          "enunciado": "Nowadays, big city dwellers live a fairly / rather stressful life.",
          "opcoes": [
            "fairly",
            "rather"
          ],
          "pontos": 2.94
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
          "pontos": 14.74,
          "linhas": 12,
          "placeholder": "Write your essay here…"
        }
      ]
    }
  ]
};

export default prova;
