import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 28: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 28",
  "tema": {
    "de": "#e0d0fb",
    "para": "#d9a4f4",
    "destaque": "#4e2791",
    "forma": "bolhas",
    "angulo": 115
  },
  "tarefas": [
    {
      "titulo": "TASK 1:",
      "instrucoes": [
        "Use the adverb of frequency that best fills in the gaps in the following sentences:",
        "Remember:",
        "[Source: Teachers Online UK]"
      ],
      "imagem": {
        "url": "/provas/ingles/flashback-28-adverbios.jpg",
        "alt": "Quadro de advérbios de frequência: never 0%, rarely 5%, seldom 15%, occasionally 30%, sometimes 50%, often 70%, generally 80%, usually 90%, always 100%"
      },
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "Carolyn is not a very fun person. She is ________ in a good mood.",
          "opcoes": [
            "always",
            "never",
            "seldom",
            "rarely"
          ],
          "pontos": 5.43
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "Robert ________ goes to the gym on weekends but he ________ works out during the week. He never misses a weekday!",
          "opcoes": [
            "never / always",
            "forever / never",
            "never / never",
            "always / always"
          ],
          "pontos": 5.43
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "Jane doesn’t like cooking very much and ________ has her meals at restaurants. She only cooks in emergencies!",
          "opcoes": [
            "she usually",
            "she never",
            "she rarely",
            "she always"
          ],
          "pontos": 5.43
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "My father ________ drives to work but this week he has decided to use the subway.",
          "opcoes": [
            "normally",
            "usually",
            "never",
            "sometimes"
          ],
          "pontos": 5.43
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "Tom is not keen on shopping malls. He ________ goes to one when he needs clothes.",
          "opcoes": [
            "usually",
            "sometimes",
            "never",
            "often"
          ],
          "pontos": 5.43
        },
        {
          "rotulo": "1.6",
          "tipo": "escolha",
          "enunciado": "We ________ watch football matches at stadiums. We prefer to see them on a 60-inch TV.",
          "opcoes": [
            "rarely",
            "seldom",
            "always",
            "frequently"
          ],
          "pontos": 5.43
        },
        {
          "rotulo": "1.7",
          "tipo": "escolha",
          "enunciado": "Henry ________ has a piece of cake at school on Fridays. The students are allowed to bring sweets on Fridays.",
          "opcoes": [
            "seldom",
            "often",
            "always",
            "generally"
          ],
          "pontos": 5.43
        },
        {
          "rotulo": "1.8",
          "tipo": "escolha",
          "enunciado": "Mildred is an outstanding student: she studies hard all the time and ________ goes to classes.",
          "opcoes": [
            "never",
            "always",
            "rarely",
            "sometimes"
          ],
          "pontos": 4.86
        }
      ]
    },
    {
      "titulo": "TASK 2:",
      "instrucoes": [
        "Complete the wish sentences below conjugating the verbs in parenthesis."
      ],
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "escolha",
          "enunciado": "Mary wishes she (to have) more time to work out, but she doesn’t and is putting on weight.",
          "opcoes": [
            "to have",
            "had",
            "has",
            "is having"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "2.2",
          "tipo": "escolha",
          "enunciado": "Bob crashed his father’s car and wishes he (to drink) so much at the party last Saturday.",
          "opcoes": [
            "didn't drink",
            "hadn't drunk",
            "hasn't drunk",
            "haven't drunk"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "2.3",
          "tipo": "escolha",
          "enunciado": "I wish Dean (to stop; to smoke) in our bedroom, but I don’t think he will.",
          "opcoes": [
            "would stop to smoke",
            "would stop smoking",
            "could stop smoke",
            "stop would smoke"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "2.4",
          "tipo": "escolha",
          "enunciado": "Because of the bad grade in Physics, Carol now wishes she (to study) more.",
          "opcoes": [
            "had studies",
            "had studied",
            "has studied",
            "have studied"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "2.5",
          "tipo": "escolha",
          "enunciado": "Mom wishes dad (to notice) her more, but he is very absentminded.",
          "opcoes": [
            "notices",
            "would notice",
            "will notice",
            "did notice"
          ],
          "pontos": 4.29
        }
      ]
    },
    {
      "titulo": "TASK 3:",
      "instrucoes": [
        "Use the cues below to form complete sentences. You will need to provide what is missing, and conjugate verbs, if necessary. You cannot change the order of words.",
        "Example:",
        "Q: Paula / can / not / stand / play / piano / but / like / sing",
        "A: Paula can't stand playing piano, but she likes to sing."
      ],
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "texto",
          "enunciado": "Paula / can / not / stand / play / piano / but / like / sing",
          "pontos": 4.29
        },
        {
          "rotulo": "3.2",
          "tipo": "texto",
          "enunciado": "My / mother / enjoy / go / out / lunch",
          "pontos": 4.29
        },
        {
          "rotulo": "3.3",
          "tipo": "texto",
          "enunciado": "Irma / does / not / mind / walk / school",
          "pontos": 4.29
        },
        {
          "rotulo": "3.4",
          "tipo": "texto",
          "enunciado": "Laurie / simply / can / not / live / without / cook / healthy / food",
          "pontos": 4.29
        },
        {
          "rotulo": "3.5",
          "tipo": "texto",
          "enunciado": "I / talk / Martha / but / she / deny / take / money",
          "pontos": 4.29
        }
      ]
    },
    {
      "titulo": "TASK 4: Composition:",
      "instrucoes": [
        "You are writing an article for an international student magazine titled: \"Beyond Words: Understanding Body Language in My Country.\"",
        "Choose two or three common gestures/physical messages used in your country and write your article covering the following points:",
        "1. What they mean: What emotion, attitude, or message do they convey?",
        "2. When and how to use them: Who uses them, and in what social settings are they appropriate?",
        "3. Cultural etiquette: Is there any gesture that foreigners should avoid or use with caution?",
        "Write a well-structured text with a title and clear paragraphs (approx. 200 words)."
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Essay:",
          "pontos": 14.23,
          "linhas": 12,
          "placeholder": "Write your essay here…"
        }
      ]
    }
  ]
};

export default prova;
