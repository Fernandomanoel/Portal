import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 20 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 20 - WRITTEN TEST",
  "tema": {
    "de": "#d0d7fb",
    "para": "#afa4f4",
    "destaque": "#273891",
    "forma": "riscos",
    "angulo": 160
  },
  "tarefas": [
    {
      "titulo": "1. Fill in the blanks with should or might.",
      "instrucoes": [
        "Use should quando quiser:",
        "Dar conselho ou dizer o que é correto fazer.",
        "Ex: You should study more.",
        "Falar sobre algo que esperamos que aconteça.",
        "Ex: He should be home soon.",
        "Use might para:",
        "Falar sobre algo que talvez aconteça, sem certeza.",
        "Ex: She might come later.",
        "Leia bem a frase e pense:",
        "É um conselho/obrigação? Use should.",
        "É algo incerto/possível? Use might."
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "You ________ have called me before breaking the news to dad.",
          "opcoes": [
            "should",
            "might"
          ],
          "pontos": 3.85
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "She ________ have forgotten her personal belongings at home.",
          "opcoes": [
            "should",
            "might"
          ],
          "pontos": 3.85
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "And why ________ you do something you’re not willing to?",
          "opcoes": [
            "should",
            "might"
          ],
          "pontos": 3.85
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "After everything they’ve been through, he ________ never want to see again.",
          "opcoes": [
            "should",
            "might"
          ],
          "pontos": 3.85
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "________ you wear such a short skirt to the fundraiser?",
          "opcoes": [
            "should",
            "might"
          ],
          "pontos": 3.85
        },
        {
          "rotulo": "1.6",
          "tipo": "escolha",
          "enunciado": "As a flight attendant, she ________ have already been in touch with all sorts of people.",
          "opcoes": [
            "should",
            "might"
          ],
          "pontos": 3.85
        },
        {
          "rotulo": "1.7",
          "tipo": "escolha",
          "enunciado": "He ________ be studying harder if he wants to pass the exam.",
          "opcoes": [
            "should",
            "might"
          ],
          "pontos": 3.85
        },
        {
          "rotulo": "1.8",
          "tipo": "escolha",
          "enunciado": "She ________ have given him the wrong number. He never called back.",
          "opcoes": [
            "should",
            "might"
          ],
          "pontos": 3.85
        },
        {
          "rotulo": "1.9",
          "tipo": "escolha",
          "enunciado": "They ________ be looking for a new apartment. I saw them looking at the classifieds yesterday.",
          "opcoes": [
            "should",
            "might"
          ],
          "pontos": 3.85
        },
        {
          "rotulo": "1.10",
          "tipo": "escolha",
          "enunciado": "You ________ go grocery shopping. There’s absolutely no food in the fridge.",
          "opcoes": [
            "should",
            "might"
          ],
          "pontos": 3.85
        }
      ]
    },
    {
      "titulo": "2. Link the following words to their correct definitions.",
      "banco": [
        "1. mat",
        "2. duster",
        "3. cupboard",
        "4. sponge",
        "5. veil",
        "6. cozy",
        "7. wig",
        "8. beard",
        "9. calm",
        "10. joke"
      ],
      "questoes": [
        {
          "rotulo": "a)",
          "tipo": "lacunas",
          "enunciado": "______ the growth of hair on the face of an adult man.",
          "pontos": 3.85
        },
        {
          "rotulo": "b)",
          "tipo": "lacunas",
          "enunciado": "______ warm and comfortable.",
          "pontos": 3.85
        },
        {
          "rotulo": "c)",
          "tipo": "lacunas",
          "enunciado": "______ something said or done to provoke laughter.",
          "pontos": 3.85
        },
        {
          "rotulo": "d)",
          "tipo": "lacunas",
          "enunciado": "______ artificial covering of hair.",
          "pontos": 3.85
        },
        {
          "rotulo": "e)",
          "tipo": "lacunas",
          "enunciado": "______ porous rubber used for washing or cleaning.",
          "pontos": 3.85
        },
        {
          "rotulo": "f)",
          "tipo": "lacunas",
          "enunciado": "______ a piece of fabric placed before an entrance for people to wipe their shoes on.",
          "pontos": 3.85
        },
        {
          "rotulo": "g)",
          "tipo": "lacunas",
          "enunciado": "______ a piece of transparent fabric worn by brides at weddings.",
          "pontos": 3.85
        },
        {
          "rotulo": "h)",
          "tipo": "lacunas",
          "enunciado": "______ free from excitement or passion; tranquil.",
          "pontos": 3.85
        },
        {
          "rotulo": "i)",
          "tipo": "lacunas",
          "enunciado": "______ a brush for removing dust.",
          "pontos": 3.85
        },
        {
          "rotulo": "j)",
          "tipo": "lacunas",
          "enunciado": "______ a closet with shelves for dishes.",
          "pontos": 3.85
        }
      ]
    },
    {
      "titulo": "3. Write one expression for each word given.",
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "texto",
          "enunciado": "dress:",
          "pontos": 3.85
        },
        {
          "rotulo": "3.2",
          "tipo": "texto",
          "enunciado": "hands:",
          "pontos": 3.85
        },
        {
          "rotulo": "3.3",
          "tipo": "texto",
          "enunciado": "haircut:",
          "pontos": 3.85
        },
        {
          "rotulo": "3.4",
          "tipo": "texto",
          "enunciado": "true:",
          "pontos": 3.85
        },
        {
          "rotulo": "3.5",
          "tipo": "texto",
          "enunciado": "stay:",
          "pontos": 3.85
        }
      ]
    },
    {
      "titulo": "COMPOSITION:",
      "instrucoes": [
        "Your best friend is getting married today. Write him/her a letter telling him/her how much this friendship means to you, recalling the good memories the two of you shared back in the day, and wishing the new couple all the best.",
        "Introdução – Diga por que está escrevendo e mostre sua felicidade com o casamento.",
        "Memórias – Fale sobre bons momentos que vocês viveram juntos no passado.",
        "Desejos – Deseje coisas boas para a nova fase da vida dele(a) com o(a) parceiro(a).",
        "Use frases no presente, passado e futuro, e expressões como:",
        "I remember when…",
        "You’ve always been…",
        "I hope you…",
        "I’m so happy for you…"
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Write the letter:",
          "pontos": 3.75,
          "linhas": 10,
          "placeholder": "Write your text here…"
        }
      ]
    }
  ]
};

export default prova;
