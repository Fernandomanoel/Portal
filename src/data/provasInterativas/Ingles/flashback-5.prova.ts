import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 5 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 5 - WRITTEN TEST",
  "tema": {
    "de": "#d0edfb",
    "para": "#a4c1f4",
    "destaque": "#276e91",
    "forma": "riscos",
    "angulo": 175
  },
  "tarefas": [
    {
      "titulo": "TASK 1: Translate:",
      "instrucoes": [
        "Preste atenção se o verbo principal é “ser/estar” (to be) ou outro verbo de ação.",
        "Fique atento às perguntas e negações: elas exigem estrutura específica (auxiliares como do/does).",
        "Alguns verbos importantes:"
      ],
      "banco": [
        "to leave (partir, deixar)",
        "to arrive (chegar)",
        "to finish (terminar)",
        "to lock (trancar)"
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "texto",
          "enunciado": "O garçom é loiro e alto.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.2",
          "tipo": "texto",
          "enunciado": "A comida está pronta?",
          "pontos": 7.14
        },
        {
          "rotulo": "1.3",
          "tipo": "texto",
          "enunciado": "Nós somos os novos cozinheiros.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.4",
          "tipo": "texto",
          "enunciado": "Não é no dia primeiro.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.5",
          "tipo": "texto",
          "enunciado": "Vocês estão no mesmo quarto?",
          "pontos": 7.14
        },
        {
          "rotulo": "1.6",
          "tipo": "texto",
          "enunciado": "Ela parte do Canadá em outubro.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.7",
          "tipo": "texto",
          "enunciado": "Você tranca a casa depois das nove horas?",
          "pontos": 7.14
        },
        {
          "rotulo": "1.8",
          "tipo": "texto",
          "enunciado": "Ela não quer ficar no quarto conosco.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.9",
          "tipo": "texto",
          "enunciado": "O cozinheiro sempre chega a tempo.",
          "pontos": 7.14
        },
        {
          "rotulo": "1.10",
          "tipo": "texto",
          "enunciado": "Você termina os exercícios de inglês em casa?",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "TASK 2: Answer the questions:",
      "instrucoes": [
        "Quando a pergunta começa com \"Why\", a resposta precisa explicar o motivo.",
        "Use “Because” para dar uma razão clara.",
        "Ex: Because I’m tired.",
        "Use “I don’t know why…” para mostrar que você não sabe o motivo.",
        "Ex: Why does he want to go?",
        "I don’t know why he wants to go."
      ],
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "texto",
          "enunciado": "Why do you stay home on the weekends",
          "complemento": "Because...",
          "pontos": 1.43
        },
        {
          "rotulo": "2.2",
          "tipo": "texto",
          "enunciado": "Why does Phillip want to leave?",
          "complemento": "I don’t know why...",
          "pontos": 1.43
        },
        {
          "rotulo": "2.3",
          "tipo": "texto",
          "enunciado": "Why do you lock your house?",
          "complemento": "Because...",
          "pontos": 1.43
        },
        {
          "rotulo": "2.4",
          "tipo": "texto",
          "enunciado": "Why do Bob and Norma want to wash the car?",
          "complemento": "I don’t know why...",
          "pontos": 1.43
        },
        {
          "rotulo": "2.5",
          "tipo": "texto",
          "enunciado": "Why do you eat out on Saturdays?",
          "complemento": "Because...",
          "pontos": 1.43
        }
      ]
    },
    {
      "titulo": "TASK 3: Follow the example:",
      "instrucoes": [
        "Norma wants to leave with Janice.",
        "She wants to leave with her.",
        "Substitua os nomes por pronomes pessoais (I, you, he, she, it, we, you, they - no início das frases) e objetos (me, you, him, her, it, us, them - no final das frases)"
      ],
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "escolha",
          "enunciado": "Phillip wants to stay here with Bob and Norma.",
          "opcoes": [
            "He wants to stay here with him",
            "He wants to stay here with them",
            "He wants to stay here with her"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3.2",
          "tipo": "escolha",
          "enunciado": "Norma and Janice don’t need to talk to Bob.",
          "opcoes": [
            "She's don't need to talk to him",
            "They don't need to talk to him",
            "She don't need to talk to he"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3.3",
          "tipo": "escolha",
          "enunciado": "The cook arrives with Paul and me in the morning.",
          "opcoes": [
            "It arrives with us in the morning",
            "He arrives with us in the morning",
            "She arrives with him in the morning"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3.4",
          "tipo": "escolha",
          "enunciado": "Finish the exercise before five o’clock.",
          "opcoes": [
            "Finish it before five o'clock",
            "Finish them before five o'clock",
            "Finish me before five o'clock"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3.5",
          "tipo": "escolha",
          "enunciado": "Does Norma want to take Janice to the restaurant?",
          "opcoes": [
            "Does she want to take her to the restaurant?",
            "Does he want to take him to the restaurant?",
            "Does you want to take me to the restaurant?"
          ],
          "pontos": 2.86
        }
      ]
    },
    {
      "titulo": "QUESTION 4: Fill in the blanks with SOME, ANY or NO:",
      "instrucoes": [
        "Use some:",
        "Em frases afirmativas.",
        "Quando se oferece ou pede algo de maneira educada.",
        "Use any:",
        "Em frases negativas e interrogativas.",
        "Use no:",
        "Para dar ideia de \"nenhum\" em frases afirmativas (sem not).",
        "Ex: She has no money. (Ela não tem dinheiro = frase afirmativa com sentido negativo)."
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "escolha",
          "enunciado": "I want ________ lemon pie for dessert.",
          "opcoes": [
            "some",
            "any",
            "no"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "2",
          "tipo": "escolha",
          "enunciado": "Does he like ________ special topping?",
          "opcoes": [
            "some",
            "any",
            "no"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "3",
          "tipo": "escolha",
          "enunciado": "She has ________ apartments on this floor.",
          "opcoes": [
            "some",
            "any",
            "no"
          ],
          "complemento": "She has apartments on the second floor.",
          "pontos": 1.43
        },
        {
          "rotulo": "4",
          "tipo": "escolha",
          "enunciado": "I don’t like to eat ________ fruit in the afternoon.",
          "opcoes": [
            "some",
            "any",
            "no"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "5",
          "tipo": "escolha",
          "enunciado": "We want ________ knives and forks.",
          "opcoes": [
            "some",
            "any",
            "no"
          ],
          "pontos": 1.43
        }
      ]
    }
  ]
};

export default prova;
