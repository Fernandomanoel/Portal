import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 32: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 32",
  "tema": {
    "de": "#d0d3fb",
    "para": "#b7a4f4",
    "destaque": "#272e91",
    "forma": "ondas",
    "angulo": 160
  },
  "tarefas": [
    {
      "titulo": "TASK 1:",
      "instrucoes": [
        "Complete the sentences with the appropriate modal verb.",
        "REMEMBER:",
        "MUST = Strong obligation or high certainty",
        "SHOULD = Recommendation or advice",
        "COULD = Possibility or polite request",
        "MIGHT = Low possibility or uncertainty",
        "CAN’T = Impossibility or prohibition"
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "The brothers have guilty faces. They ________ something wrong.",
          "opcoes": [
            "should have done",
            "must have done",
            "could have do"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "I’m not sure why Kim got bad grades this term. She ________ lazy when studying.",
          "opcoes": [
            "should have been",
            "can't have been",
            "must have been"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "I didn’t know you needed any help. You ________ me.",
          "opcoes": [
            "didn't tell",
            "shouldn't tell",
            "couldn't tell"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "Brian ________ on business. I have just seen him across the street.",
          "opcoes": [
            "didn't travel",
            "couldn't have travelled",
            "might have travelled"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "Nobody is answering the phone at the lab. They ________ it early.",
          "opcoes": [
            "must have closed",
            "could've closed",
            "can't close"
          ],
          "pontos": 4.29
        },
        {
          "rotulo": "1.6",
          "tipo": "escolha",
          "enunciado": "Sarah looks really happy today. She ________ the promotion.",
          "opcoes": [
            "might've gotten",
            "must've gotten",
            "should've gotten"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "1.7",
          "tipo": "escolha",
          "enunciado": "Tom should be here by now. He ________ in traffic.",
          "opcoes": [
            "might be stuck",
            "can't be stuck",
            "could've been stuck"
          ],
          "pontos": 7.14
        },
        {
          "rotulo": "1.8",
          "tipo": "escolha",
          "enunciado": "You ________ sick this week, Pamela. You have been seen in the shopping twice.",
          "opcoes": [
            "couldn't have been",
            "shouldn't have been",
            "can't be"
          ],
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "TASK 2:",
      "instrucoes": [
        "Reorder or complete the prompts below to form correct offers or requests.",
        "Do not change the order of the provided words.",
        "Add any missing words (such as articles, prepositions, or auxiliary words) needed to make each sentence complete and natural.",
        "Conjugate the verbs appropriately.",
        "FOR EXAMPLE:",
        "Would / you / mind / if / I / call / manager / now",
        "Would you mind if I called the manager now?"
      ],
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "texto",
          "enunciado": "Would / you / mind / if / I / talk / John / now",
          "pontos": 5.71
        },
        {
          "rotulo": "2.2",
          "tipo": "texto",
          "enunciado": "Could / you / stop / talk / in / corridor / please",
          "pontos": 5.71
        },
        {
          "rotulo": "2.3",
          "tipo": "texto",
          "enunciado": "Would / you / be / kind / to / open / back / windows",
          "pontos": 5.71
        },
        {
          "rotulo": "2.4",
          "tipo": "texto",
          "enunciado": "Would / you / mind / cook / something / for / us",
          "pontos": 5.71
        }
      ]
    },
    {
      "titulo": "TASK 3:",
      "instrucoes": [
        "Formulate complete and grammatically correct sentences using all the provided words for each item.",
        "Do not omit any of the words listed. You may add extra words (such as articles, prepositions, or auxiliary verbs) to make the sentence natural and correct. Change the verbs into the specified tense.",
        "EXAMPLE:",
        "I / not see / Lisa / this week [Present Perfect]",
        "I have not seen Lisa this week."
      ],
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "texto",
          "enunciado": "I /not talk / Lisa / yesterday [Simple Past]",
          "pontos": 4.29
        },
        {
          "rotulo": "3.2",
          "tipo": "texto",
          "enunciado": "They / be / married / 1980 [Present Perfect]",
          "pontos": 5.71
        },
        {
          "rotulo": "3.3",
          "tipo": "texto",
          "enunciado": "I / get / my dog / two years [Simple Past]",
          "pontos": 4.29
        },
        {
          "rotulo": "3.4",
          "tipo": "texto",
          "enunciado": "it / rain / all day [Present Perfect]",
          "pontos": 5.71
        }
      ]
    },
    {
      "titulo": "TASK 4: Composition:",
      "instrucoes": [
        "Imagine you are writing a post for a school blog titled: \"Simple Daily Steps to Stay Safe Online.\"",
        "Write your article helping fellow students avoid common internet traps. Address the following points:",
        "The Problem: Briefly describe a common cybersecurity risk in daily life (e.g., using public Wi-Fi, sharing too much on social media, receiving scam messages on WhatsApp);",
        "Daily Actions: Detail two simple actions you personally take (or recommend) to avoid this problem;",
        "Why it Matters: Explain how these small routine changes help protect your privacy and personal accounts.",
        "Write approximately 150–180 words with a title and structured paragraphs."
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Essay:",
          "pontos": 14.29,
          "linhas": 12,
          "placeholder": "Write your essay here…"
        }
      ]
    }
  ]
};

export default prova;
