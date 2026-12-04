import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 7 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 7 - WRITTEN TEST",
  "tema": {
    "de": "#d4d0fb",
    "para": "#c4a4f4",
    "destaque": "#312791",
    "forma": "ondas",
    "angulo": 135
  },
  "tarefas": [
    {
      "titulo": "TASK 1: Fill in the blanks with SOME, SOME OF, ANY, ANY OF, NO or NONE OF:",
      "instrucoes": [
        "some - Afirmativas, quando não se especifica o grupo - I bought some flowers.",
        "some of - Afirmativas, quando o grupo está claro (these, those, the...) - I read some of these books.",
        "any - Negativas e perguntas (sem especificar grupo) - I don’t have any money. / Do you want any?",
        "any of - Negativas e perguntas com grupo definido - Did you eat any of these cookies?",
        "no - Frases afirmativas com sentido negativo - No students came to class.",
        "none of - Mesma ideia de “no”, mas com grupo definido - None of my friends likes pizza."
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "I wanted to buy ________ these bikinis but I have ________ money.",
          "opcoes": [
            "none of, no",
            "some of, no",
            "some of, any"
          ],
          "pontos": 2.9
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "________ the lifeguards want to go to the lake. They are on vacation.",
          "opcoes": [
            "any of",
            "no",
            "none of"
          ],
          "pontos": 2.9
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "Did you take ________ foreigners to the cottage?",
          "opcoes": [
            "any",
            "any of",
            "none of"
          ],
          "pontos": 2.9
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "She read ________ the new magazines. She doesn’t like to read.",
          "opcoes": [
            "any of",
            "no",
            "none of"
          ],
          "pontos": 2.9
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "________ the products are on sale, but ________ are expensive.",
          "opcoes": [
            "none of, no",
            "some of, some",
            "some of, any"
          ],
          "pontos": 2.9
        },
        {
          "rotulo": "1.6",
          "tipo": "escolha",
          "enunciado": "Did they speak with ________ those men?",
          "opcoes": [
            "any",
            "any of",
            "none of"
          ],
          "pontos": 2.9
        }
      ]
    },
    {
      "titulo": "QUESTION 2: Fill in the blanks with ALL THE, THE WHOLE or EVERYTHING:",
      "instrucoes": [
        "all the - Com substantivos contáveis no plural - All the students passed the test.",
        "the whole - Com substantivos incontáveis ou singulares - I read the whole book.",
        "everything - Quando se refere a todas as coisas (geral) - Everything is ready for the trip."
      ],
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "lacunas",
          "enunciado": "____________________________________ departments are on sale.",
          "pontos": 2.9
        },
        {
          "rotulo": "2.2",
          "tipo": "lacunas",
          "enunciado": "Did the cashier understand _______________________ the customer said?",
          "pontos": 2.9
        },
        {
          "rotulo": "2.3",
          "tipo": "lacunas",
          "enunciado": "They spoke with the foreigners ____________________________ morning.",
          "pontos": 2.9
        },
        {
          "rotulo": "2.4",
          "tipo": "lacunas",
          "enunciado": "The saleswoman sold ______________________________ in the evening.",
          "pontos": 2.9
        },
        {
          "rotulo": "2.5",
          "tipo": "lacunas",
          "enunciado": "The women ate __________________________________ pizza.",
          "pontos": 2.9
        },
        {
          "rotulo": "2.6",
          "tipo": "lacunas",
          "enunciado": "I took ___________________________________ salesmen to the Customer Service Department.",
          "pontos": 2.9
        }
      ]
    },
    {
      "titulo": "TASK 3: Check the correct translation to English:",
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "escolha",
          "enunciado": "O estrangeiro tomou todas as aspirinas. Agora ele está no hospital.",
          "opcoes": [
            "The foreigner took all aspirins. He is in the hospital now.",
            "The foreigner took all the aspirins. He is in the hospital now.",
            "The foreigner took all of the aspirins. He is in the hospital now."
          ],
          "pontos": 4.35
        },
        {
          "rotulo": "3.2",
          "tipo": "escolha",
          "enunciado": "Algumas daquelas pessoas ficaram no chalé.",
          "opcoes": [
            "Some of these people stayed at the cottage.",
            "Any of these people stayed at the cottage.",
            "None of these people stayed at the cottage."
          ],
          "pontos": 4.35
        },
        {
          "rotulo": "3.3",
          "tipo": "escolha",
          "enunciado": "Todos os produtos deles estão na garantia.",
          "opcoes": [
            "The whole products are under warranty.",
            "Some of their products are under warranty.",
            "All their products are under warranty"
          ],
          "pontos": 4.35
        },
        {
          "rotulo": "4",
          "tipo": "texto",
          "enunciado": "Nenhuma destas enfermeiras trabalhou no fim de semana.",
          "pontos": 4.35
        },
        {
          "rotulo": "5",
          "tipo": "texto",
          "enunciado": "A balconista vendeu cafeteiras o dia inteiro.",
          "pontos": 4.35
        },
        {
          "rotulo": "6",
          "tipo": "texto",
          "enunciado": "As máquinas de lavar não estão mais em liquidação.",
          "pontos": 4.35
        }
      ]
    },
    {
      "titulo": "QUESTION 4: Answer the following questions:",
      "instrucoes": [
        "Respostas pessoais"
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "texto",
          "enunciado": "How often do you go to the beach?",
          "pontos": 7.25
        },
        {
          "rotulo": "2",
          "tipo": "texto",
          "enunciado": "Do you know many foreigners? Where are they from?",
          "pontos": 7.25
        },
        {
          "rotulo": "3",
          "tipo": "texto",
          "enunciado": "What do you do when one of your appliances is defective?",
          "pontos": 7.25
        },
        {
          "rotulo": "4",
          "tipo": "texto",
          "enunciado": "Is it important to speak Spanish?",
          "pontos": 7.25
        },
        {
          "rotulo": "5",
          "tipo": "texto",
          "enunciado": "Write something about your profession - what do you do, and if you like it.",
          "pontos": 10.1,
          "linhas": 4
        }
      ]
    }
  ]
};

export default prova;
