import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 19 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 19 - WRITTEN TEST",
  "tema": {
    "de": "#d0f4fb",
    "para": "#a4cff4",
    "destaque": "#277f91",
    "forma": "malha",
    "angulo": 135
  },
  "tarefas": [
    {
      "titulo": "1. Choose the appropriate verb tense to complete the sentences.",
      "instrucoes": [
        "Leia a frase com atenção, prestando atenção às palavras que indicam o tempo (como since, yesterday, ago, now, last week).",
        "Observe se a ação está conectada ao presente:",
        "Se ainda tem efeito no presente, use Present Perfect (have seen, has eaten, have had).",
        "Se terminou no passado com tempo definido, use Past Simple (saw, ate, had).",
        "Se fala de algo que começou e ainda está acontecendo, use Present Perfect Continuous (have been studying).",
        "Se fala de algo que já tinha acontecido antes de outra ação no passado, use Past Perfect (had lived).",
        "Exemplos simples:",
        "“since 2020” → ação ainda não terminou → Present Perfect",
        "“yesterday” / “last week” / “a couple of hours ago” → tempo passado definido → Past Simple",
        "“How long…?” → quer saber a duração até agora → Present Perfect ou Present Perfect Continuous"
      ],
      "questoes": [
        {
          "rotulo": "1.1",
          "tipo": "escolha",
          "enunciado": "I ________ in this house since my parents passed away.",
          "opcoes": [
            "have been living",
            "had lived"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.2",
          "tipo": "escolha",
          "enunciado": "________ you cancelled the meeting with the Japanese suppliers?",
          "opcoes": [
            "Having",
            "Have"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.3",
          "tipo": "escolha",
          "enunciado": "________ a chance to check your e-mails yesterday?",
          "opcoes": [
            "Have you had",
            "Did you have"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.4",
          "tipo": "escolha",
          "enunciado": "I ________ Albert since he left the company.",
          "opcoes": [
            "haven’t seen",
            "didn’t see"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.5",
          "tipo": "escolha",
          "enunciado": "I ________ Mandy hanging around last week.",
          "opcoes": [
            "haven’t seen",
            "didn’t see"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.6",
          "tipo": "escolha",
          "enunciado": "She ________ dairy products ever since she found out about her lactose intolerance.",
          "opcoes": [
            "hasn’t eaten",
            "didn’t eat"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.7",
          "tipo": "escolha",
          "enunciado": "I ________ now. Would you mind calling me back later?",
          "opcoes": [
            "am studying",
            "have been studying"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.8",
          "tipo": "escolha",
          "enunciado": "No, she’s not home now. She ________ a couple of hours ago.",
          "opcoes": [
            "has left",
            "left"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.9",
          "tipo": "escolha",
          "enunciado": "Peter left the country three months ago. We ________ since.",
          "opcoes": [
            "haven’t spoken",
            "didn’t speak"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "1.10",
          "tipo": "escolha",
          "enunciado": "How long ________ for the union?",
          "opcoes": [
            "have you been working",
            "do you work"
          ],
          "pontos": 4.76
        }
      ]
    },
    {
      "titulo": "2. Complete the sentences with should, could, shouldn’t or couldn’t.",
      "instrucoes": [
        "Lembre-se do significado de cada modal:",
        "Should: dever, conselho (ex: You should study more.)",
        "Shouldn’t: não dever (conselho negativo)",
        "Could: poderia (habilidade ou possibilidade no passado ou educação)",
        "Couldn’t: não podia/não conseguia",
        "Para pedidos educados, usamos Could you...",
        "Se a frase for um conselho, normalmente será should ou shouldn’t.",
        "Se for algo que era possível ou impossível no passado, use could ou couldn’t."
      ],
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "escolha",
          "enunciado": "________ you please call Dr. Jenkins and tell him I’m feeling better?",
          "opcoes": [
            "should",
            "could",
            "shouldn't",
            "couldn't"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.2",
          "tipo": "escolha",
          "enunciado": "________ you be a dear and help me with my homework?",
          "opcoes": [
            "should",
            "could",
            "shouldn't",
            "couldn't"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.3",
          "tipo": "escolha",
          "enunciado": "If you want to lose weight, you ________ try some homemade food instead of fast food.",
          "opcoes": [
            "should",
            "could",
            "shouldn't",
            "couldn't"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.4",
          "tipo": "escolha",
          "enunciado": "I ________ be happier with the results you’ve shown me! Congratulations!",
          "opcoes": [
            "should",
            "could",
            "shouldn't",
            "couldn't"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.5",
          "tipo": "escolha",
          "enunciado": "You ________ be talking to your ex if you have no plans of reuniting.",
          "opcoes": [
            "should",
            "could",
            "shouldn't",
            "couldn't"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.6",
          "tipo": "escolha",
          "enunciado": "You ________ win the lottery.",
          "opcoes": [
            "should",
            "could",
            "shouldn't",
            "couldn't"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.7",
          "tipo": "escolha",
          "enunciado": "I ________ be working out right now if I want to fit in that dress.",
          "opcoes": [
            "should",
            "could",
            "shouldn't",
            "couldn't"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.8",
          "tipo": "escolha",
          "enunciado": "You ________ be so sure about it. You know how weather forecasts are...",
          "opcoes": [
            "should",
            "could",
            "shouldn't",
            "couldn't"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.9",
          "tipo": "escolha",
          "enunciado": "________ you please pick me up at 7pm?",
          "opcoes": [
            "should",
            "could",
            "shouldn't",
            "couldn't"
          ],
          "pontos": 4.76
        },
        {
          "rotulo": "2.10",
          "tipo": "escolha",
          "enunciado": "I ________ ride my bike like a pro when I was younger. I was really good at it.",
          "opcoes": [
            "should",
            "could",
            "shouldn't",
            "couldn't"
          ],
          "pontos": 4.76
        }
      ]
    },
    {
      "titulo": "COMPOSITION:",
      "instrucoes": [
        "You have just graduated from college. Now, you must find a job that best fits your expectations as a professional. The CEO of an international company has a position for your dream job. Write him a letter explaining why he should consider you for the job.",
        "Siga a estrutura de uma carta formal:",
        "Comece com uma saudação formal: Dear Sir or Madam, ou Dear CEO,",
        "Introduza quem você é: I have recently graduated in...",
        "Explique por que está escrevendo: I am writing to apply for the position of...",
        "Fale sobre suas qualidades: mencione habilidades, experiências e objetivos profissionais.",
        "Diga por que a empresa te interessa e como você pode contribuir.",
        "Finalize de forma educada: Thank you for your time and consideration.",
        "Assine: Sincerely, + seu nome."
      ],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Write the letter:",
          "pontos": 4.8,
          "linhas": 10,
          "placeholder": "Write your text here…"
        }
      ]
    }
  ]
};

export default prova;
