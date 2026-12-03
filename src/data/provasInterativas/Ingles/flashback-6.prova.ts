import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 6 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 6 - WRITTEN TEST",
  "tema": {
    "de": "#d0dbfb",
    "para": "#a7a4f4",
    "destaque": "#274391",
    "forma": "bolhas",
    "angulo": 145
  },
  "tarefas": [
    {
      "titulo": "TASK 1: Fill in the blanks with SOMETHING, ANYTHING, NOTHING or EVERYTHING:",
      "instrucoes": [
        "something - Afirmações (algo) - I heard something outside.",
        "anything - Negativas e perguntas (algo/qualquer coisa) - Did you see anything? / I didn’t see anything.",
        "nothing - Frases afirmativas com sentido negativo (nada) - Nothing happened last night.",
        "everything - Tudo (todas as coisas) - Everything was perfect at the party."
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "lacunas",
          "enunciado": "I studied ______________________ yesterday. I don’t need to study today.",
          "pontos": 4.55
        },
        {
          "rotulo": "1.2",
          "tipo": "lacunas",
          "enunciado": "They wanted to play __________________________ with Norma and Bob.",
          "pontos": 4.55
        },
        {
          "rotulo": "1.3",
          "tipo": "lacunas",
          "enunciado": "Did you eat ______________________________ before lunch?",
          "pontos": 4.55
        },
        {
          "rotulo": "1.4",
          "tipo": "lacunas",
          "enunciado": "I liked almost ____________________ at the store. I only liked the T-shirts.",
          "pontos": 4.55
        },
        {
          "rotulo": "1.5",
          "tipo": "lacunas",
          "enunciado": "They didn’t wash __________________________ when they arrived home.",
          "pontos": 2.27
        }
      ]
    },
    {
      "titulo": "TASK 2: Fill in the blanks with 'STILL' or 'YET':",
      "instrucoes": [
        "still - Ação ainda está acontecendo - Antes do verbo principal - He is still sleeping.",
        "yet - Ação esperada, mas não aconteceu - Final da frase, normalmente em perguntas ou negativas - She didn't arrive yet."
      ],
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "lacunas",
          "enunciado": "I ______ go to the park on Sundays.",
          "pontos": 4.55
        },
        {
          "rotulo": "2.2",
          "tipo": "lacunas",
          "enunciado": "She didn’t come ______.",
          "pontos": 4.55
        },
        {
          "rotulo": "2.3",
          "tipo": "lacunas",
          "enunciado": "He ______ didn’t sleep.",
          "pontos": 4.55
        },
        {
          "rotulo": "2.4",
          "tipo": "lacunas",
          "enunciado": "I didn’t eat ______.",
          "pontos": 4.55
        },
        {
          "rotulo": "2.5",
          "tipo": "lacunas",
          "enunciado": "Do you ______ play soccer every week?",
          "pontos": 4.55
        }
      ]
    },
    {
      "titulo": "TASK 3. Check the most appropriate translation to English",
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "escolha",
          "enunciado": "Quem foi ao teatro com Donna ontem à noite?",
          "opcoes": [
            "Who went to the theater with Donna last night?",
            "Who goes to the theater with Donna last night?",
            "Who to go to the theater with Donna yesterday at night?"
          ],
          "pontos": 11.36
        },
        {
          "rotulo": "3.2",
          "tipo": "escolha",
          "enunciado": "Eu gostei de morar na avenida Oxford.",
          "opcoes": [
            "I liked living on Oxford Street",
            "I liked living at Oxford Avenue",
            "I liked living in Oxford Avenue."
          ],
          "pontos": 11.36
        },
        {
          "rotulo": "3.3",
          "tipo": "escolha",
          "enunciado": "As meninas não tiveram caxumba.",
          "opcoes": [
            "The girls didn't have mumps.",
            "The girls didn't catch a cold.",
            "The girls didn't have a headache."
          ],
          "pontos": 11.36
        },
        {
          "rotulo": "3.4",
          "tipo": "escolha",
          "enunciado": "Aqueles meninos estão muito pálidos.",
          "opcoes": [
            "Those boys are very pale.",
            "These boys are very healthy.",
            "These boys are very sick."
          ],
          "pontos": 11.36
        },
        {
          "rotulo": "3.5",
          "tipo": "escolha",
          "enunciado": "Quem veio do Canadá no Ano Novo?",
          "opcoes": [
            "Who came from Canada on New Year's?",
            "Who came from Canada on Christmas?",
            "Who came from Canada on Thanksgiving?"
          ],
          "pontos": 11.34
        }
      ]
    }
  ]
};

export default prova;
