import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 1 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 1 - WRITTEN TEST",
  "tema": {
    "de": "#d0e3fb",
    "para": "#a4aff4",
    "destaque": "#275591",
    "forma": "riscos",
    "angulo": 135
  },
  "tarefas": [
    {
      "titulo": "TASK 1: Fill in the blanks with the correct form of the verbs.",
      "banco": [
        "to want",
        "to have",
        "to be (2x)",
        "to speak",
        "to eat",
        "to need",
        "to study",
        "to like",
        "to drink"
      ],
      "instrucoes": [
        "Ao conjugar um verbo removemos a partícula \"to\"."
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "lacunas",
          "enunciado": "I _________________ English at school.",
          "pontos": 4.17
        },
        {
          "rotulo": "2",
          "tipo": "lacunas",
          "enunciado": "I want to _________________ toast and honey for breakfast.",
          "pontos": 4.17
        },
        {
          "rotulo": "3",
          "tipo": "lacunas",
          "enunciado": "I _________________ _________________ (negative) breakfast with my parents.",
          "pontos": 4.17
        },
        {
          "rotulo": "4",
          "tipo": "lacunas",
          "enunciado": "I _________________ an Arabic teacher.",
          "pontos": 4.17
        },
        {
          "rotulo": "5",
          "tipo": "lacunas",
          "enunciado": "I _________________ _________________ (negative) to study biology.",
          "pontos": 4.17
        },
        {
          "rotulo": "6",
          "tipo": "lacunas",
          "enunciado": "I _________________ with my friends on weekends.",
          "pontos": 4.17
        },
        {
          "rotulo": "7",
          "tipo": "lacunas",
          "enunciado": "I _________________ my family very much.",
          "pontos": 4.17
        },
        {
          "rotulo": "8",
          "tipo": "lacunas",
          "enunciado": "I _________________ to eat eggs for breakfast.",
          "pontos": 4.17
        },
        {
          "rotulo": "9",
          "tipo": "lacunas",
          "enunciado": "You _________________ my student at school.",
          "pontos": 4.17
        },
        {
          "rotulo": "10",
          "tipo": "lacunas",
          "enunciado": "I want to _________________ a cup of coffee.",
          "pontos": 4.17
        }
      ]
    },
    {
      "titulo": "TASK 2: Answer about yourself.",
      "instrucoes": [
        "Respostas pessoais.",
        "Escreva frases completas!"
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "texto",
          "enunciado": "What’s your name?",
          "pontos": 4.17
        },
        {
          "rotulo": "2",
          "tipo": "texto",
          "enunciado": "How are you today?",
          "pontos": 4.17
        },
        {
          "rotulo": "3",
          "tipo": "texto",
          "enunciado": "What's your favorite school subject?",
          "pontos": 4.17
        },
        {
          "rotulo": "4",
          "tipo": "texto",
          "enunciado": "How many brothers and sisters do you have?",
          "pontos": 4.17
        },
        {
          "rotulo": "5",
          "tipo": "texto",
          "enunciado": "What do you like to have for breakfast?",
          "pontos": 4.17
        }
      ]
    },
    {
      "titulo": "TASK 3: Complete the questions using how much, how many, what, when or where.",
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "lacunas",
          "enunciado": "______________ toast do you want?",
          "complemento": "I don’t want toast, thanks.",
          "pontos": 4.17
        },
        {
          "rotulo": "2",
          "tipo": "lacunas",
          "enunciado": "______________ do you want for breakfast today?",
          "complemento": "I want to eat bacon and eggs.",
          "pontos": 4.17
        },
        {
          "rotulo": "3",
          "tipo": "lacunas",
          "enunciado": "______________ do you study English?",
          "complemento": "On Saturdays.",
          "pontos": 4.17
        },
        {
          "rotulo": "4",
          "tipo": "lacunas",
          "enunciado": "______________ cookies do you want?",
          "complemento": "Five cookies, please.",
          "pontos": 4.17
        },
        {
          "rotulo": "5",
          "tipo": "lacunas",
          "enunciado": "______________ do you study English?",
          "complemento": "I study English at school.",
          "pontos": 4.17
        }
      ]
    },
    {
      "titulo": "TASK 4: Write sentences using A or AN.",
      "instrucoes": [
        "I'm a / an __________ teacher.",
        "Lembre-se que os nomes de disciplinas começam com letra maiúscula:",
        "English, Art, Chemistry, American History"
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "lacunas",
          "enunciado": "I teach English.\nI’m ____ teacher",
          "imagem": {
            "url": "/provas/ingles/flashback-1-bandeiras.jpg",
            "alt": "Bandeiras do Canadá e dos Estados Unidos"
          },
          "pontos": 4.17
        },
        {
          "rotulo": "2",
          "tipo": "lacunas",
          "enunciado": "I teach Art.\nI'm _____________",
          "imagem": {
            "url": "/provas/ingles/flashback-1-pintura.jpg",
            "alt": "Pincéis e uma mulher pintando um quadro"
          },
          "pontos": 4.17
        },
        {
          "rotulo": "3",
          "tipo": "lacunas",
          "enunciado": "I teach Chemistry.\nI'm ________________",
          "imagem": {
            "url": "/provas/ingles/flashback-1-quimica.jpg",
            "alt": "Mulher de máscara e óculos de proteção num laboratório de química"
          },
          "pontos": 4.17
        },
        {
          "rotulo": "4",
          "tipo": "lacunas",
          "enunciado": "I teach American History.\nI'm ______________",
          "imagem": {
            "url": "/provas/ingles/flashback-1-historia.jpg",
            "alt": "Bandeira americana antiga e a Declaração de Independência"
          },
          "pontos": 4.09
        }
      ]
    }
  ]
};

export default prova;
