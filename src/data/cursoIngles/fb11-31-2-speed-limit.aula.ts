import type { AulaIngles } from "@/types/aulaIngles";

/**
 * FB11-31-2 · Were you in a hurry? (Speed Limit – Which – Should). Reescrita, no padrão do portal, da aula interativa em
 * HTML: textos, exercícios, respostas, desenhos e regras de correção são os do original e foram lidos do próprio HTML
 * por um conversor, não digitados. O áudio e as fotos do passo 2 vêm do YouTube (BBC Learning English), da Wikimedia
 * Commons e do CSMonitor, como no original (não confirmado que continuem no ar).
 */
const aula: AulaIngles = {
  "id": "fb11-31-2-speed-limit",
  "codigo": "FB11-31-2",
  "titulo": "WERE YOU IN A HURRY? — Speed Limit / Which / Should",
  "logo": {
    "src": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjoJWDab_PQdYMNPhSpjJ89nD2Dqi2MWla12i_JpR3rbom2qZJsbRo7h9IjyM2vQVW7tuggXGqwjGWV0U02tW7RQy5bPqyFg-cHVxTYxiFMmdfd9rlyzTwmbdYM-jqlkSxc_0b6YMcJhfv6qOwB6b9fcHWwl8mRiKGbv0F6zCJQrkkxL35unMGzg4_aAIQ/s1600/image.png",
    "alt": "Institutional Logo",
    "reserva": "FB11-31-2"
  },
  "rotuloTopo": "Extra Class • FB11-31-2",
  "rotuloMenu": "Course Outline",
  "rotuloProgresso": "Lesson Progress",
  "rotulosNavegacao": {
    "anterior": "Previous",
    "proximo": "Next",
    "passo": "Step {n} of {total} · {rotulo}"
  },
  "passos": [
    {
      "id": "warm-up",
      "modulo": "Module 1: Warm Up",
      "rotulo": "1. Warm Up",
      "blocos": [
        {
          "tipo": "heroi",
          "etiqueta": "Interactive English Lesson • FB11-31-2",
          "titulo": "WERE YOU IN A HURRY?",
          "texto": "Explore global traffic challenges, compare British and American driving vocabulary, and master giving advice with should and connecting ideas with which.",
          "objetivosTitulo": "In this extra class you will learn (check off as you go!):",
          "objetivos": [
            "Traffic-related vocabulary",
            "Relative pronoun: Which",
            "Modal verb: Should",
            "Spot differences between British & American English"
          ]
        },
        {
          "tipo": "cabecalho",
          "etiqueta": "Module 1 • Conversation Starter",
          "titulo": "1. WARM UP",
          "texto": "Write your answers below"
        },
        {
          "tipo": "perguntas-livres",
          "perguntas": [
            {
              "texto": "Do you think it’s important to respect speed limits?",
              "fala": "Do you think it's important to respect speed limits?"
            },
            {
              "texto": "Do you think people have lost the ability to be patient nowadays?",
              "fala": "Do you think people have lost the ability to be patient nowadays?"
            },
            {
              "texto": "Do you consider yourself a patient person?",
              "fala": "Do you consider yourself a patient person?"
            },
            {
              "texto": "Do you know how to drive?",
              "fala": "Do you know how to drive?"
            },
            {
              "texto": "Are there traffic jams in your city?",
              "fala": "Are there traffic jams in your city?"
            }
          ],
          "rotuloOuvir": "Listen",
          "placeholder": "Type your answer in English...",
          "botao": "Register Warm-Up Answers",
          "mensagem": "Great job! Your warm-up answers are registered."
        }
      ]
    },
    {
      "id": "what-if",
      "modulo": "Module 2: Listening",
      "rotulo": "2.1. What if everyone had a car?",
      "blocos": [
        {
          "tipo": "cabecalho",
          "etiqueta": "Module 2 • Listening",
          "titulo": "2.1. What if everyone had a car?",
          "texto": "Listen to this BBC podcast featuring important vocabulary and surprising facts about global traffic. For this first listen, don't worry about every single word — just focus on getting the main ideas."
        },
        {
          "tipo": "video-youtube",
          "id": "EuhUh_ia7_w",
          "titulo": "BBC Learning English - What if everyone had a car?",
          "fonte": "Material source: BBC."
        }
      ]
    },
    {
      "id": "listen-read",
      "modulo": "Module 2: Listening",
      "rotulo": "2.2. Listen and read",
      "blocos": [
        {
          "tipo": "cabecalho",
          "etiqueta": "Module 2 • Listening & Reading",
          "titulo": "2.2. Listen and read"
        },
        {
          "tipo": "video-youtube",
          "id": "EuhUh_ia7_w",
          "titulo": "What If Everyone Had a Car? (BBC)",
          "fonte": "Material source: BBC."
        },
        {
          "tipo": "transcricao",
          "player": {
            "etiqueta": "Interactive Audio Engine",
            "titulo": "Simulated Dialogue Player (TTS)",
            "texto": "Alternates voices and pitch (1.12 vs 0.88) between Rob, Jennifer, Theo Leggett & Bjørn Lomborg.",
            "rotuloTocar": "Play Simulated Dialogue (TTS)",
            "rotuloParar": "Stop",
            "rotuloFalando": "Speaker:",
            "rotuloInicio": "Playing simulated dialogue...",
            "roteiro": [
              {
                "falante": "A",
                "rotulo": "Rob",
                "texto": "Hello, I'm Rob. I'm joined today by Jennifer."
              },
              {
                "falante": "B",
                "rotulo": "Jennifer",
                "texto": "Hi there, Rob. Thanks for joining me."
              },
              {
                "falante": "A",
                "rotulo": "Rob",
                "texto": "One of the questions the BBC is asking is: What if everyone had a car? Today we're looking at language associated with driving and traffic."
              },
              {
                "falante": "B",
                "rotulo": "Jennifer",
                "texto": "Well, living in London, I know all about traffic — especially traffic jams. That's where too many cars, lorries, and buses get stuck in long queues on the road."
              },
              {
                "falante": "A",
                "rotulo": "Rob",
                "texto": "In 2010, one of the world's longest jams occurred in Beijing, in China. Do you know how long it was? 50, 100, or 200 kilometers?"
              },
              {
                "falante": "B",
                "rotulo": "Jennifer",
                "texto": "Wow, they're all very long, but I think I will go for 50 kilometers."
              },
              {
                "falante": "A",
                "rotulo": "Rob",
                "texto": "Already there are a billion cars in the world, and by 2050 there will be four billion cars. That would cause serious gridlock. Let's hear from Theo Leggett in Mumbai."
              },
              {
                "falante": "A",
                "rotulo": "Theo Leggett",
                "texto": "This is Mumbai, the commercial capital of India. There are 1.8 million motor vehicles here: a maelstrom of cars, lorries, auto-rickshaws, and motorbikes, all crammed into roads which simply can't cope with this much traffic."
              },
              {
                "falante": "B",
                "rotulo": "Jennifer",
                "texto": "Vehicles are crammed bumper to bumper in the morning rush hour. And in London, traffic is slower now than it was 100 years ago."
              },
              {
                "falante": "A",
                "rotulo": "Bjørn Lomborg",
                "texto": "The solution is not to cut back on cars, because people want cars. The solution will have to be technological: less-polluting cars that can pack much tighter around town."
              },
              {
                "falante": "A",
                "rotulo": "Rob",
                "texto": "Better technology to make cars less gas-guzzling, using less fuel. Now, what about our quiz question from Beijing?"
              },
              {
                "falante": "B",
                "rotulo": "Jennifer",
                "texto": "I'm afraid 50 kilometers was a bit too short. This traffic jam was 100 kilometers long, and it lasted 12 days!"
              }
            ]
          },
          "titulo": "Simulated Dialogue Player (TTS)",
          "dica": "Hover or tap blue words for Portuguese translations",
          "falas": [
            {
              "quem": "Rob",
              "texto": "Hello, I'm Rob. I'm joined today by Jennifer [00:00]."
            },
            {
              "quem": "Jennifer",
              "texto": "Hi there, Rob. Thanks for joining me [00:03]."
            },
            {
              "quem": "Rob",
              "texto": "Now, this year the BBC is looking into the future in key areas of science, politics, education, and our personal life in a series called {i:What If?}. One of the questions it's asking is: {i:\"What if everyone had a car?\"} And that's what we're discussing today — and we'll be looking at some of the language associated with driving and traffic [00:07]."
            },
            {
              "quem": "Jennifer",
              "texto": "Well, living in London, I know all about traffic — especially {dica:traffic jams|engarrafamentos / congestionamentos}. That's where too many {dica:cars|carros}, {dica:lorries|caminhões (inglês britânico)}, and {dica:buses|ônibus} get stuck in long {dica:queues|filas de carros / engarrafamento} on the road [00:26]."
            },
            {
              "quem": "Rob",
              "texto": "Yes, they're stuck together just like jam, and it's a big problem in cities around the world. It could be the situation that one day all the traffic becomes one long queue and we have a \"global traffic jam.\" Today we'll be hearing about some possible solutions that may prevent this problem from happening [00:36]. But first, I think it's only fair that we begin today's journey with a question — and this question is for me, I suppose. It is on the subject of traffic jams. Your question today is this: in 2010, one of the world's longest jams occurred in Beijing, in China. Do you know how long it was? Was it: a) 50 km, b) 100 km, or c) 200 km?"
            },
            {
              "quem": "Jennifer",
              "texto": "Wow, well, they're all very long, but I think I will go for 50 km [01:18]."
            },
            {
              "quem": "Rob",
              "texto": "50 km. Okay, well, let's find out if you're right at the end of the program [01:25]. So, we're discussing the question {i:\"What if everyone had a car?\"} It's quite a worrying thought because already there are a billion cars in the world, and it's estimated or predicted that by 2050 there will be four billion cars. That really would cause some serious {dica:gridlock|paralisação total do trânsito por bloqueio das vias} — that means the roads in towns and cities are so blocked that traffic is unable to move. It's like that now in some developing countries where there's been a huge increase in car ownership as people become {dica:wealthier|mais ricas} [01:31]. They want to own a car, but in one Indian city, for example, that's a big problem, as we can hear now from the BBC's Theo Leggett. What word does he use to describe the chaotic mix of different types of vehicles [02:01]?"
            },
            {
              "quem": "Theo Leggett",
              "texto": "This is Mumbai, the commercial capital of India — a fast-growing city and a potent symbol of India's recent economic success. But it has a problem — or to be more precise, it has 1.8 million problems. That's how many motor vehicles there are here: a {dica:maelstrom|turbilhão / caos} of cars, lorries, {dica:auto-rickshaws|triciclos riquixás motorizados}, and motorbikes, all {dica:crammed|abarrotados} into roads which simply can't {dica:cope|lidar / dar conta} with this much traffic [02:15]."
            },
            {
              "quem": "Rob",
              "texto": "That's Theo Leggett in Mumbai, a city which he describes as a \"potent symbol\" — a powerful symbol — of India's economic success. But that success has come at a price — in other words, there's a negative side of the story [02:40]."
            },
            {
              "quem": "Jennifer",
              "texto": "Yes, the traffic, which he describes as a maelstrom — so, a confusing, chaotic mix of vehicles which are crammed {dica:bumper|parachoque. Na expressão bumper-to-bumper significa que os carros estavam muito próximos} to bumper — so, {dica:squeezed|apertados} closely together in the city streets. So when the {dica:commuters|trabalhadores no trajeto para o trabalho} start their journeys, or get behind the wheel in the morning {dica:rush hour|hora de pico} — that's the busiest time of day — they could spend hours just trying to make a relatively short journey to work [02:54]."
            },
            {
              "quem": "Rob",
              "texto": "Well, I think it would be quicker to walk [03:18]."
            },
            {
              "quem": "Jennifer",
              "texto": "That's certainly a good option in London, where research has found that traffic is slower now than it was 100 years ago [03:21]."
            },
            {
              "quem": "Rob",
              "texto": "So, is this the end of the road for cars? You mean, will we stop using them? [03:29]"
            },
            {
              "quem": "Jennifer",
              "texto": "I think not. And Bjørn Lomborg, director of the {i:Copenhagen Consensus Center}, agrees. Even with good public transport — that's bus and train services — he says we love our cars. What does he think the solution is [03:35]?"
            },
            {
              "quem": "Bjørn Lomborg",
              "texto": "The solution is not, as many would like it to be, to cut back on cars, because people want cars. The solution will have to be technological: to find smart ways of getting less-polluting cars and cars that can pack much tighter and get much more efficiently around town [03:49]."
            },
            {
              "quem": "Rob",
              "texto": "Right, so the solution is technological — better technology to make cars less gas-guzzling — so, using less {dica:fuel|combustível}, which causes less pollution. And they need to be smaller too [04:07]."
            },
            {
              "quem": "Jennifer",
              "texto": "Yes, one company is already designing an {dica:MIT City Car|sem tradução direta, mas são carros urbanos extremamente compactos} which actually {dica:folds|se dobra}; another is designing a thinner car with two wheels, like a motorbike, but more stable. And I've heard about self-driving robot cars that can save space on the road by driving closer to the car in front [04:18]."
            },
            {
              "quem": "Rob",
              "texto": "All very clever ideas, but there's one thing you can't change, and that's the driver. And come on, Jen, who's the worst: men or women drivers [04:38]?"
            },
            {
              "quem": "Jennifer",
              "texto": "It's definitely men. Women drivers are very safe at all times, in my experience [04:46]."
            },
            {
              "quem": "Rob",
              "texto": "Ah, I thought you'd say that [04:51]. There's one thing you can't change though, and that's your answer to today's question. Earlier I asked you: in 2010, one of the world's longest jams occurred in Beijing, in China. Do you know how long it was? Was it: a) 50 km, b) 100 km, or c) 200 km? And you guessed {b:a) 50 km} [04:53]."
            },
            {
              "quem": "Jennifer",
              "texto": "And I'm afraid you were wrong — a bit too short. This traffic jam was 100 km long. It happened on the Beijing to Tibet Expressway, and it lasted 12 days [05:12]."
            }
          ],
          "imagens": [
            {
              "depoisDaFala": -1,
              "src": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Traffic_at_Dublin_Road_Corner%2C_Omagh_-_geograph.org.uk_-_5613411.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
              "alt": "Traffic at Dublin Road Corner, Omagh",
              "legenda": "Picture 1: Traffic at Dublin Road Corner, Omagh (UK)."
            },
            {
              "depoisDaFala": 7,
              "src": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Mumbai%2C_India%2C_Central_Mumbai%2C_Gothic_style.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
              "alt": "City of Mumbai, India",
              "legenda": "Picture 2: City of Mumbai, India."
            },
            {
              "depoisDaFala": 11,
              "src": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Traffic_in_London_in_1927.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
              "alt": "Traffic in London in 1927",
              "legenda": "Picture 3: Traffic in London in 1927."
            },
            {
              "depoisDaFala": 19,
              "src": "https://images.csmonitor.com/csmarchives/2010/08/0824-china-traffic-jam.jpg?alias=standard_1200x800nc",
              "alt": "2010 Beijing Traffic Jam",
              "legenda": "Picture 4: 2010 Beijing Traffic Jam. Source: CSMonitor."
            }
          ]
        }
      ]
    },
    {
      "id": "uk-us",
      "modulo": "Module 2: Listening",
      "rotulo": "2.3. U.S.A. vs. U.K. Variation",
      "blocos": [
        {
          "tipo": "cabecalho",
          "etiqueta": "Module 2 • Linguistic Insights",
          "titulo": "2.3. U.S.A. vs. U.K. Linguistic variation",
          "texto": "Como este áudio foi produzido pela BBC (em Londres), os apresentadores usam várias palavras típicas do inglês britânico — como {b:lorries} (caminhões), {b:queues} (filas de carros), {b:motorbikes} (motos) e {b:public transport} (transporte público). Nos Estados Unidos, os equivalentes mais comuns seriam {b:trucks}, {b:lines}, {b:motorcycles} e {b:public transportation}."
        },
        {
          "tipo": "dica",
          "rotulo": "O detalhe curioso:",
          "texto": "mesmo sendo britânico, o apresentador Rob usa a expressão {b:gas-guzzling} (\"beberrão\" de combustível), que nasceu nos EUA — e isso mesmo sabendo que, {b:no Reino Unido, gasolina se chama petrol}, e não gas! No inglês real e global, essas variantes se misturam o tempo todo."
        },
        {
          "tipo": "variacao-uk-us",
          "itens": [
            {
              "pt": "Caminhões",
              "uk": {
                "texto": "Lorries",
                "fala": "Lorries"
              },
              "us": {
                "texto": "Trucks",
                "fala": "Trucks"
              }
            },
            {
              "pt": "Filas de carros",
              "uk": {
                "texto": "Queues",
                "fala": "Queues"
              },
              "us": {
                "texto": "Lines",
                "fala": "Lines"
              }
            },
            {
              "pt": "Motos",
              "uk": {
                "texto": "Motorbikes",
                "fala": "Motorbikes"
              },
              "us": {
                "texto": "Motorcycles",
                "fala": "Motorcycles"
              }
            },
            {
              "pt": "Transporte público",
              "uk": {
                "texto": "Public transport",
                "fala": "Public transport"
              },
              "us": {
                "texto": "Public transportation",
                "fala": "Public transportation"
              }
            },
            {
              "pt": "Gasolina",
              "uk": {
                "texto": "Petrol",
                "fala": "Petrol"
              },
              "us": {
                "texto": "Gas",
                "fala": "Gas"
              }
            }
          ],
          "rotuloUk": "UK",
          "rotuloUs": "US",
          "rotuloOuvir": "Listen"
        }
      ]
    },
    {
      "id": "practice-1",
      "modulo": "Module 2: Listening",
      "rotulo": "2.4. Practice I: Comprehension",
      "blocos": [
        {
          "tipo": "cabecalho",
          "etiqueta": "Module 2 • Practice I",
          "titulo": "2.4. Practice I: Comprehension",
          "texto": "Read each statement carefully and select {b:True} or {b:False} based on the BBC podcast."
        },
        {
          "tipo": "verdadeiro-falso",
          "itens": [
            {
              "afirmacao": "Jennifer lives in New York and knows all about the city’s traffic jams.",
              "resposta": false
            },
            {
              "afirmacao": "The world's longest jams occurred in 2010, in Beijing (China).",
              "resposta": true
            },
            {
              "afirmacao": "It is estimated that the world has around a billion cars.",
              "resposta": true
            },
            {
              "afirmacao": "It is projected that by 2050, the number mentioned above will rise to 4 billion cars.",
              "resposta": true
            },
            {
              "afirmacao": "As a reflection of the rise in the numbers of cars on the roads, cities will face gridlocks, which means roads will be so blocked cars won’t be able to move.",
              "resposta": true
            },
            {
              "afirmacao": "In India, it is estimated that around 500 thousand vehicles of all kinds (including cars, motorcycles, trucks and auto-rickshaws) cause serious traffic.",
              "resposta": false
            },
            {
              "afirmacao": "During rush hour, in India, vehicles remain squeezed very close together; Which the hosts describe it as “bumper to bumper”.",
              "resposta": true
            },
            {
              "afirmacao": "In London, however, researchers have found that its traffic is faster now than it was 100 years ago.",
              "resposta": false
            },
            {
              "afirmacao": "According to Bjorn Lomborg, the solution to heavy traffic jams is to decrease the number of cars in the street.",
              "resposta": false
            },
            {
              "afirmacao": "Mr. Lomborg explains that it is necessary “to find smart ways of getting less-polluting cars and cars that can pack much tighter and get much more efficiently around town.”",
              "resposta": true
            },
            {
              "afirmacao": "Cars shouldn’t have to consume less fuel and shouldn’t have to get smaller.",
              "resposta": false
            },
            {
              "afirmacao": "Self-driving robot cars are already an existing, viable option.",
              "resposta": false
            },
            {
              "afirmacao": "Jennifer thinks female drivers are less careful.",
              "resposta": false
            },
            {
              "afirmacao": "This traffic jam in China was 100 km long.",
              "resposta": true
            }
          ],
          "mensagens": {
            "ok": "Score: {n} / {total}",
            "parcial": "Score: {n} / {total}"
          },
          "rotulos": {
            "conferir": "CHECK THE ANSWERS",
            "reiniciar": "RESET / TRY AGAIN"
          }
        }
      ]
    },
    {
      "id": "practice-2",
      "modulo": "Module 2: Listening",
      "rotulo": "2.5. Practice II: Match",
      "blocos": [
        {
          "tipo": "cabecalho",
          "etiqueta": "Module 2 • Practice II",
          "titulo": "2.5. Practice II: Match UK vs. US",
          "texto": "Match the British English version to its American English equivalent."
        },
        {
          "tipo": "ligar-causas",
          "legenda": [
            {
              "n": 1,
              "termo": "Traffic Jam"
            },
            {
              "n": 2,
              "termo": "Gas"
            },
            {
              "n": 3,
              "termo": "Truck"
            },
            {
              "n": 4,
              "termo": "Public Transportation"
            },
            {
              "n": 5,
              "termo": "Motorcycle"
            }
          ],
          "itens": [
            {
              "texto": "Lorries",
              "resposta": "3",
              "fala": "Lorries"
            },
            {
              "texto": "Queue",
              "resposta": "1",
              "fala": "Queue"
            },
            {
              "texto": "Motorbike",
              "resposta": "5",
              "fala": "Motorbike"
            },
            {
              "texto": "Public transport",
              "resposta": "4",
              "fala": "Public transport"
            },
            {
              "texto": "Petrol",
              "resposta": "2",
              "fala": "Petrol"
            }
          ],
          "rotuloOuvir": "Listen",
          "mensagens": {
            "ok": "Score: {n} / {total}",
            "parcial": "Score: {n} / {total}"
          },
          "rotulos": {
            "conferir": "CHECK THE ANSWERS",
            "reiniciar": "RESET / TRY AGAIN"
          }
        }
      ]
    },
    {
      "id": "should",
      "modulo": "Module 3: Grammar",
      "rotulo": "3.1. Should",
      "blocos": [
        {
          "tipo": "cabecalho",
          "etiqueta": "Module 3 • Grammar",
          "titulo": "3.1. Modal Verb: Should",
          "traducao": true
        },
        {
          "tipo": "caixa-regra",
          "texto": {
            "en": "We use {pos:should} and {neg:shouldn't} to give friendly advice, recommend a good idea, or warn someone against a bad habit. It's not a strict law, it's common sense!",
            "pt": "Usamos {pos:should} e {neg:shouldn't} para dar conselhos amigáveis, recomendar uma boa ideia ou alertar alguém contra um mau hábito no trânsito. Não é uma lei rígida, mas sim bom senso!"
          },
          "fala": "We use should and shouldn't to give friendly advice, recommend a good idea, or warn someone against a bad habit. It's not a strict law, it's common sense!",
          "rotuloOuvir": "Listen"
        },
        {
          "tipo": "cartao-exemplos",
          "titulo": "Affirmative sentences",
          "tom": "pos",
          "formula": "Subject + should + base verb",
          "exemplos": [
            {
              "texto": "You {wh:should respect} traffic signs.",
              "traducao": "Você deveria respeitar os sinais de trânsito.",
              "fala": "You should respect traffic signs."
            },
            {
              "texto": "People {wh:should take} public transportation more often.",
              "traducao": "As pessoas deveriam pegar o transporte público com mais frequência.",
              "fala": "People should take public transportation more often."
            },
            {
              "texto": "Truck drivers {wh:should respect} speed limits near school zones.",
              "traducao": "Motoristas de caminhão deveriam respeitar limites de velocidades perto de zonas escolares.",
              "fala": "Truck drivers should respect speed limits near school zones."
            }
          ]
        },
        {
          "tipo": "cartao-exemplos",
          "titulo": "Negative Sentences",
          "tom": "neg",
          "formula": "Subject + shouldn't + base verb",
          "exemplos": [
            {
              "texto": "You {neg:shouldn’t talk} on the phone while driving.",
              "traducao": "Você não deveria falar ao celular enquanto dirige.",
              "fala": "You shouldn't talk on the phone while driving."
            },
            {
              "texto": "She {neg:shouldn't carry} heavy boxes on a motorbike.",
              "traducao": "Ela não deveria carregar caixas pesadas na moto.",
              "fala": "She shouldn't carry heavy boxes on a motorbike."
            },
            {
              "texto": "Mark {neg:should not drive} during a storm. It’s too dangerous!",
              "traducao": "Mark não deveria dirigir durante uma tempestade. É muito perigoso!",
              "fala": "Mark should not drive during a storm. It's too dangerous!"
            }
          ],
          "extras": [
            {
              "tipo": "dica-contraste",
              "titulo": "TIP: Shouldn't vs. Should not",
              "intro": {
                "en": "Both forms have the exact same meaning, and choosing one or the other is completely up to you! However, there is a small difference in tone:",
                "pt": "Ambas as formas têm exatamente o mesmo significado e a escolha é totalmente sua! Porém, há uma pequena diferença de tom:"
              },
              "colunas": [
                {
                  "texto": {
                    "en": "{sim:Shouldn't (Casual & Everyday):} This is the most common form in daily conversations and texts. It sounds friendly and natural.",
                    "pt": "{sim:Shouldn't (Informal e cotidiano):} É a forma mais comum em conversas e mensagens do dia a dia. Soa amigável e natural."
                  },
                  "exemplo": "\"You shouldn't leave home during rush hours.\"",
                  "fala": "You shouldn't leave home during rush hours."
                },
                {
                  "texto": {
                    "en": "{alerta:Should not (Stronger & Serious):} When you use the full form without the contraction—especially if you stress the word NOT—your advice sounds much stronger, more formal, or like a serious warning.",
                    "pt": "{alerta:Should not (Mais forte e sério):} Quando você usa a forma completa sem contração — especialmente enfatizando o NOT — seu conselho soa muito mais forte, formal ou como um alerta sério."
                  },
                  "exemplo": "\"You should NOT talk on the phone while driving.\"",
                  "fala": "You should NOT talk on the phone while driving."
                }
              ]
            }
          ]
        },
        {
          "tipo": "cartao-exemplos",
          "titulo": "Questions",
          "tom": "perg",
          "formula": "Should + subject + base verb + ?",
          "exemplos": [
            {
              "texto": "{wh:Should I go} to the mechanic?",
              "traducao": "Eu deveria ir ao mecânico?",
              "fala": "Should I go to the mechanic?"
            },
            {
              "texto": "{wh:Should we take} Highway 100?",
              "traducao": "Nós deveríamos tomar a Rodovia 100?",
              "fala": "Should we take Highway 100?"
            },
            {
              "texto": "{wh:Should she wait} until the rush hour is over?",
              "traducao": "Ela deve esperar até o fim do horário de pico?",
              "fala": "Should she wait until the rush hour is over?"
            }
          ]
        }
      ]
    },
    {
      "id": "which",
      "modulo": "Module 3: Grammar",
      "rotulo": "3.2. Which",
      "blocos": [
        {
          "tipo": "cabecalho",
          "etiqueta": "Module 3 • Grammar",
          "titulo": "3.2. Relative Pronoun: Which",
          "traducao": true
        },
        {
          "tipo": "caixa-regra",
          "texto": {
            "en": "Imagine you want to warn a friend about a dangerous driving habit. Instead of saying two short, separate sentences, we use {wh:which} to connect them into one smooth idea. {b:Which} works like a bridge that gives extra information about a vehicle, car part, road, or driving habit.",
            "pt": "Imagine que você quer alertar um amigo sobre um hábito perigoso ao dirigir. Em vez de dizer duas frases curtas separadas, usamos {wh:which} (\"que / o qual\") para conectá-las em uma ideia fluida. {b:Which} funciona como uma ponte que dá informações extras sobre um veículo, peça de carro, rua ou hábito de direção."
          },
          "fala": "Imagine you want to warn a friend about a dangerous driving habit. Instead of saying two short, separate sentences, we use which to connect them into one smooth idea. Which works like a bridge that gives extra information about a vehicle, car part, road, or driving habit.",
          "rotuloOuvir": "Listen"
        },
        {
          "tipo": "ponte",
          "antes": {
            "texto": "Take the avenue. It goes straight to the city center.",
            "fala": "Take the avenue. It goes straight to the city center."
          },
          "depois": {
            "texto": "Take the avenue {dest:which} goes straight to the city center.",
            "fala": "Take the avenue which goes straight to the city center."
          }
        },
        {
          "tipo": "aviso",
          "texto": {
            "en": "{neg:Attention!} Use {wh:which} for vehicles, car parts, roads, signs, and driving habits — {u:NEVER FOR PEOPLE} (for drivers, pedestrians, or passengers, use {i:who} or {i:that}).",
            "pt": "{neg:Atenção!} Use {wh:which} para veículos, peças de carro, ruas, placas e hábitos de direção — {u:NUNCA PARA PESSOAS} (para motoristas, pedestres ou passageiros, use {i:who} ou {i:that})."
          }
        },
        {
          "tipo": "cartao",
          "titulo": "More Examples (Listen & Repeat)",
          "blocos": [
            {
              "tipo": "pares-transformacao",
              "pares": [
                {
                  "antes": {
                    "texto": "Press the pedal. The pedal is on the far left.",
                    "fala": "Press the pedal. The pedal is on the far left."
                  },
                  "depois": {
                    "texto": "Press the pedal {wh:which} is on the far left.",
                    "fala": "Press the pedal which is on the far left."
                  }
                },
                {
                  "antes": {
                    "texto": "I bought a new GPS. It completely saved me from rush-hour gridlock.",
                    "fala": "I bought a new GPS. It completely saved me from rush-hour gridlock."
                  },
                  "depois": {
                    "texto": "I bought a new GPS {wh:which} completely saved me from rush-hour gridlock.",
                    "fala": "I bought a new GPS which completely saved me from rush-hour gridlock."
                  }
                },
                {
                  "antes": {
                    "texto": "Avoid driving on narrow streets. Narrow streets get easily blocked during rush hour.",
                    "fala": "Avoid driving on narrow streets. Narrow streets get easily blocked during rush hour."
                  },
                  "depois": {
                    "texto": "Avoid driving on narrow streets {wh:which} get easily blocked during rush hour.",
                    "fala": "Avoid driving on narrow streets which get easily blocked during rush hour."
                  }
                },
                {
                  "antes": {
                    "texto": "She bought a compact hybrid car. It uses much less fuel in heavy traffic.",
                    "fala": "She bought a compact hybrid car. It uses much less fuel in heavy traffic."
                  },
                  "depois": {
                    "texto": "She bought a compact hybrid car {wh:which} uses much less fuel in heavy traffic.",
                    "fala": "She bought a compact hybrid car which uses much less fuel in heavy traffic."
                  }
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "car-parts",
      "modulo": "Module 4: Vocabulary",
      "rotulo": "4.1. Parts of the car",
      "blocos": [
        {
          "tipo": "explorador-visual",
          "cabecalho": {
            "etiqueta": "Module 4 • Interactive Visual Vocabulary",
            "titulo": "4.1. Parts of the car",
            "texto": "Click or tap any part of the car or select a pill below to inspect details and listen at Normal or Slow speed."
          },
          "vistas": [
            {
              "id": "exterior",
              "rotulo": "Exterior View (Side Profile)",
              "svg": "<svg id=\"car-exterior-svg\" viewBox=\"0 0 800 400\" class=\"w-full h-auto select-none\">\n                  <!-- Ground Shadow -->\n                  <ellipse cx=\"400\" cy=\"342\" rx=\"340\" ry=\"16\" fill=\"#CBD5E1\" opacity=\"0.6\" />\n\n                  <!-- Roof (part-roof) -->\n                  <g id=\"part-roof\" class=\"car-part\" data-part-key=\"part-roof\">\n                    <path d=\"M275 132 Q420 112 565 135 L555 145 Q420 126 285 145 Z\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                    <rect x=\"275\" y=\"118\" width=\"290\" height=\"28\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- Windshield (part-windshield) -->\n                  <g id=\"part-windshield\" class=\"car-part\" data-part-key=\"part-windshield\">\n                    <path d=\"M210 205 L278 136 L296 144 L242 208 Z\" fill=\"#DBEAFE\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                    <polygon points=\"200,208 282,130 302,146 244,212\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- Side Windows (part-window) -->\n                  <g id=\"part-window\" class=\"car-part\" data-part-key=\"part-window\">\n                    <path d=\"M298 144 L412 142 L412 204 L256 205 Z\" fill=\"#DBEAFE\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                    <path d=\"M424 142 L548 145 L584 202 L424 204 Z\" fill=\"#DBEAFE\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                  </g>\n\n                  <!-- Hood / Bonnet (part-hood) -->\n                  <g id=\"part-hood\" class=\"car-part\" data-part-key=\"part-hood\">\n                    <path d=\"M84 226 Q140 202 212 205 L235 232 L82 246 Z\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                  </g>\n\n                  <!-- Trunk / Boot (part-trunk) -->\n                  <g id=\"part-trunk\" class=\"car-part\" data-part-key=\"part-trunk\">\n                    <path d=\"M565 135 L605 198 L705 212 L712 245 L595 245 Z\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                  </g>\n\n                  <!-- Door & Door Handle (part-door) -->\n                  <g id=\"part-door\" class=\"car-part\" data-part-key=\"part-door\">\n                    <path d=\"M245 207 L585 204 L592 296 L245 296 Z\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                    <line x1=\"418\" y1=\"205\" x2=\"418\" y2=\"296\" stroke=\"#1E293B\" stroke-width=\"2\" />\n                    <!-- Handles -->\n                    <rect x=\"372\" y=\"224\" width=\"28\" height=\"8\" rx=\"4\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"1.8\" />\n                    <rect x=\"532\" y=\"224\" width=\"28\" height=\"8\" rx=\"4\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"1.8\" />\n                  </g>\n\n                  <!-- Lower Chassis / Fender Fill -->\n                  <path d=\"M82 246 L245 232 L245 296 L120 296 Q120 245 175 245 Q230 245 230 296 L565 296 Q565 245 620 245 Q675 245 675 296 L714 296 L712 245 L592 245 L592 296\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2.2\" pointer-events=\"none\" />\n\n                  <!-- Headlight (part-headlight) -->\n                  <g id=\"part-headlight\" class=\"car-part\" data-part-key=\"part-headlight\">\n                    <path d=\"M76 232 L114 228 L108 250 L74 250 Z\" fill=\"#F59E0B\" stroke=\"#1E293B\" stroke-width=\"2.2\" />\n                    <rect x=\"64\" y=\"218\" width=\"60\" height=\"42\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- Front Bumper & Grille (part-bumper-front) -->\n                  <g id=\"part-bumper-front\" class=\"car-part\" data-part-key=\"part-bumper-front\">\n                    <path d=\"M64 252 L116 252 L116 298 L68 298 Q60 276 64 252 Z\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                    <rect x=\"70\" y=\"266\" width=\"26\" height=\"18\" rx=\"3\" fill=\"#1E293B\" />\n                    <rect x=\"54\" y=\"246\" width=\"70\" height=\"58\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- Taillight (part-taillight) -->\n                  <g id=\"part-taillight\" class=\"car-part\" data-part-key=\"part-taillight\">\n                    <path d=\"M686 212 L716 215 L718 244 L686 244 Z\" fill=\"#EF4444\" stroke=\"#1E293B\" stroke-width=\"2.2\" />\n                    <rect x=\"676\" y=\"202\" width=\"52\" height=\"50\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- License Plate & Rear Bumper (part-license-plate) -->\n                  <g id=\"part-license-plate\" class=\"car-part\" data-part-key=\"part-license-plate\">\n                    <path d=\"M682 252 L728 252 L724 298 L680 298 Z\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2.2\" />\n                    <rect x=\"698\" y=\"262\" width=\"24\" height=\"16\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"2\" />\n                    <rect x=\"675\" y=\"246\" width=\"62\" height=\"58\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- Side-View Mirror (part-side-mirror) -->\n                  <g id=\"part-side-mirror\" class=\"car-part\" data-part-key=\"part-side-mirror\">\n                    <rect x=\"248\" y=\"186\" width=\"32\" height=\"20\" rx=\"8\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2.2\" />\n                    <rect x=\"236\" y=\"176\" width=\"54\" height=\"40\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- Wheels & Tires (part-wheel-tire) -->\n                  <g id=\"part-wheel-tire\" class=\"car-part\" data-part-key=\"part-wheel-tire\">\n                    <!-- Front Wheel -->\n                    <circle cx=\"175\" cy=\"296\" r=\"46\" fill=\"#1E293B\" stroke=\"#0F172A\" stroke-width=\"3\" />\n                    <circle cx=\"175\" cy=\"296\" r=\"26\" fill=\"#CBD5E1\" stroke=\"#1E293B\" stroke-width=\"2\" />\n                    <circle cx=\"175\" cy=\"296\" r=\"9\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2\" />\n                    <!-- Rear Wheel -->\n                    <circle cx=\"620\" cy=\"296\" r=\"46\" fill=\"#1E293B\" stroke=\"#0F172A\" stroke-width=\"3\" />\n                    <circle cx=\"620\" cy=\"296\" r=\"26\" fill=\"#CBD5E1\" stroke=\"#1E293B\" stroke-width=\"2\" />\n                    <circle cx=\"620\" cy=\"296\" r=\"9\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2\" />\n                  </g>\n                </svg>",
              "rotuloSvg": "Car, exterior side view"
            },
            {
              "id": "interior",
              "rotulo": "Interior Cockpit View",
              "svg": "<svg id=\"car-interior-svg\" viewBox=\"0 0 800 450\" class=\"w-full h-auto select-none hidden\">\n                  <!-- Cabin Frame -->\n                  <rect x=\"20\" y=\"20\" width=\"760\" height=\"410\" rx=\"24\" fill=\"#E2E8F0\" stroke=\"#1E293B\" stroke-width=\"3\" />\n\n                  <!-- Windshield Interior View (part-windshield-interior) -->\n                  <g id=\"part-windshield-interior\" class=\"car-part\" data-part-key=\"part-windshield-interior\">\n                    <path d=\"M80 45 L720 45 L670 215 L130 215 Z\" fill=\"#DBEAFE\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                    <!-- Road Horizon inside Windshield -->\n                    <polygon points=\"130,215 670,215 540,150 260,150\" fill=\"#94A3B8\" opacity=\"0.55\" />\n                    <line x1=\"400\" y1=\"150\" x2=\"400\" y2=\"215\" stroke=\"#F59E0B\" stroke-width=\"4\" stroke-dasharray=\"10 8\" />\n                  </g>\n\n                  <!-- Rearview Mirror (part-rearview-mirror) -->\n                  <g id=\"part-rearview-mirror\" class=\"car-part\" data-part-key=\"part-rearview-mirror\">\n                    <line x1=\"400\" y1=\"45\" x2=\"400\" y2=\"72\" stroke=\"#1E293B\" stroke-width=\"4\" />\n                    <rect x=\"330\" y=\"70\" width=\"140\" height=\"36\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                    <rect x=\"315\" y=\"58\" width=\"170\" height=\"60\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- Dashboard & Air Vents (part-dashboard) -->\n                  <g id=\"part-dashboard\" class=\"car-part\" data-part-key=\"part-dashboard\">\n                    <path d=\"M65 215 Q400 185 735 215 L755 320 L45 320 Z\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                    <!-- Air Vents -->\n                    <rect x=\"115\" y=\"242\" width=\"54\" height=\"26\" rx=\"5\" fill=\"#1E293B\" />\n                    <rect x=\"445\" y=\"242\" width=\"64\" height=\"26\" rx=\"5\" fill=\"#1E293B\" />\n                    <rect x=\"630\" y=\"242\" width=\"54\" height=\"26\" rx=\"5\" fill=\"#1E293B\" />\n                  </g>\n\n                  <!-- Speedometer & Instrument Cluster (part-speedometer) -->\n                  <g id=\"part-speedometer\" class=\"car-part\" data-part-key=\"part-speedometer\">\n                    <rect x=\"205\" y=\"218\" width=\"170\" height=\"72\" rx=\"22\" fill=\"#1E293B\" stroke=\"#0F172A\" stroke-width=\"2.5\" />\n                    <circle cx=\"255\" cy=\"254\" r=\"24\" fill=\"#0F172A\" stroke=\"#3B82F6\" stroke-width=\"2.5\" />\n                    <line x1=\"255\" y1=\"254\" x2=\"270\" y2=\"240\" stroke=\"#F59E0B\" stroke-width=\"3\" stroke-linecap=\"round\" />\n                    <circle cx=\"325\" cy=\"254\" r=\"24\" fill=\"#0F172A\" stroke=\"#3B82F6\" stroke-width=\"2.5\" />\n                    <line x1=\"325\" y1=\"254\" x2=\"312\" y2=\"238\" stroke=\"#19B7CC\" stroke-width=\"3\" stroke-linecap=\"round\" />\n                  </g>\n\n                  <!-- Steering Wheel & Horn (part-steering-wheel) -->\n                  <g id=\"part-steering-wheel\" class=\"car-part\" data-part-key=\"part-steering-wheel\">\n                    <circle cx=\"290\" cy=\"305\" r=\"76\" fill=\"none\" stroke=\"#1E293B\" stroke-width=\"14\" />\n                    <circle cx=\"290\" cy=\"305\" r=\"76\" fill=\"none\" stroke=\"#3B82F6\" stroke-width=\"4\" />\n                    <path d=\"M222 305 L358 305 M290 305 L290 375\" stroke=\"#1E293B\" stroke-width=\"12\" />\n                    <circle cx=\"290\" cy=\"305\" r=\"26\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                  </g>\n\n                  <!-- Center Console Base -->\n                  <polygon points=\"445,320 565,320 595,430 425,430\" fill=\"#475569\" stroke=\"#1E293B\" stroke-width=\"2\" pointer-events=\"none\" />\n\n                  <!-- Gear Shift / Gear Stick (part-gear-shift) -->\n                  <g id=\"part-gear-shift\" class=\"car-part\" data-part-key=\"part-gear-shift\">\n                    <ellipse cx=\"495\" cy=\"355\" rx=\"26\" ry=\"14\" fill=\"#1E293B\" />\n                    <line x1=\"495\" y1=\"355\" x2=\"495\" y2=\"305\" stroke=\"#CBD5E1\" stroke-width=\"7\" stroke-linecap=\"round\" />\n                    <circle cx=\"495\" cy=\"298\" r=\"16\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                    <rect x=\"462\" y=\"276\" width=\"66\" height=\"95\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- Handbrake / Parking Brake (part-handbrake) -->\n                  <g id=\"part-handbrake\" class=\"car-part\" data-part-key=\"part-handbrake\">\n                    <rect x=\"536\" y=\"340\" width=\"16\" height=\"68\" rx=\"7\" fill=\"#1E293B\" stroke=\"#0F172A\" stroke-width=\"2\" />\n                    <rect x=\"538\" y=\"334\" width=\"12\" height=\"10\" rx=\"3\" fill=\"#F59E0B\" />\n                    <rect x=\"524\" y=\"328\" width=\"40\" height=\"88\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- Seatbelt (part-seatbelt) -->\n                  <g id=\"part-seatbelt\" class=\"car-part\" data-part-key=\"part-seatbelt\">\n                    <path d=\"M95 160 L215 395 L188 408 L76 175 Z\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2.2\" />\n                    <rect x=\"195\" y=\"378\" width=\"32\" height=\"26\" rx=\"5\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2\" />\n                    <rect x=\"206\" y=\"384\" width=\"10\" height=\"10\" fill=\"#EF4444\" />\n                  </g>\n\n                  <!-- Footwell Area -->\n                  <rect x=\"170\" y=\"365\" width=\"220\" height=\"65\" rx=\"12\" fill=\"#334155\" pointer-events=\"none\" />\n\n                  <!-- Brake Pedal (part-brake-pedal) -->\n                  <g id=\"part-brake-pedal\" class=\"car-part\" data-part-key=\"part-brake-pedal\">\n                    <rect x=\"242\" y=\"376\" width=\"46\" height=\"36\" rx=\"6\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                    <rect x=\"230\" y=\"368\" width=\"68\" height=\"54\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- Gas Pedal / Accelerator (part-accelerator) -->\n                  <g id=\"part-accelerator\" class=\"car-part\" data-part-key=\"part-accelerator\">\n                    <rect x=\"316\" y=\"372\" width=\"32\" height=\"46\" rx=\"6\" fill=\"#F59E0B\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                    <rect x=\"304\" y=\"365\" width=\"56\" height=\"60\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n                </svg>",
              "rotuloSvg": "Car, interior cockpit view"
            }
          ],
          "itens": [
            {
              "id": "part-windshield",
              "vista": "exterior",
              "us": "Windshield",
              "uk": "Windscreen",
              "pt": "Para-brisa",
              "definicao": "The large front glass window that protects the driver from wind and rain.",
              "exemplo": "Clean the windshield before driving in heavy rain."
            },
            {
              "id": "part-hood",
              "vista": "exterior",
              "us": "Hood",
              "uk": "Bonnet",
              "pt": "Capô",
              "definicao": "The metal cover at the front of the car that protects the engine.",
              "exemplo": "Smoke was coming from under the hood, so we pulled over."
            },
            {
              "id": "part-headlight",
              "vista": "exterior",
              "us": "Headlight",
              "uk": null,
              "pt": "Farol dianteiro",
              "definicao": "A powerful light on the front of a car used to see the road at night.",
              "exemplo": "You should turn on your headlights when driving through a tunnel."
            },
            {
              "id": "part-bumper-front",
              "vista": "exterior",
              "us": "Front Bumper & Grille",
              "uk": null,
              "pt": "Para-choque dianteiro e grade",
              "definicao": "The protective bar at the front of a car that absorbs light impacts.",
              "exemplo": "During rush hour, cars move bumper to bumper in slow traffic."
            },
            {
              "id": "part-wheel-tire",
              "vista": "exterior",
              "us": "Wheels & Tires",
              "uk": "Tyres",
              "pt": "Rodas e pneus",
              "definicao": "The round rubber and metal parts that touch the road and make the car roll.",
              "exemplo": "Check your tires regularly so you do not get a flat tire."
            },
            {
              "id": "part-side-mirror",
              "vista": "exterior",
              "us": "Side-View Mirror",
              "uk": "Wing Mirror",
              "pt": "Retrovisor lateral",
              "definicao": "A small mirror on the outside of the door used to see traffic behind you.",
              "exemplo": "Always check your side-view mirror before changing lanes."
            },
            {
              "id": "part-door",
              "vista": "exterior",
              "us": "Door & Door Handle",
              "uk": null,
              "pt": "Porta e maçaneta",
              "definicao": "The hinged panel you open to get into or out of the vehicle.",
              "exemplo": "Look for cyclists before opening your car door on a busy street."
            },
            {
              "id": "part-window",
              "vista": "exterior",
              "us": "Side Windows",
              "uk": null,
              "pt": "Janelas laterais",
              "definicao": "The glass panels in the car doors that can move up and down.",
              "exemplo": "Roll up the side windows when driving fast on the highway."
            },
            {
              "id": "part-roof",
              "vista": "exterior",
              "us": "Roof",
              "uk": null,
              "pt": "Teto do carro",
              "definicao": "The top outer structure that covers the passenger cabin.",
              "exemplo": "They strapped the luggage securely to the roof of the SUV."
            },
            {
              "id": "part-trunk",
              "vista": "exterior",
              "us": "Trunk",
              "uk": "Boot",
              "pt": "Porta-malas",
              "definicao": "The closed storage space at the back of a car for bags and groceries.",
              "exemplo": "Put the heavy suitcases in the trunk before we leave."
            },
            {
              "id": "part-taillight",
              "vista": "exterior",
              "us": "Taillight",
              "uk": "Rear Light",
              "pt": "Lanterna traseira",
              "definicao": "The red lights at the back of a car that show when you are braking or turning.",
              "exemplo": "The red taillights warned us that traffic ahead was stopping."
            },
            {
              "id": "part-license-plate",
              "vista": "exterior",
              "us": "License Plate",
              "uk": "Number Plate",
              "pt": "Placa do veículo",
              "definicao": "The official metal sign with letters and numbers that identifies a vehicle.",
              "exemplo": "Speed cameras take a photo of your license plate if you drive too fast."
            },
            {
              "id": "part-rearview-mirror",
              "vista": "interior",
              "us": "Rearview Mirror",
              "uk": null,
              "pt": "Retrovisor interno",
              "definicao": "The mirror inside the top of the windshield that lets you see behind the car.",
              "exemplo": "Adjust the rearview mirror before you start the engine."
            },
            {
              "id": "part-windshield-interior",
              "vista": "interior",
              "us": "Windshield View",
              "uk": "Windscreen View",
              "pt": "Visão do para-brisa",
              "definicao": "The driver’s clear forward view of the road ahead through the front glass.",
              "exemplo": "Never put objects on the dashboard which block your windshield view."
            },
            {
              "id": "part-steering-wheel",
              "vista": "interior",
              "us": "Steering Wheel & Horn",
              "uk": null,
              "pt": "Volante e buzina",
              "definicao": "The round wheel you turn to control the direction of the car, with a horn in the center.",
              "exemplo": "Keep both hands on the steering wheel in heavy traffic."
            },
            {
              "id": "part-dashboard",
              "vista": "interior",
              "us": "Dashboard & Air Vents",
              "uk": null,
              "pt": "Painel e saídas de ar",
              "definicao": "The control panel in front of the driver with vents for cool or warm air.",
              "exemplo": "A warning light appeared on the dashboard."
            },
            {
              "id": "part-speedometer",
              "vista": "interior",
              "us": "Speedometer & Instrument Cluster",
              "uk": null,
              "pt": "Velocímetro e painel de instrumentos",
              "definicao": "The gauge that shows how fast the car is moving in kilometers or miles per hour.",
              "exemplo": "Look at the speedometer to make sure you respect the speed limit."
            },
            {
              "id": "part-gear-shift",
              "vista": "interior",
              "us": "Gear Shift",
              "uk": "Gear Stick",
              "pt": "Alavanca de câmbio",
              "definicao": "The lever used to change gears such as Park, Drive, or Reverse.",
              "exemplo": "Put the gear shift in Park before turning off the car."
            },
            {
              "id": "part-handbrake",
              "vista": "interior",
              "us": "Handbrake / Parking Brake",
              "uk": null,
              "pt": "Freio de mão / estacionamento",
              "definicao": "The lever or button that keeps the car from rolling when parked.",
              "exemplo": "Always pull up the handbrake when you park on a hill."
            },
            {
              "id": "part-seatbelt",
              "vista": "interior",
              "us": "Seatbelt",
              "uk": "Safety Belt",
              "pt": "Cinto de segurança",
              "definicao": "The strap that holds you safely in your seat during a sudden stop.",
              "exemplo": "Everyone inside the car should fasten their seatbelt."
            },
            {
              "id": "part-accelerator",
              "vista": "interior",
              "us": "Gas Pedal",
              "uk": "Accelerator",
              "pt": "Pedal do acelerador",
              "definicao": "The pedal on the right that you press with your foot to make the car go faster.",
              "exemplo": "Press the gas pedal gently when the traffic light turns green."
            },
            {
              "id": "part-brake-pedal",
              "vista": "interior",
              "us": "Brake Pedal",
              "uk": null,
              "pt": "Pedal de freio",
              "definicao": "The pedal in the middle or left that slows down and stops the car.",
              "exemplo": "Step on the brake pedal immediately when you see a red light."
            }
          ],
          "rotulos": {
            "vistaItem": {
              "exterior": "Exterior Part",
              "interior": "Interior Cockpit"
            },
            "us": "Main / US Term",
            "uk": "British (UK) Variant",
            "definicao": "Simple Definition (A2)",
            "contexto": "In Context",
            "normal": "0.9x",
            "devagar": "0.62x"
          }
        }
      ]
    },
    {
      "id": "city-map",
      "modulo": "Module 4: Vocabulary",
      "rotulo": "4.2. City Map",
      "blocos": [
        {
          "tipo": "explorador-visual",
          "cabecalho": {
            "etiqueta": "Module 4 • Urban & Highway Infrastructure",
            "titulo": "4.2. City Map",
            "texto": "Explore roads, crossings, and highway structures. Click on any zone in the map or use the pills below."
          },
          "vistas": [
            {
              "id": "mapa",
              "rotulo": "Road & City Feature",
              "svg": "<svg id=\"city-roads-svg\" viewBox=\"0 0 850 480\" class=\"w-full h-auto select-none\">\n                  <!-- Base Green Park / Urban Blocks -->\n                  <rect x=\"0\" y=\"0\" width=\"850\" height=\"480\" fill=\"#DCFCE7\" />\n                  <!-- City Blocks -->\n                  <rect x=\"20\" y=\"135\" width=\"230\" height=\"145\" rx=\"14\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"1.5\" />\n                  <rect x=\"330\" y=\"135\" width=\"210\" height=\"145\" rx=\"14\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"1.5\" />\n                  <rect x=\"620\" y=\"135\" width=\"210\" height=\"145\" rx=\"14\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"1.5\" />\n                  <rect x=\"20\" y=\"345\" width=\"230\" height=\"120\" rx=\"14\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"1.5\" />\n                  <rect x=\"330\" y=\"345\" width=\"210\" height=\"120\" rx=\"14\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"1.5\" />\n                  <rect x=\"620\" y=\"345\" width=\"210\" height=\"120\" rx=\"14\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"1.5\" />\n\n                  <!-- Decorative Buildings & River -->\n                  <rect x=\"650\" y=\"155\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#DBEAFE\" stroke=\"#64748B\" stroke-width=\"1.5\" />\n                  <rect x=\"45\" y=\"155\" width=\"80\" height=\"55\" rx=\"6\" fill=\"#CBD5E1\" stroke=\"#475569\" stroke-width=\"1.5\" />\n                  <rect x=\"355\" y=\"365\" width=\"90\" height=\"55\" rx=\"6\" fill=\"#CBD5E1\" stroke=\"#475569\" stroke-width=\"1.5\" />\n\n                  <!-- 1. HIGHWAY / FREEWAY / MOTORWAY (Top Horizontal Corridor) -->\n                  <g id=\"road-highway\" class=\"road-part\" data-road-key=\"road-highway\">\n                    <rect x=\"0\" y=\"28\" width=\"850\" height=\"64\" fill=\"#1E293B\" stroke=\"#0F172A\" stroke-width=\"2\" />\n                    <line x1=\"0\" y1=\"60\" x2=\"850\" y2=\"60\" stroke=\"#F59E0B\" stroke-width=\"3\" />\n                    <line x1=\"0\" y1=\"44\" x2=\"850\" y2=\"44\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-dasharray=\"14 10\" />\n                    <line x1=\"0\" y1=\"76\" x2=\"850\" y2=\"76\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-dasharray=\"14 10\" />\n                  </g>\n\n                  <!-- 12. TOLL BOOTH (Right side of Highway) -->\n                  <g id=\"road-toll-booth\" class=\"road-part\" data-road-key=\"road-toll-booth\">\n                    <rect x=\"705\" y=\"22\" width=\"38\" height=\"76\" rx=\"6\" fill=\"#F59E0B\" stroke=\"#1E293B\" stroke-width=\"2.2\" />\n                    <rect x=\"712\" y=\"34\" width=\"24\" height=\"14\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.5\" />\n                    <rect x=\"712\" y=\"72\" width=\"24\" height=\"14\" rx=\"2\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.5\" />\n                    <rect x=\"692\" y=\"14\" width=\"64\" height=\"92\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- 5. AVENUE / BOULEVARD (Main Horizontal Mid Road) -->\n                  <g id=\"road-avenue\" class=\"road-part\" data-road-key=\"road-avenue\">\n                    <rect x=\"0\" y=\"290\" width=\"850\" height=\"46\" fill=\"#475569\" stroke=\"#1E293B\" stroke-width=\"2\" />\n                    <line x1=\"0\" y1=\"313\" x2=\"850\" y2=\"313\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-dasharray=\"12 10\" />\n                  </g>\n\n                  <!-- 6. ONE-WAY STREET (Left Vertical Street) -->\n                  <g id=\"road-one-way\" class=\"road-part\" data-road-key=\"road-one-way\">\n                    <rect x=\"268\" y=\"92\" width=\"44\" height=\"388\" fill=\"#475569\" stroke=\"#1E293B\" stroke-width=\"2\" />\n                    <!-- One-Way Arrows -->\n                    <path d=\"M290 250 L290 215 M282 225 L290 215 L298 225\" stroke=\"#FFFFFF\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" />\n                    <path d=\"M290 420 L290 385 M282 395 L290 385 L298 395\" stroke=\"#FFFFFF\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" />\n                  </g>\n\n                  <!-- 2. OVERPASS / FLYOVER (Bridge crossing over Highway at x=264) -->\n                  <g id=\"road-overpass\" class=\"road-part\" data-road-key=\"road-overpass\">\n                    <rect x=\"262\" y=\"16\" width=\"56\" height=\"88\" rx=\"6\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                    <line x1=\"290\" y1=\"22\" x2=\"290\" y2=\"98\" stroke=\"#F59E0B\" stroke-width=\"2.5\" stroke-dasharray=\"8 6\" />\n                    <rect x=\"252\" y=\"10\" width=\"76\" height=\"100\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- Vertical Right Street leading to Roundabout -->\n                  <rect x=\"558\" y=\"92\" width=\"44\" height=\"388\" fill=\"#475569\" stroke=\"#1E293B\" stroke-width=\"2\" pointer-events=\"none\" />\n\n                  <!-- 4. INTERSECTION / CROSSROADS (Left Cross at 290, 313) -->\n                  <g id=\"road-intersection\" class=\"road-part\" data-road-key=\"road-intersection\">\n                    <rect x=\"264\" y=\"286\" width=\"52\" height=\"54\" fill=\"#334155\" stroke=\"#1E293B\" stroke-width=\"2\" />\n                    <circle cx=\"290\" cy=\"313\" r=\"6\" fill=\"#F59E0B\" />\n                  </g>\n\n                  <!-- 9. CROSSWALK / ZEBRA CROSSING (Next to Intersection) -->\n                  <g id=\"road-crosswalk\" class=\"road-part\" data-road-key=\"road-crosswalk\">\n                    <rect x=\"228\" y=\"292\" width=\"28\" height=\"42\" fill=\"#334155\" />\n                    <line x1=\"232\" y1=\"297\" x2=\"252\" y2=\"297\" stroke=\"#FFFFFF\" stroke-width=\"4\" />\n                    <line x1=\"232\" y1=\"305\" x2=\"252\" y2=\"305\" stroke=\"#FFFFFF\" stroke-width=\"4\" />\n                    <line x1=\"232\" y1=\"313\" x2=\"252\" y2=\"313\" stroke=\"#FFFFFF\" stroke-width=\"4\" />\n                    <line x1=\"232\" y1=\"321\" x2=\"252\" y2=\"321\" stroke=\"#FFFFFF\" stroke-width=\"4\" />\n                    <line x1=\"232\" y1=\"329\" x2=\"252\" y2=\"329\" stroke=\"#FFFFFF\" stroke-width=\"4\" />\n                    <rect x=\"218\" y=\"282\" width=\"48\" height=\"62\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- 3. ROUNDABOUT / TRAFFIC CIRCLE (Right Cross at 580, 313) -->\n                  <g id=\"road-roundabout\" class=\"road-part\" data-road-key=\"road-roundabout\">\n                    <circle cx=\"580\" cy=\"313\" r=\"46\" fill=\"#475569\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                    <circle cx=\"580\" cy=\"313\" r=\"20\" fill=\"#DCFCE7\" stroke=\"#1E293B\" stroke-width=\"2.5\" />\n                  </g>\n\n                  <!-- 7. DEAD-END STREET / CUL-DE-SAC (In middle block) -->\n                  <g id=\"road-dead-end\" class=\"road-part\" data-road-key=\"road-dead-end\">\n                    <path d=\"M312 195 L425 195 A 22 22 0 1 1 425 225 L312 225 Z\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2\" />\n                    <line x1=\"447\" y1=\"192\" x2=\"447\" y2=\"228\" stroke=\"#EF4444\" stroke-width=\"4\" />\n                  </g>\n\n                  <!-- 8. ALLEY / ALLEYWAY (Narrow passage in bottom-left block) -->\n                  <g id=\"road-alley\" class=\"road-part\" data-road-key=\"road-alley\">\n                    <rect x=\"145\" y=\"345\" width=\"22\" height=\"120\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"1.8\" />\n                    <rect x=\"135\" y=\"345\" width=\"42\" height=\"120\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- 10. SIDEWALK / PAVEMENT (Along bottom of Avenue) -->\n                  <g id=\"road-sidewalk\" class=\"road-part\" data-road-key=\"road-sidewalk\">\n                    <rect x=\"20\" y=\"336\" width=\"242\" height=\"12\" rx=\"3\" fill=\"#CBD5E1\" stroke=\"#1E293B\" stroke-width=\"1.8\" />\n                    <rect x=\"15\" y=\"328\" width=\"252\" height=\"28\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n\n                  <!-- 11. BIKE LANE / CYCLE LANE (Green/Cyan strip along Avenue) -->\n                  <g id=\"road-bike-lane\" class=\"road-part\" data-road-key=\"road-bike-lane\">\n                    <rect x=\"325\" y=\"280\" width=\"205\" height=\"10\" rx=\"2\" fill=\"#19B7CC\" stroke=\"#1E293B\" stroke-width=\"1.8\" />\n                    <rect x=\"320\" y=\"270\" width=\"215\" height=\"28\" fill=\"transparent\" class=\"hitbox\" />\n                  </g>\n                </svg>",
              "rotuloSvg": "City map with roads and crossings"
            }
          ],
          "itens": [
            {
              "id": "road-highway",
              "us": "Highway / Freeway",
              "uk": "Motorway",
              "pt": "Rodovia / Autoestrada",
              "definicao": "A wide, fast road with multiple lanes connecting cities and towns.",
              "exemplo": "Drivers should respect the speed limit on the highway."
            },
            {
              "id": "road-overpass",
              "us": "Overpass",
              "uk": "Flyover",
              "pt": "Viaduto / Passagem elevada",
              "definicao": "A bridge that carries one road over another road or railway.",
              "exemplo": "Take the overpass which crosses above the busy highway."
            },
            {
              "id": "road-roundabout",
              "us": "Traffic Circle",
              "uk": "Roundabout",
              "pt": "Rotatória",
              "definicao": "A circular road junction where traffic moves around a central island.",
              "exemplo": "Slow down and yield to cars already inside the roundabout."
            },
            {
              "id": "road-intersection",
              "us": "Intersection",
              "uk": "Crossroads",
              "pt": "Cruzamento",
              "definicao": "The place where two or more streets cross each other.",
              "exemplo": "Never block the intersection during heavy gridlock."
            },
            {
              "id": "road-avenue",
              "us": "Avenue / Boulevard",
              "uk": null,
              "pt": "Avenida",
              "definicao": "A wide main street in a city, often with trees or shops along the sides.",
              "exemplo": "The main avenue gets very crowded during morning rush hour."
            },
            {
              "id": "road-one-way",
              "us": "One-Way Street",
              "uk": null,
              "pt": "Rua de mão única",
              "definicao": "A street where vehicles can legally drive in only one direction.",
              "exemplo": "Look at the arrow sign so you do not enter a one-way street."
            },
            {
              "id": "road-dead-end",
              "us": "Dead-End Street / Cul-de-sac",
              "uk": null,
              "pt": "Rua sem saída",
              "definicao": "A street that is closed at one end so cars cannot drive through.",
              "exemplo": "We had to turn around because we drove into a dead-end street."
            },
            {
              "id": "road-alley",
              "us": "Alley / Alleyway",
              "uk": null,
              "pt": "Beco / Viela",
              "definicao": "A narrow passage between or behind buildings in a city.",
              "exemplo": "Delivery vans sometimes park in the alley behind the store."
            },
            {
              "id": "road-crosswalk",
              "us": "Crosswalk",
              "uk": "Zebra Crossing",
              "pt": "Faixa de pedestres",
              "definicao": "Painted white stripes on the road where pedestrians can cross safely.",
              "exemplo": "Drivers must stop for pedestrians at the crosswalk."
            },
            {
              "id": "road-sidewalk",
              "us": "Sidewalk",
              "uk": "Pavement",
              "pt": "Calçada / Passeio",
              "definicao": "The paved path next to a road where people walk.",
              "exemplo": "Motorbikes should never ride on the sidewalk."
            },
            {
              "id": "road-bike-lane",
              "us": "Bike Lane",
              "uk": "Cycle Lane",
              "pt": "Ciclovia / Ciclofaixa",
              "definicao": "A special lane on the road marked only for bicycles.",
              "exemplo": "More people ride bicycles when a city has safe bike lanes."
            },
            {
              "id": "road-toll-booth",
              "us": "Toll Booth / Toll Plaza",
              "uk": null,
              "pt": "Praça de pedágio / Cabine de pedágio",
              "definicao": "A small station on a highway where drivers pay a fee to use the road.",
              "exemplo": "Long queues often form near the toll booth on holiday weekends."
            }
          ],
          "rotulos": {
            "us": "Main / US Term",
            "uk": "British (UK) Variant",
            "definicao": "Simple Definition (A2)",
            "contexto": "In Context",
            "normal": "0.9x",
            "devagar": "0.62x"
          }
        }
      ]
    },
    {
      "id": "traffic-signs",
      "modulo": "Module 4: Vocabulary",
      "rotulo": "4.3. Traffic Signs",
      "blocos": [
        {
          "tipo": "placas-transito",
          "cabecalho": {
            "etiqueta": "Module 4 • Road Safety & Regulations",
            "titulo": "4.3. Traffic Signs",
            "texto": "Explore 12 essential road signs or test your driver reflexes in the Reaction Test!"
          },
          "placas": [
            {
              "id": "sign-stop",
              "us": "Stop Sign",
              "uk": null,
              "pt": "Placa de Pare",
              "categoria": "Regulatory",
              "definicao": "A red eight-sided sign that tells drivers to stop the car completely.",
              "acao": "You must stop completely at the white line and look both ways.",
              "svg": "<svg viewBox=\"0 0 100 100\" class=\"w-full h-full\"><polygon points=\"30,6 70,6 94,30 94,70 70,94 30,94 6,70 6,30\" fill=\"#DC2626\" stroke=\"#FFFFFF\" stroke-width=\"4\"/><rect x=\"24\" y=\"45\" width=\"52\" height=\"10\" rx=\"3\" fill=\"#FFFFFF\"/></svg>"
            },
            {
              "id": "sign-yield",
              "us": "Yield Sign",
              "uk": "Give Way",
              "pt": "Dê a Preferência",
              "categoria": "Regulatory",
              "definicao": "An upside-down triangle telling drivers to slow down and let other cars pass first.",
              "acao": "Slow down and let traffic on the main road pass before you enter.",
              "svg": "<svg viewBox=\"0 0 100 100\" class=\"w-full h-full\"><polygon points=\"8,14 92,14 50,90\" fill=\"#FFFFFF\" stroke=\"#DC2626\" stroke-width=\"11\" stroke-linejoin=\"round\"/></svg>"
            },
            {
              "id": "sign-speed-limit",
              "us": "Speed Limit",
              "uk": null,
              "pt": "Limite de Velocidade",
              "categoria": "Regulatory",
              "definicao": "A circular sign showing the maximum legal speed on that road.",
              "acao": "Check your speedometer and never drive faster than the limit.",
              "svg": "<svg viewBox=\"0 0 100 100\" class=\"w-full h-full\"><circle cx=\"50\" cy=\"50\" r=\"42\" fill=\"#FFFFFF\" stroke=\"#DC2626\" stroke-width=\"10\"/><path d=\"M30 62 A 22 22 0 1 1 70 62\" fill=\"none\" stroke=\"#1E293B\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"56\" x2=\"64\" y2=\"38\" stroke=\"#DC2626\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"56\" r=\"5\" fill=\"#1E293B\"/></svg>"
            },
            {
              "id": "sign-no-entry",
              "us": "Do Not Enter",
              "uk": "No Entry",
              "pt": "Proibido Entrar / Contramão",
              "categoria": "Regulatory",
              "definicao": "A red circle with a white horizontal bar showing that vehicles cannot enter.",
              "acao": "Do not drive into this street; traffic is coming toward you.",
              "svg": "<svg viewBox=\"0 0 100 100\" class=\"w-full h-full\"><circle cx=\"50\" cy=\"50\" r=\"43\" fill=\"#DC2626\" stroke=\"#1E293B\" stroke-width=\"2\"/><rect x=\"20\" y=\"42\" width=\"60\" height=\"16\" rx=\"3\" fill=\"#FFFFFF\"/></svg>"
            },
            {
              "id": "sign-no-u-turn",
              "us": "No U-Turn",
              "uk": null,
              "pt": "Proibido Retornar",
              "categoria": "Regulatory",
              "definicao": "A sign showing that drivers cannot turn around in the opposite direction.",
              "acao": "Keep driving forward and find a safe intersection to turn around.",
              "svg": "<svg viewBox=\"0 0 100 100\" class=\"w-full h-full\"><circle cx=\"50\" cy=\"50\" r=\"42\" fill=\"#FFFFFF\" stroke=\"#DC2626\" stroke-width=\"9\"/><path d=\"M62 72 L62 44 A 12 12 0 0 0 38 44 L38 66\" fill=\"none\" stroke=\"#1E293B\" stroke-width=\"7\" stroke-linecap=\"round\"/><polyline points=\"30,58 38,68 46,58\" fill=\"none\" stroke=\"#1E293B\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"22\" y1=\"22\" x2=\"78\" y2=\"78\" stroke=\"#DC2626\" stroke-width=\"8\"/></svg>"
            },
            {
              "id": "sign-no-parking",
              "us": "No Parking",
              "uk": null,
              "pt": "Proibido Estacionar",
              "categoria": "Regulatory",
              "definicao": "A blue and red circular sign meaning you cannot leave your car parked there.",
              "acao": "Find a legal parking lot or garage instead of stopping here.",
              "svg": "<svg viewBox=\"0 0 100 100\" class=\"w-full h-full\"><circle cx=\"50\" cy=\"50\" r=\"42\" fill=\"#2563EB\" stroke=\"#DC2626\" stroke-width=\"10\"/><line x1=\"22\" y1=\"22\" x2=\"78\" y2=\"78\" stroke=\"#DC2626\" stroke-width=\"9\"/></svg>"
            },
            {
              "id": "sign-pedestrian",
              "us": "Pedestrian Crossing / Crosswalk",
              "uk": "Zebra Crossing",
              "pt": "Passagem de Pedestres",
              "categoria": "Warning",
              "definicao": "A warning sign alerting drivers that people walk across the road ahead.",
              "acao": "Slow down and be ready to stop for people crossing the street.",
              "svg": "<svg viewBox=\"0 0 100 100\" class=\"w-full h-full\"><polygon points=\"50,8 93,86 7,86\" fill=\"#FBBF24\" stroke=\"#DC2626\" stroke-width=\"8\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"36\" r=\"6\" fill=\"#1E293B\"/><path d=\"M50 44 L44 62 L36 76 M50 44 L58 60 L64 76 M40 52 L60 50\" stroke=\"#1E293B\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\"/></svg>"
            },
            {
              "id": "sign-school-zone",
              "us": "School Zone",
              "uk": null,
              "pt": "Área Escolar",
              "categoria": "Warning",
              "definicao": "A sign near a school warning drivers that children may be crossing.",
              "acao": "Drive slowly and watch carefully for children near the sidewalk.",
              "svg": "<svg viewBox=\"0 0 100 100\" class=\"w-full h-full\"><polygon points=\"50,8 92,38 78,90 22,90 8,38\" fill=\"#FBBF24\" stroke=\"#1E293B\" stroke-width=\"5\" stroke-linejoin=\"round\"/><circle cx=\"40\" cy=\"42\" r=\"5\" fill=\"#1E293B\"/><circle cx=\"60\" cy=\"46\" r=\"4.5\" fill=\"#1E293B\"/><path d=\"M40 48 L36 74 M40 48 L46 74 M60 51 L56 74 M60 51 L65 74\" stroke=\"#1E293B\" stroke-width=\"4.5\" stroke-linecap=\"round\"/></svg>"
            },
            {
              "id": "sign-slippery",
              "us": "Slippery When Wet",
              "uk": null,
              "pt": "Pista Escorregadia",
              "categoria": "Warning",
              "definicao": "A warning sign showing a car skidding because the road can be slippery in rain.",
              "acao": "Reduce your speed and keep extra distance from the car in front.",
              "svg": "<svg viewBox=\"0 0 100 100\" class=\"w-full h-full\"><polygon points=\"50,8 93,86 7,86\" fill=\"#FBBF24\" stroke=\"#DC2626\" stroke-width=\"8\" stroke-linejoin=\"round\"/><rect x=\"34\" y=\"34\" width=\"32\" height=\"16\" rx=\"4\" fill=\"#1E293B\"/><path d=\"M36 56 Q30 66 42 74 M64 56 Q70 66 58 74\" stroke=\"#1E293B\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/></svg>"
            },
            {
              "id": "sign-roundabout",
              "us": "Traffic Circle Ahead",
              "uk": "Roundabout Ahead",
              "pt": "Rotatória à Frente",
              "categoria": "Mandatory / Info",
              "definicao": "A circular sign showing arrows moving in a circle for an upcoming roundabout.",
              "acao": "Slow down as you approach the circle and yield to traffic inside.",
              "svg": "<svg viewBox=\"0 0 100 100\" class=\"w-full h-full\"><circle cx=\"50\" cy=\"50\" r=\"43\" fill=\"#2563EB\" stroke=\"#1E293B\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"7\" stroke-dasharray=\"28 16\"/><polyline points=\"46,20 56,28 45,35\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"
            },
            {
              "id": "sign-roadwork",
              "us": "Road Work Ahead",
              "uk": "Roadworks",
              "pt": "Obras na Pista",
              "categoria": "Warning",
              "definicao": "A warning sign showing a worker digging because the road is being repaired.",
              "acao": "Slow down and watch for workers, cones, and narrow lanes.",
              "svg": "<svg viewBox=\"0 0 100 100\" class=\"w-full h-full\"><polygon points=\"50,8 93,86 7,86\" fill=\"#F59E0B\" stroke=\"#1E293B\" stroke-width=\"5\" stroke-linejoin=\"round\"/><circle cx=\"44\" cy=\"40\" r=\"5\" fill=\"#1E293B\"/><path d=\"M44 46 L40 68 M44 48 L58 60 L66 74\" stroke=\"#1E293B\" stroke-width=\"4.5\" stroke-linecap=\"round\" fill=\"none\"/><polygon points=\"58,76 74,76 66,64\" fill=\"#1E293B\"/></svg>"
            },
            {
              "id": "sign-one-way",
              "us": "One-Way Street",
              "uk": null,
              "pt": "Sentido Único / Mão Única",
              "categoria": "Mandatory / Info",
              "definicao": "A blue sign with a white arrow showing the only direction cars may travel.",
              "acao": "Drive only in the direction shown by the white arrow.",
              "svg": "<svg viewBox=\"0 0 100 100\" class=\"w-full h-full\"><rect x=\"10\" y=\"24\" width=\"80\" height=\"52\" rx=\"10\" fill=\"#2563EB\" stroke=\"#1E293B\" stroke-width=\"2.5\"/><line x1=\"24\" y1=\"50\" x2=\"72\" y2=\"50\" stroke=\"#FFFFFF\" stroke-width=\"8\" stroke-linecap=\"round\"/><polyline points=\"56,34 74,50 56,66\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"
            }
          ],
          "teste": [
            {
              "placa": "sign-stop",
              "situacao": "You see this red sign at a corner. What do you do?",
              "opcoes": [
                "Stop the car completely.",
                "Drive faster.",
                "Park your car here."
              ],
              "correta": 0,
              "explicacao": "A Stop Sign means you must stop completely before moving again."
            },
            {
              "placa": "sign-slippery",
              "situacao": "The road is wet and you see this sign. What do you do?",
              "opcoes": [
                "Speed up quickly.",
                "Slow down and drive carefully.",
                "Make a U-turn."
              ],
              "correta": 1,
              "explicacao": "Slippery When Wet warns you to slow down so the car does not slide."
            },
            {
              "placa": "sign-no-entry",
              "situacao": "You want to turn into a street, but you see this sign. What do you do?",
              "opcoes": [
                "Enter the street fast.",
                "Do not enter this street.",
                "Honk your horn."
              ],
              "correta": 1,
              "explicacao": "Do Not Enter (No Entry) means traffic is coming from the other way."
            },
            {
              "placa": "sign-pedestrian",
              "situacao": "People are waiting near this sign. What do you do?",
              "opcoes": [
                "Stop and let people cross.",
                "Drive past without stopping.",
                "Turn on high lights."
              ],
              "correta": 0,
              "explicacao": "Pedestrian Crossing means drivers must yield to people walking across."
            },
            {
              "placa": "sign-yield",
              "situacao": "You see this triangle sign before a main road. What do you do?",
              "opcoes": [
                "Let other cars go first.",
                "Never slow down.",
                "Close your eyes."
              ],
              "correta": 0,
              "explicacao": "Yield (Give Way) means other drivers have the right of way."
            },
            {
              "placa": "sign-school-zone",
              "situacao": "It is 7:30 AM and you see this sign. What do you do?",
              "opcoes": [
                "Drive very slowly and watch for kids.",
                "Pass all cars quickly.",
                "Look at your phone."
              ],
              "correta": 0,
              "explicacao": "School Zone warns drivers that children are walking near the street."
            },
            {
              "placa": "sign-no-u-turn",
              "situacao": "You missed your street and see this sign. What do you do?",
              "opcoes": [
                "Turn around right here.",
                "Keep going straight to the next block.",
                "Stop in the middle of the road."
              ],
              "correta": 1,
              "explicacao": "No U-Turn means turning around here is illegal and dangerous."
            },
            {
              "placa": "sign-roadwork",
              "situacao": "You see this orange sign ahead. What do you do?",
              "opcoes": [
                "Slow down and watch for workers.",
                "Accelerate to the maximum speed.",
                "Drive on the sidewalk."
              ],
              "correta": 0,
              "explicacao": "Road Work Ahead alerts you that workers are repairing the road."
            }
          ],
          "rotulos": {
            "modoExplorar": "Mode 1: Explore Signs",
            "modoTeste": "Mode 2: Reaction Test",
            "us": "Main / US Sign",
            "uk": "British (UK) Term",
            "definicao": "Simple Definition (A2)",
            "acao": "Driver Action",
            "normal": "0.9x",
            "devagar": "0.62x",
            "questaoDe": "Sign {n} of {total}",
            "pontos": "Score:",
            "situacao": "Driver Situation",
            "fimTitulo": "Reaction Test Complete!",
            "fimPontos": "Final Score:",
            "fimTexto": "Great job practicing traffic signs and safe driving decisions!",
            "recomecar": "Try Again"
          }
        }
      ]
    },
    {
      "id": "vehicles",
      "modulo": "Module 4: Vocabulary",
      "rotulo": "4.4. Vehicles & Road Action",
      "blocos": [
        {
          "tipo": "veiculos-estrada",
          "cabecalho": {
            "etiqueta": "Module 4 • Fleet & Driving Actions",
            "titulo": "4.4. Vehicles & Road Action",
            "texto": "Inspect 12 vehicles from the BBC podcast and practice real-life driving actions."
          },
          "veiculos": [
            {
              "id": "veh-sedan",
              "us": "Sedan",
              "uk": "Saloon",
              "pt": "Carro sedã / Carro de passeio",
              "categoria": "everyday",
              "rotuloCategoria": "Everyday & Commute",
              "podcast": false,
              "definicao": "A standard four-door passenger car with a separate trunk in the back.",
              "exemplo": "Many commuters drive a sedan to work every morning.",
              "svg": "<svg viewBox=\"0 0 140 70\" class=\"w-full h-full\"><path d=\"M16 44 L24 34 L44 22 L92 22 L112 34 L126 38 L126 50 L14 50 Z\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2\"/><polygon points=\"46,25 68,25 68,35 34,35\" fill=\"#DBEAFE\" stroke=\"#1E293B\" stroke-width=\"1.5\"/><polygon points=\"72,25 90,25 104,35 72,35\" fill=\"#DBEAFE\" stroke=\"#1E293B\" stroke-width=\"1.5\"/><circle cx=\"36\" cy=\"50\" r=\"10\" fill=\"#1E293B\"/><circle cx=\"36\" cy=\"50\" r=\"5\" fill=\"#CBD5E1\"/><circle cx=\"104\" cy=\"50\" r=\"10\" fill=\"#1E293B\"/><circle cx=\"104\" cy=\"50\" r=\"5\" fill=\"#CBD5E1\"/></svg>"
            },
            {
              "id": "veh-suv",
              "us": "SUV (Sport Utility Vehicle)",
              "uk": null,
              "pt": "SUV / Utilitário esportivo",
              "categoria": "everyday",
              "rotuloCategoria": "Everyday & Commute",
              "podcast": false,
              "definicao": "A large, tall passenger vehicle with plenty of space for families and luggage.",
              "exemplo": "An SUV is comfortable for long highway trips with the family.",
              "svg": "<svg viewBox=\"0 0 140 70\" class=\"w-full h-full\"><path d=\"M14 48 L18 32 L38 18 L114 18 L122 34 L124 48 Z\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2\"/><rect x=\"42\" y=\"22\" width=\"28\" height=\"13\" rx=\"2\" fill=\"#DBEAFE\" stroke=\"#1E293B\" stroke-width=\"1.5\"/><rect x=\"74\" y=\"22\" width=\"34\" height=\"13\" rx=\"2\" fill=\"#DBEAFE\" stroke=\"#1E293B\" stroke-width=\"1.5\"/><circle cx=\"36\" cy=\"50\" r=\"11\" fill=\"#1E293B\"/><circle cx=\"36\" cy=\"50\" r=\"5\" fill=\"#CBD5E1\"/><circle cx=\"104\" cy=\"50\" r=\"11\" fill=\"#1E293B\"/><circle cx=\"104\" cy=\"50\" r=\"5\" fill=\"#CBD5E1\"/></svg>"
            },
            {
              "id": "veh-pickup",
              "us": "Pickup Truck",
              "uk": null,
              "pt": "Caminhonete / Picape",
              "categoria": "heavy",
              "rotuloCategoria": "Heavy & Commercial",
              "podcast": false,
              "definicao": "A light truck with an open cargo area in the back for carrying equipment.",
              "exemplo": "He loaded the tools into the back of his pickup truck.",
              "svg": "<svg viewBox=\"0 0 140 70\" class=\"w-full h-full\"><path d=\"M14 48 L18 34 L36 20 L68 20 L68 34 L124 34 L124 48 Z\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2\"/><rect x=\"40\" y=\"23\" width=\"24\" height=\"12\" rx=\"2\" fill=\"#DBEAFE\" stroke=\"#1E293B\" stroke-width=\"1.5\"/><circle cx=\"36\" cy=\"50\" r=\"11\" fill=\"#1E293B\"/><circle cx=\"36\" cy=\"50\" r=\"5\" fill=\"#CBD5E1\"/><circle cx=\"104\" cy=\"50\" r=\"11\" fill=\"#1E293B\"/><circle cx=\"104\" cy=\"50\" r=\"5\" fill=\"#CBD5E1\"/></svg>"
            },
            {
              "id": "veh-lorry",
              "us": "Semi-Truck",
              "uk": "Lorry",
              "pt": "Caminhão / Carreta",
              "categoria": "heavy",
              "rotuloCategoria": "Heavy & Commercial",
              "podcast": true,
              "definicao": "A very large motor vehicle used to transport heavy goods over long distances.",
              "exemplo": "Cars, lorries, and buses often get stuck in long queues on the road.",
              "svg": "<svg viewBox=\"0 0 140 70\" class=\"w-full h-full\"><rect x=\"48\" y=\"14\" width=\"80\" height=\"34\" rx=\"3\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2\"/><path d=\"M14 48 L14 30 L26 20 L44 20 L44 48 Z\" fill=\"#F59E0B\" stroke=\"#1E293B\" stroke-width=\"2\"/><rect x=\"24\" y=\"24\" width=\"16\" height=\"12\" fill=\"#DBEAFE\" stroke=\"#1E293B\" stroke-width=\"1.5\"/><circle cx=\"28\" cy=\"50\" r=\"9\" fill=\"#1E293B\"/><circle cx=\"64\" cy=\"50\" r=\"9\" fill=\"#1E293B\"/><circle cx=\"110\" cy=\"50\" r=\"9\" fill=\"#1E293B\"/></svg>"
            },
            {
              "id": "veh-van",
              "us": "Delivery Van",
              "uk": null,
              "pt": "Van de entregas / Furgão",
              "categoria": "heavy",
              "rotuloCategoria": "Heavy & Commercial",
              "podcast": false,
              "definicao": "A medium-sized covered vehicle used to deliver packages around the city.",
              "exemplo": "The delivery van stopped briefly to drop off packages.",
              "svg": "<svg viewBox=\"0 0 140 70\" class=\"w-full h-full\"><path d=\"M16 48 L22 22 L120 22 L120 48 Z\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"2\"/><polygon points=\"26,25 46,25 46,36 22,36\" fill=\"#DBEAFE\" stroke=\"#1E293B\" stroke-width=\"1.5\"/><rect x=\"54\" y=\"29\" width=\"54\" height=\"8\" rx=\"2\" fill=\"#3B82F6\"/><circle cx=\"36\" cy=\"50\" r=\"10\" fill=\"#1E293B\"/><circle cx=\"102\" cy=\"50\" r=\"10\" fill=\"#1E293B\"/></svg>"
            },
            {
              "id": "veh-motorbike",
              "us": "Motorcycle",
              "uk": "Motorbike",
              "pt": "Motocicleta / Moto",
              "categoria": "everyday",
              "rotuloCategoria": "Everyday & Commute",
              "podcast": true,
              "definicao": "A fast two-wheeled motor vehicle for one or two riders.",
              "exemplo": "In Mumbai, motorbikes and cars share very crowded streets.",
              "svg": "<svg viewBox=\"0 0 140 70\" class=\"w-full h-full\"><circle cx=\"36\" cy=\"48\" r=\"13\" fill=\"none\" stroke=\"#1E293B\" stroke-width=\"5\"/><circle cx=\"104\" cy=\"48\" r=\"13\" fill=\"none\" stroke=\"#1E293B\" stroke-width=\"5\"/><path d=\"M36 48 L56 32 L82 32 L104 48 M52 24 L66 32\" stroke=\"#3B82F6\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\"/></svg>"
            },
            {
              "id": "veh-rickshaw",
              "us": "Auto-Rickshaw",
              "uk": null,
              "pt": "Riquixá motorizado / Tuk-tuk",
              "categoria": "public",
              "rotuloCategoria": "Public & Emergency",
              "podcast": true,
              "definicao": "A small three-wheeled motorized taxi very common in cities in India and Asia.",
              "exemplo": "Auto-rickshaws weave through heavy traffic in Mumbai.",
              "svg": "<svg viewBox=\"0 0 140 70\" class=\"w-full h-full\"><path d=\"M34 48 L42 20 L98 20 L106 48 Z\" fill=\"#F59E0B\" stroke=\"#1E293B\" stroke-width=\"2\"/><rect x=\"48\" y=\"24\" width=\"44\" height=\"14\" rx=\"3\" fill=\"#1E293B\"/><circle cx=\"44\" cy=\"50\" r=\"9\" fill=\"#1E293B\"/><circle cx=\"96\" cy=\"50\" r=\"9\" fill=\"#1E293B\"/></svg>"
            },
            {
              "id": "veh-bus",
              "us": "City Bus / Double-Decker Bus",
              "uk": null,
              "pt": "Ônibus urbano / Ônibus de dois andares",
              "categoria": "public",
              "rotuloCategoria": "Public & Emergency",
              "podcast": true,
              "definicao": "A large public vehicle that carries many passengers along a fixed route.",
              "exemplo": "Taking the city bus helps reduce traffic jams during rush hour.",
              "svg": "<svg viewBox=\"0 0 140 70\" class=\"w-full h-full\"><rect x=\"14\" y=\"14\" width=\"112\" height=\"36\" rx=\"5\" fill=\"#DC2626\" stroke=\"#1E293B\" stroke-width=\"2\"/><rect x=\"22\" y=\"18\" width=\"96\" height=\"10\" rx=\"2\" fill=\"#DBEAFE\"/><rect x=\"22\" y=\"32\" width=\"96\" height=\"10\" rx=\"2\" fill=\"#DBEAFE\"/><circle cx=\"36\" cy=\"52\" r=\"9\" fill=\"#1E293B\"/><circle cx=\"104\" cy=\"52\" r=\"9\" fill=\"#1E293B\"/></svg>"
            },
            {
              "id": "veh-subway",
              "us": "Subway",
              "uk": "Underground / Tube",
              "pt": "Metrô",
              "categoria": "public",
              "rotuloCategoria": "Public & Emergency",
              "podcast": false,
              "definicao": "An electric train system that runs in tunnels underneath a big city.",
              "exemplo": "Taking the subway is often faster than driving in gridlock.",
              "svg": "<svg viewBox=\"0 0 140 70\" class=\"w-full h-full\"><rect x=\"14\" y=\"22\" width=\"112\" height=\"28\" rx=\"8\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2\"/><rect x=\"24\" y=\"27\" width=\"20\" height=\"12\" rx=\"2\" fill=\"#DBEAFE\"/><rect x=\"50\" y=\"27\" width=\"20\" height=\"12\" rx=\"2\" fill=\"#DBEAFE\"/><rect x=\"76\" y=\"27\" width=\"20\" height=\"12\" rx=\"2\" fill=\"#DBEAFE\"/><rect x=\"102\" y=\"27\" width=\"16\" height=\"12\" rx=\"2\" fill=\"#DBEAFE\"/><line x1=\"8\" y1=\"53\" x2=\"132\" y2=\"53\" stroke=\"#1E293B\" stroke-width=\"3\"/></svg>"
            },
            {
              "id": "veh-ambulance",
              "us": "Ambulance",
              "uk": null,
              "pt": "Ambulância",
              "categoria": "public",
              "rotuloCategoria": "Public & Emergency",
              "podcast": false,
              "definicao": "An emergency vehicle with sirens that takes sick or injured people to the hospital.",
              "exemplo": "Drivers must pull over immediately when an ambulance has its siren on.",
              "svg": "<svg viewBox=\"0 0 140 70\" class=\"w-full h-full\"><rect x=\"18\" y=\"20\" width=\"104\" height=\"30\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"2\"/><rect x=\"64\" y=\"13\" width=\"14\" height=\"7\" rx=\"2\" fill=\"#EF4444\"/><path d=\"M76 28 L76 42 M69 35 L83 35\" stroke=\"#DC2626\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"52\" r=\"9\" fill=\"#1E293B\"/><circle cx=\"102\" cy=\"52\" r=\"9\" fill=\"#1E293B\"/></svg>"
            },
            {
              "id": "veh-tow-truck",
              "us": "Tow Truck",
              "uk": "Breakdown Lorry",
              "pt": "Guincho",
              "categoria": "public",
              "rotuloCategoria": "Public & Emergency",
              "podcast": false,
              "definicao": "A special truck used to pull or carry broken-down or illegally parked cars.",
              "exemplo": "If you park in a No Parking zone, a tow truck may remove your car.",
              "svg": "<svg viewBox=\"0 0 140 70\" class=\"w-full h-full\"><path d=\"M16 48 L16 30 L30 20 L52 20 L52 48 Z\" fill=\"#F59E0B\" stroke=\"#1E293B\" stroke-width=\"2\"/><rect x=\"52\" y=\"40\" width=\"68\" height=\"8\" fill=\"#64748B\" stroke=\"#1E293B\" stroke-width=\"2\"/><line x1=\"65\" y1=\"40\" x2=\"112\" y2=\"18\" stroke=\"#1E293B\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"50\" r=\"9\" fill=\"#1E293B\"/><circle cx=\"98\" cy=\"50\" r=\"9\" fill=\"#1E293B\"/></svg>"
            },
            {
              "id": "veh-folding-car",
              "us": "Folding Micro-Car",
              "uk": null,
              "pt": "Microcarro dobrável",
              "categoria": "everyday",
              "rotuloCategoria": "Everyday & Commute",
              "podcast": true,
              "definicao": "A futuristic compact electric city car that folds up to save parking space.",
              "exemplo": "In the BBC podcast, Jennifer talks about an MIT City Car which actually folds.",
              "svg": "<svg viewBox=\"0 0 140 70\" class=\"w-full h-full\"><path d=\"M40 48 Q42 18 70 18 Q98 18 100 48 Z\" fill=\"#19B7CC\" stroke=\"#1E293B\" stroke-width=\"2.2\"/><path d=\"M50 24 Q70 22 90 24 L92 36 L48 36 Z\" fill=\"#DBEAFE\" stroke=\"#1E293B\" stroke-width=\"1.5\"/><circle cx=\"52\" cy=\"50\" r=\"9\" fill=\"#1E293B\"/><circle cx=\"88\" cy=\"50\" r=\"9\" fill=\"#1E293B\"/></svg>"
            }
          ],
          "filtros": [
            {
              "id": "all",
              "rotulo": "All Vehicles"
            },
            {
              "id": "everyday",
              "rotulo": "Everyday & Commute"
            },
            {
              "id": "heavy",
              "rotulo": "Heavy & Commercial"
            },
            {
              "id": "public",
              "rotulo": "Public & Emergency"
            },
            {
              "id": "bbc",
              "rotulo": "Heard in the BBC Podcast"
            }
          ],
          "cenarios": [
            {
              "titulo": "Scenario 1: Emergency Behind You",
              "frase": "Pull over (to the shoulder)",
              "pergunta": "An ambulance with sirens is behind you. What do you do?",
              "opcoes": [
                "Move to the right and stop.",
                "Drive faster than the ambulance.",
                "Stop in the middle of the lane."
              ],
              "correta": 0,
              "retornoEn": "Safe choice! You should pull over to the shoulder so the ambulance can pass.",
              "retornoPt": "Escolha segura! Você deve encostar no acostamento para a ambulância passar.",
              "exemplo": "Drivers must pull over when they hear a siren behind them.",
              "cena": {
                "neutro": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"25\" width=\"400\" height=\"80\" fill=\"#334155\"/>\n            <line x1=\"0\" y1=\"65\" x2=\"400\" y2=\"65\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-dasharray=\"12 10\"/>\n            <line x1=\"0\" y1=\"95\" x2=\"400\" y2=\"95\" stroke=\"#F59E0B\" stroke-width=\"2\"/>\n            <!-- Ambulance -->\n            <rect x=\"55\" y=\"40\" width=\"66\" height=\"24\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n            <rect x=\"82\" y=\"34\" width=\"12\" height=\"6\" fill=\"#EF4444\"/>\n            <!-- Player Car -->\n            <rect x=\"220\" y=\"42\" width=\"58\" height=\"22\" rx=\"5\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        ",
                "seguro": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"25\" width=\"400\" height=\"80\" fill=\"#334155\"/>\n            <line x1=\"0\" y1=\"65\" x2=\"400\" y2=\"65\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-dasharray=\"12 10\"/>\n            <line x1=\"0\" y1=\"95\" x2=\"400\" y2=\"95\" stroke=\"#F59E0B\" stroke-width=\"2\"/>\n            <!-- Ambulance -->\n            <rect x=\"55\" y=\"40\" width=\"66\" height=\"24\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n            <rect x=\"82\" y=\"34\" width=\"12\" height=\"6\" fill=\"#EF4444\"/>\n            <!-- Player Car -->\n            <rect x=\"220\" y=\"82\" width=\"58\" height=\"22\" rx=\"5\" fill=\"#5BDB1F\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        ",
                "arriscado": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"25\" width=\"400\" height=\"80\" fill=\"#334155\"/>\n            <line x1=\"0\" y1=\"65\" x2=\"400\" y2=\"65\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-dasharray=\"12 10\"/>\n            <line x1=\"0\" y1=\"95\" x2=\"400\" y2=\"95\" stroke=\"#F59E0B\" stroke-width=\"2\"/>\n            <!-- Ambulance -->\n            <rect x=\"55\" y=\"40\" width=\"66\" height=\"24\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n            <rect x=\"82\" y=\"34\" width=\"12\" height=\"6\" fill=\"#EF4444\"/>\n            <!-- Player Car -->\n            <rect x=\"220\" y=\"42\" width=\"58\" height=\"22\" rx=\"5\" fill=\"#FF1355\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        "
              }
            },
            {
              "titulo": "Scenario 2: Entering the Highway",
              "frase": "Merge (into traffic)",
              "pergunta": "You are entering a fast highway from an entrance ramp. What do you do?",
              "opcoes": [
                "Close your eyes and turn.",
                "Match the speed and merge safely.",
                "Stop at the end of the ramp."
              ],
              "correta": 1,
              "retornoEn": "Great! Look in your side mirror, signal, and merge smoothly into traffic.",
              "retornoPt": "Ótimo! Olhe no retrovisor, dê seta e entre suavemente no fluxo da rodovia.",
              "exemplo": "Check your mirrors before you merge into highway traffic.",
              "cena": {
                "neutro": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-emerald-100\">\n            <rect x=\"0\" y=\"20\" width=\"400\" height=\"55\" fill=\"#334155\"/>\n            <polygon points=\"80,115 260,75 310,75 150,115\" fill=\"#475569\"/>\n            <rect x=\"110\" y=\"35\" width=\"54\" height=\"20\" rx=\"4\" fill=\"#94A3B8\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n            <rect x=\"170\" y=\"82\" width=\"54\" height=\"20\" rx=\"4\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        ",
                "seguro": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-emerald-100\">\n            <rect x=\"0\" y=\"20\" width=\"400\" height=\"55\" fill=\"#334155\"/>\n            <polygon points=\"80,115 260,75 310,75 150,115\" fill=\"#475569\"/>\n            <rect x=\"110\" y=\"35\" width=\"54\" height=\"20\" rx=\"4\" fill=\"#94A3B8\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n            <rect x=\"235\" y=\"48\" width=\"54\" height=\"20\" rx=\"4\" fill=\"#5BDB1F\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        ",
                "arriscado": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-emerald-100\">\n            <rect x=\"0\" y=\"20\" width=\"400\" height=\"55\" fill=\"#334155\"/>\n            <polygon points=\"80,115 260,75 310,75 150,115\" fill=\"#475569\"/>\n            <rect x=\"110\" y=\"35\" width=\"54\" height=\"20\" rx=\"4\" fill=\"#94A3B8\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n            <rect x=\"170\" y=\"82\" width=\"54\" height=\"20\" rx=\"4\" fill=\"#FF1355\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        "
              }
            },
            {
              "titulo": "Scenario 3: School Zone Ahead",
              "frase": "Slow down / Speed up",
              "pergunta": "You see a School Zone sign and children walking. What do you do?",
              "opcoes": [
                "Speed up to pass quickly.",
                "Slow down and watch the crosswalk.",
                "Use your phone while driving."
              ],
              "correta": 1,
              "retornoEn": "Correct! You should slow down near schools to keep children safe.",
              "retornoPt": "Correto! Você deve reduzir a velocidade perto de escolas para proteger as crianças.",
              "exemplo": "Drivers should slow down in school zones instead of speeding up.",
              "cena": {
                "neutro": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"30\" width=\"400\" height=\"70\" fill=\"#334155\"/>\n            <rect x=\"260\" y=\"32\" width=\"24\" height=\"66\" fill=\"#FFFFFF\" opacity=\"0.85\"/>\n            <polygon points=\"60,18 82,34 74,58 46,58 38,34\" fill=\"#FBBF24\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n            <rect x=\"140\" y=\"54\" width=\"60\" height=\"22\" rx=\"5\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        ",
                "seguro": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"30\" width=\"400\" height=\"70\" fill=\"#334155\"/>\n            <rect x=\"260\" y=\"32\" width=\"24\" height=\"66\" fill=\"#FFFFFF\" opacity=\"0.85\"/>\n            <polygon points=\"60,18 82,34 74,58 46,58 38,34\" fill=\"#FBBF24\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n            <rect x=\"140\" y=\"54\" width=\"60\" height=\"22\" rx=\"5\" fill=\"#5BDB1F\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        ",
                "arriscado": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"30\" width=\"400\" height=\"70\" fill=\"#334155\"/>\n            <rect x=\"260\" y=\"32\" width=\"24\" height=\"66\" fill=\"#FFFFFF\" opacity=\"0.85\"/>\n            <polygon points=\"60,18 82,34 74,58 46,58 38,34\" fill=\"#FBBF24\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n            <rect x=\"140\" y=\"54\" width=\"60\" height=\"22\" rx=\"5\" fill=\"#FF1355\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        "
              }
            },
            {
              "titulo": "Scenario 4: Yellow Turning Red",
              "frase": "Run a red light",
              "pergunta": "The traffic light turns red just ahead of you. What do you do?",
              "opcoes": [
                "Step on the brake and stop.",
                "Accelerate and run the red light.",
                "Honk at the traffic light."
              ],
              "correta": 0,
              "retornoEn": "Smart decision! Running a red light causes serious intersection crashes.",
              "retornoPt": "Decisão inteligente! Avançar o sinal vermelho causa acidentes graves nos cruzamentos.",
              "exemplo": "You should never run a red light, even if you are in a hurry.",
              "cena": {
                "neutro": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"30\" width=\"400\" height=\"70\" fill=\"#334155\"/>\n            <line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"100\" stroke=\"#FFFFFF\" stroke-width=\"5\"/>\n            <rect x=\"275\" y=\"16\" width=\"24\" height=\"54\" rx=\"5\" fill=\"#1E293B\"/>\n            <circle cx=\"287\" cy=\"28\" r=\"6\" fill=\"#EF4444\"/>\n            <rect x=\"175\" y=\"54\" width=\"60\" height=\"22\" rx=\"5\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        ",
                "seguro": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"30\" width=\"400\" height=\"70\" fill=\"#334155\"/>\n            <line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"100\" stroke=\"#FFFFFF\" stroke-width=\"5\"/>\n            <rect x=\"275\" y=\"16\" width=\"24\" height=\"54\" rx=\"5\" fill=\"#1E293B\"/>\n            <circle cx=\"287\" cy=\"28\" r=\"6\" fill=\"#EF4444\"/>\n            <rect x=\"175\" y=\"54\" width=\"60\" height=\"22\" rx=\"5\" fill=\"#5BDB1F\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        ",
                "arriscado": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"30\" width=\"400\" height=\"70\" fill=\"#334155\"/>\n            <line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"100\" stroke=\"#FFFFFF\" stroke-width=\"5\"/>\n            <rect x=\"275\" y=\"16\" width=\"24\" height=\"54\" rx=\"5\" fill=\"#1E293B\"/>\n            <circle cx=\"287\" cy=\"28\" r=\"6\" fill=\"#EF4444\"/>\n            <rect x=\"275\" y=\"54\" width=\"60\" height=\"22\" rx=\"5\" fill=\"#FF1355\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        "
              }
            },
            {
              "titulo": "Scenario 5: Rush-Hour Gridlock",
              "frase": "Get stuck in gridlock / bumper-to-bumper traffic",
              "pergunta": "Traffic is bumper-to-bumper and the intersection ahead is full. What do you do?",
              "opcoes": [
                "Wait before the intersection.",
                "Drive into the middle and block everyone.",
                "Drive on the bike lane."
              ],
              "correta": 0,
              "retornoEn": "Yes! Wait until there is space so you do not make gridlock worse.",
              "retornoPt": "Sim! Espere até haver espaço para não piorar o bloqueio do trânsito.",
              "exemplo": "We got stuck in bumper-to-bumper gridlock during rush hour.",
              "cena": {
                "neutro": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"35\" width=\"400\" height=\"60\" fill=\"#334155\"/>\n            <rect x=\"220\" y=\"0\" width=\"70\" height=\"130\" fill=\"#475569\"/>\n            <rect x=\"305\" y=\"54\" width=\"54\" height=\"22\" rx=\"4\" fill=\"#94A3B8\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n            <rect x=\"145\" y=\"54\" width=\"58\" height=\"22\" rx=\"5\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        ",
                "seguro": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"35\" width=\"400\" height=\"60\" fill=\"#334155\"/>\n            <rect x=\"220\" y=\"0\" width=\"70\" height=\"130\" fill=\"#475569\"/>\n            <rect x=\"305\" y=\"54\" width=\"54\" height=\"22\" rx=\"4\" fill=\"#94A3B8\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n            <rect x=\"145\" y=\"54\" width=\"58\" height=\"22\" rx=\"5\" fill=\"#5BDB1F\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        ",
                "arriscado": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"35\" width=\"400\" height=\"60\" fill=\"#334155\"/>\n            <rect x=\"220\" y=\"0\" width=\"70\" height=\"130\" fill=\"#475569\"/>\n            <rect x=\"305\" y=\"54\" width=\"54\" height=\"22\" rx=\"4\" fill=\"#94A3B8\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n            <rect x=\"228\" y=\"54\" width=\"58\" height=\"22\" rx=\"5\" fill=\"#FF1355\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        "
              }
            },
            {
              "titulo": "Scenario 6: Tire Trouble on the Highway",
              "frase": "Get a flat tire [US] / puncture [UK]",
              "pergunta": "Your car starts shaking because you got a flat tire. What do you do?",
              "opcoes": [
                "Keep driving at 100 km/h.",
                "Turn on hazard lights and stop safely.",
                "Stop in the fast left lane."
              ],
              "correta": 1,
              "retornoEn": "Safe! Turn on your hazard lights, slow down, and pull off the road.",
              "retornoPt": "Seguro! Ligue o pisca-alerta, reduza a velocidade e pare fora da pista.",
              "exemplo": "He got a flat tire on the highway and called a tow truck.",
              "cena": {
                "neutro": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"25\" width=\"400\" height=\"80\" fill=\"#334155\"/>\n            <line x1=\"0\" y1=\"88\" x2=\"400\" y2=\"88\" stroke=\"#F59E0B\" stroke-width=\"2.5\"/>\n            <rect x=\"170\" y=\"48\" width=\"64\" height=\"22\" rx=\"5\" fill=\"#3B82F6\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        ",
                "seguro": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"25\" width=\"400\" height=\"80\" fill=\"#334155\"/>\n            <line x1=\"0\" y1=\"88\" x2=\"400\" y2=\"88\" stroke=\"#F59E0B\" stroke-width=\"2.5\"/>\n            <rect x=\"170\" y=\"92\" width=\"64\" height=\"22\" rx=\"5\" fill=\"#5BDB1F\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        ",
                "arriscado": "\n          <svg viewBox=\"0 0 400 130\" class=\"w-full h-auto rounded-2xl border border-brand-border bg-slate-700\">\n            <rect x=\"0\" y=\"25\" width=\"400\" height=\"80\" fill=\"#334155\"/>\n            <line x1=\"0\" y1=\"88\" x2=\"400\" y2=\"88\" stroke=\"#F59E0B\" stroke-width=\"2.5\"/>\n            <rect x=\"170\" y=\"48\" width=\"64\" height=\"22\" rx=\"5\" fill=\"#FF1355\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n          </svg>\n        "
              }
            }
          ],
          "rotulos": {
            "modoGaragem": "Tab 1: Vehicle Garage",
            "modoCenarios": "Tab 2: On-the-Road Scenarios",
            "us": "Main / US Vehicle",
            "uk": "British (UK) Variant",
            "definicao": "Simple Definition (A2)",
            "contexto": "In Context",
            "podcast": "BBC Audio",
            "normal": "0.9x",
            "devagar": "0.62x",
            "cenaDe": "Scene {n} of {total}",
            "anterior": "Previous Scene",
            "proxima": "Next Scene",
            "expressao": "Key Expression:",
            "seguro": "",
            "arriscado": "Risky move!"
          }
        }
      ]
    },
    {
      "id": "writing",
      "modulo": "Module 5: Writing",
      "rotulo": "5. Guided Writing Production",
      "blocos": [
        {
          "tipo": "escrita-criterios",
          "cabecalho": {
            "etiqueta": "Module 5 • Final Production",
            "titulo": "5. Guided Writing Production"
          },
          "instrucao": "Write a short paragraph (at least {b:45 words}) answering these guiding questions about traffic in your city:",
          "perguntas": [
            "Why are {b:traffic jams} or {b:rush hour} a problem where you live?",
            "What {b:should} or {b:shouldn't} drivers do to stay safe and respect {b:speed limits}?",
            "Describe one vehicle, road, or car part using {b:which} (e.g., {i:\"Drivers should use public transport which reduces pollution.\"})."
          ],
          "placeholder": "Start typing your paragraph here... Complete all 4 criteria above to unlock the sample answer!",
          "minimoPalavras": 45,
          "vocabulario": [
            "traffic",
            "jam",
            "jams",
            "speed",
            "limit",
            "limits",
            "rush",
            "hour",
            "gridlock",
            "seatbelt",
            "crosswalk",
            "highway",
            "lorries",
            "trucks",
            "commuters",
            "fuel",
            "windshield",
            "brake",
            "roundabout",
            "avenue",
            "sidewalk"
          ],
          "exibir": [
            "traffic jam",
            "speed limit",
            "rush hour",
            "gridlock",
            "seatbelt",
            "crosswalk",
            "highway",
            "lorries / trucks"
          ],
          "minimoTermos": 3,
          "conectores": [
            "because",
            "however",
            "so",
            "therefore",
            "although",
            "also",
            "moreover",
            "and",
            "but"
          ],
          "modelo": {
            "rotulo": "Model Sample Answer",
            "texto": "\"In my city, {b:traffic jams} during the morning {b:rush hour} are a serious problem {b:because} too many cars are on the avenue at the same time. Drivers {b:should} always respect the {b:speed limit} and wear a {b:seatbelt}, {b:which} protects everyone inside the vehicle. {b:However}, people {b:shouldn't} use their phones while driving, {b:so} we can avoid accidents and heavy {b:gridlock}.\"",
            "fala": "In my city, traffic jams during the morning rush hour are a serious problem because too many cars are on the avenue at the same time. Drivers should always respect the speed limit and wear a seatbelt, which protects everyone inside the vehicle. However, people shouldn't use their phones while driving, so we can avoid accidents and heavy gridlock.",
            "rotuloOuvir": "Listen to Sample"
          },
          "rotulos": {
            "criterio1": "1. Minimum 45 words",
            "criterio2": "2. Target Vocabulary (≥ 3 terms)",
            "criterio3": "3. Grammar: should/shouldn't + which",
            "criterio4": "4. Connectors (because, so, however...)",
            "palavrasAlvo": "Target words:",
            "pendente": "Pending",
            "concluido": "Used!",
            "botao": "CHECK & VIEW SAMPLE ANSWER",
            "trava": "Turn all 4 criteria green to unlock the model response.",
            "liberado": "All 4 criteria met! Click to inspect the model answer."
          }
        }
      ]
    }
  ],
  "creditos": [
    "© 2026 F1 COMÉRCIO E SERVIÇOS DE INFORMÁTICA LTDA.",
    "Instructional Design & Digital Content Development: Prof. João Rodrigo Nunes Pereira",
    "Proteção Legal: Todo o conteúdo didático, estrutura pedagógica e código-fonte desta aplicação são protegidos pelas Leis Federais nº 9.610/98 (Direitos Autorais) e nº 9.609/98 (Propriedade Intelectual de Programa de Computador). Reprodução não autorizada proibida.",
    "{b:Fontes Externas & Referências:} BBC Learning English ({i:6 Minute English: What if everyone had a car?}), Wikimedia Commons (imagens de domínio público / Creative Commons), The Christian Science Monitor (CSMonitor) e ABC News."
  ]
};

export default aula;
