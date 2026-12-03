import type { ProvaInterativa } from "@/types/quiz";

/**
 * FLASHBACK 13 - WRITTEN TEST: transcrita do formulário do Google Forms enviado pelo professor, sem e-mail, idade ou unidade
 * (o aluno só digita o nome). Correção manual: o professor lança a nota e as observações na área do professor.
 */
const prova: ProvaInterativa = {
  "tipo": "escrita",
  "titulo": "FLASHBACK 13 - WRITTEN TEST",
  "tema": {
    "de": "#ddd0fb",
    "para": "#d4a4f4",
    "destaque": "#472791",
    "forma": "bolhas",
    "angulo": 135
  },
  "tarefas": [
    {
      "titulo": "1. Complete the dialogue. Add question tags to the sentences you write:",
      "questoes": [
        {
          "rotulo": "a)",
          "tipo": "lacunas",
          "enunciado": "Jim: ________________________\nLucy: No, I went to Las Vegas.",
          "pontos": 7.14
        },
        {
          "rotulo": "b)",
          "tipo": "lacunas",
          "enunciado": "Jim: ________________________\nLucy: No, my brother lives in Los Angeles. It's my cousin Sarah who lives in Las Vegas.",
          "pontos": 7.14
        },
        {
          "rotulo": "c)",
          "tipo": "lacunas",
          "enunciado": "Jim: So you played cards the whole weekend...\nLucy: Yeah, and I won a lot of money! ________________________\nJim: Yeah, but not very well. I learned to play cards a long time ago...",
          "pontos": 7.14
        },
        {
          "rotulo": "d)",
          "tipo": "lacunas",
          "enunciado": "Lucy: We need to go to Las Vegas together some day. And you, Jim? What did you do last weekend?\nJim: Oh, nothing much. I stayed home most of the time.\nLucy: ________________________\nJim: Oh no. I don't like TV that much. Donald and I went to the movies and I studied a bit too.",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "2. Answer the following statements. Use Let's in your responses:",
      "questoes": [
        {
          "rotulo": "2.1",
          "tipo": "texto",
          "enunciado": "Do you really want to buy that station wagon? It's too expensive.",
          "pontos": 7.14
        },
        {
          "rotulo": "2.2",
          "tipo": "texto",
          "enunciado": "How can we get more towels?",
          "pontos": 7.14
        },
        {
          "rotulo": "2.3",
          "tipo": "texto",
          "enunciado": "We need to go to the twentieth floor.",
          "pontos": 7.14
        },
        {
          "rotulo": "2.4",
          "tipo": "texto",
          "enunciado": "I don't want to rent a car, I want to take a bus.",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "3. Answer the following questions using SOMEWHERE, ANYWHERE, NOWHERE or EVERYWHERE:",
      "questoes": [
        {
          "rotulo": "3.1",
          "tipo": "texto",
          "enunciado": "Where did you take the tourists? (everywhere)",
          "pontos": 7.14
        },
        {
          "rotulo": "3.2",
          "tipo": "texto",
          "enunciado": "Did you see my bags? (somewhere)",
          "pontos": 7.14
        },
        {
          "rotulo": "3.3",
          "tipo": "texto",
          "enunciado": "Where are you going? (nowhere)",
          "pontos": 7.14
        },
        {
          "rotulo": "3.4",
          "tipo": "texto",
          "enunciado": "Did you send the towels to the hotel? (anywhere)",
          "pontos": 7.14
        }
      ]
    },
    {
      "titulo": "4. Composition:",
      "instrucoes": [],
      "questoes": [
        {
          "tipo": "texto",
          "enunciado": "Suppose you are a rental agent. A man wants to rent a van but you only have compacts available. Write the dialogue between you and the man. Try to persuade him to rent a compact.",
          "pontos": 14.32,
          "linhas": 10,
          "placeholder": "Write your text here…"
        }
      ]
    }
  ]
};

export default prova;
