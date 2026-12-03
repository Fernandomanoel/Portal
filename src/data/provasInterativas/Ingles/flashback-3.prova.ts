import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 3 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 3 - WRITTEN TEST",
  "tema": {
    "de": "#ddd0fb",
    "para": "#d4a4f4",
    "destaque": "#472791",
    "forma": "ondas",
    "angulo": 200
  },
  "tarefas": [
    {
      "titulo": "QUESTION 1. Translate to English:",
      "instrucoes": [
        "Identifique os verbos principais (ações) e pense como se diz isso em inglês.",
        "Lembre-se que:",
        "He / She / It → o verbo leva s no presente.",
        "Ex: She plays, He understands.",
        "Expressões comuns:",
        "Que tal...? = How about...?",
        "Graças a Deus = Thank God",
        "Talvez = Maybe"
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "texto",
          "enunciado": "Elas já têm um encontro hoje.",
          "pontos": 7.14
        },
        {
          "rotulo": "2",
          "tipo": "texto",
          "enunciado": "Você sempre abre esta porta à noite?",
          "pontos": 7.14
        },
        {
          "rotulo": "3",
          "tipo": "texto",
          "enunciado": "Que tal um pouco de café?",
          "pontos": 7.14
        },
        {
          "rotulo": "4",
          "tipo": "texto",
          "enunciado": "Meu colega de trabalho entende nosso chefe.",
          "pontos": 7.14
        },
        {
          "rotulo": "5",
          "tipo": "texto",
          "enunciado": "Graças a Deus que eu falo inglês.",
          "pontos": 7.14
        },
        {
          "rotulo": "6",
          "tipo": "texto",
          "enunciado": "O que você sabe jogar?",
          "pontos": 7.14
        },
        {
          "rotulo": "7",
          "tipo": "texto",
          "enunciado": "Ela levanta cedo às sextas-feiras.",
          "pontos": 7.14
        },
        {
          "rotulo": "8",
          "tipo": "texto",
          "enunciado": "Ele toca flauta para a mãe dele.",
          "pontos": 7.14
        },
        {
          "rotulo": "9",
          "tipo": "texto",
          "enunciado": "Estou insatisfeito com meu salário.",
          "pontos": 7.14
        },
        {
          "rotulo": "10",
          "tipo": "texto",
          "enunciado": "Talvez elas aprendam a jogar cartas.",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "QUESTION 2: Fill in the blanks with IT’S, AT, UNTIL or FROM:",
      "instrucoes": [
        "IT’S = (para falar as horas no momento).",
        "Ex: It’s 3:20 now.",
        "AT = usado para marcar horários exatos .",
        "Ex: I wake up at 6 o’clock.",
        "FROM... TO... = (horário de início e fim de uma ação).",
        "Ex: I study English from 1 to 2.",
        "UNTIL = “até” (horário do fim de uma ação).",
        "Ex: I work until 5 p.m."
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "escolha",
          "enunciado": "________ three twenty now! I have to go to work!",
          "opcoes": [
            "It's",
            "at",
            "until",
            "from"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "2",
          "tipo": "escolha",
          "enunciado": "Do they close their company ________ two twenty-five?",
          "opcoes": [
            "it's",
            "at",
            "until",
            "from"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "3",
          "tipo": "escolha",
          "enunciado": "They have lunch ________ one to one thirty.",
          "opcoes": [
            "it's",
            "at",
            "until",
            "from"
          ],
          "pontos": 2.86
        },
        {
          "rotulo": "4",
          "tipo": "escolha",
          "enunciado": "I usually go to the club ________ one o’clock.",
          "opcoes": [
            "at",
            "until",
            "from",
            "it's"
          ],
          "pontos": 2.86
        }
      ]
    },
    {
      "titulo": "QUESTION 3: Fill in the blanks with the correct form of KNOW or KNOW HOW:",
      "instrucoes": [
        "Use know quando se refere a saber informações ou conhecer pessoas.",
        "Ex: I know your name. / We know his aunt.",
        "Use know how quando for saber fazer algo, uma habilidade.",
        "Ex: They know how to dance. / Do you know how to swim?"
      ],
      "questoes": [
        {
          "rotulo": "1",
          "tipo": "escolha",
          "enunciado": "I ________ to play the drums.",
          "opcoes": [
            "know",
            "know how"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "2",
          "tipo": "escolha",
          "enunciado": "She ________ you are the boss.",
          "opcoes": [
            "knows",
            "knows how"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "3",
          "tipo": "escolha",
          "enunciado": "Does he ________ you work here?",
          "opcoes": [
            "know",
            "know how"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "4",
          "tipo": "escolha",
          "enunciado": "We ________ his aunt.",
          "opcoes": [
            "know",
            "know how"
          ],
          "pontos": 1.43
        },
        {
          "rotulo": "5",
          "tipo": "escolha",
          "enunciado": "They ________ to go to the airport.",
          "opcoes": [
            "know",
            "know how"
          ],
          "pontos": 1.43
        }
      ]
    },
    {
      "titulo": "QUESTION 4: Describe a typical day in your life.",
      "instrucoes": [
        "Write about your routine. What do you do, what time, what days of the week, etc."
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Organize por partes do dia:",
          "pontos": 10.01,
          "linhas": 9,
          "placeholder": "Write your routine here…",
          "complemento": "In the morning: I wake up, I brush my teeth, I have breakfast...\nIn the afternoon: I have lunch, I study, I go out...\nAt night: I have dinner, I watch TV, I sleep...\nUse conectores simples como then, after that, usually, every day."
        }
      ]
    }
  ]
};

export default prova;
