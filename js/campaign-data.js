// Mythirion Rise — dados da campanha (rota canônica de Escudo Quebrado).
// Baseado nos resumos capítulo por capítulo de escudo-quebrado/leitura.md.
// Cada cena tem UMA escolha canônica (campo correct); as demais são erradas
// e serão usadas depois para finais alternativos. Não avançam a história.
window.CAMPAIGN = [
  {
    "id": "prologo",
    "label": "PRÓLOGO",
    "title": "O peso da diferença...",
    "age": "14 anos",
    "place": "Riwonda",
    "scenes": [
      {
        "tag": "RIWONDA · NASCIMENTO",
        "kicker": "SEM NARIZ",
        "heading": "Nasceu diferente",
        "objective": "Sobreviver ao começo",
        "objectiveCopy": "Ino nasce sem nariz, é abandonado pela família e vira experimento: DNA humano misturado com porkidio.",
        "home": "Sem lar",
        "group": "Sozinho",
        "condition": "Recém-nascido · sem nariz",
        "art": "scene-fog",
        "prompt": "O que acontece com o bebê que nasceu sem nariz?",
        "text": [
          "Ino nasceu sem nariz. Antes de conhecer qualquer palavra, já conheceu a rejeição: a própria família o abandonou, como quem descarta um erro.",
          "Em algum lugar entre a ciência e a crueldade, misturaram o DNA dele com DNA porkidio. O nariz humano regenerou — e, uma semana depois, virou um focinho suíno.",
          "Ele não era humano o bastante para os humanos, nem porkidio o bastante para os porkidios. Nasceu entre dois povos, e nenhum dos dois o quis."
        ],
        "choices": [
          [
            "Ser acolhido pela família",
            "Crescer com um lar e um nome dado com carinho.",
            "Esse não é o caminho do livro. No cânone, Ino foi abandonado pela família e cresceu sozinho, marcado pelo experimento que lhe deu o focinho. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Sobreviver ao experimento",
            "O corpo regenera o nariz — e ganha um focinho suíno uma semana depois.",
            "Ino sobreviveu ao experimento. O nariz regenerado virou focinho, e a marca dele ficou visível para o mundo inteiro."
          ],
          [
            "Nascer como os outros",
            "Ter um rosto comum e uma infância comum.",
            "Esse não é o caminho do livro. No cânone, Ino nasceu sem nariz, foi abandonado e misturado com DNA porkidio. A diferença dele começou no nascimento. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      },
      {
        "tag": "RIWONDA · INFÂNCIA",
        "kicker": "MENTE CEDO DEMAIS",
        "heading": "Mente cedo demais",
        "objective": "Comer para continuar vivo",
        "objectiveCopy": "A mente de Ino desperta cedo demais. Sozinho, ele cresce comendo lixo e furtando, rejeitado pelos dois povos.",
        "home": "Ruas de Riwonda",
        "group": "Sozinho",
        "condition": "Criança · faminto",
        "art": "scene-smoke",
        "prompt": "Como Ino sobrevive à infância sozinho?",
        "text": [
          "A mente de Ino despertou cedo demais. Enquanto outras crianças aprendiam a brincar, ele já entendia demais: entendia o olhar das pessoas, o nojo, a distância.",
          "Cresceu comendo lixo e furtando o que conseguia. Os humanos o rejeitavam pelo focinho; os porkidios, por parecer humano demais. Rejeição dupla, dos dois lados da própria origem.",
          "Foi assim, com fome e sozinho, que Ino aprendeu a sobreviver antes de aprender a pertencer."
        ],
        "choices": [
          [
            "Pedir ajuda aos humanos",
            "Confiar que alguém vai acolher uma criança faminta.",
            "Esse não é o caminho do livro. No cânone, os humanos rejeitavam Ino pelo focinho, e ele aprendeu a se virar sozinho, comendo lixo e furtando. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Viver entre os porkidios",
            "Procurar o povo do outro lado do DNA dele.",
            "Esse não é o caminho do livro. No cânone, os porkidios rejeitavam Ino por parecer humano demais. Não havia povo esperando por ele. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Furtar para sobreviver",
            "Comer lixo, furtar comida e continuar vivo sozinho.",
            "Ino furtou, comeu lixo e sobreviveu. A infância dele foi fome, rejeição dupla e uma mente que acordou cedo demais."
          ]
        ],
        "correct": 2
      },
      {
        "tag": "RIWONDA · AOS 14 ANOS",
        "kicker": "A NOITE EM QUE O CÉU SE ABRIU",
        "heading": "O céu se abriu",
        "objective": "Atravessar o caos",
        "objectiveCopy": "A noite em que o céu se abriu transforma a cidade. Ino precisa encontrar uma rota segura em meio à destruição.",
        "home": "Ruas de Riwonda",
        "group": "Sozinho",
        "condition": "Sobrevivente · a noite em que o céu se abriu",
        "art": "scene-smoke",
        "prompt": "O que Ino deve fazer para sobreviver ao início da destruição?",
        "text": [
          "Quando Ino completou 14 anos, já sabia que jamais seria aceito. Foi então que o céu se abriu para o horror.",
          "Luzes verdes e azuis rasgaram a noite. Explosões ecoaram entre prédios, e a natureza se despedaçou. Toxinas se espalharam, espécies se transformaram em aberrantes híbridos, e alimentos pulsavam como se tivessem veias.",
          "Folhas se moviam sozinhas, e criaturas surgiam das sombras dos becos esquecidos. O mundo conhecido deixava de existir diante de seus olhos."
        ],
        "choices": [
          [
            "Acompanhar as luzes no céu",
            "Parar para observar o que está acontecendo acima da cidade.",
            "Esse não é o caminho do livro. No cânone, ino corre até encontrar abrigo. Quando tenta recuperar o fôlego, percebe uma sensação estranha: como se algo, muito acima dele, estivesse observando. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Investigar as criaturas nos becos",
            "Aproximar-se das criaturas para entender o que está acontecendo.",
            "Esse não é o caminho do livro. No cânone, ino corre até encontrar abrigo. Quando tenta recuperar o fôlego, percebe uma sensação estranha: como se algo, muito acima dele, estivesse observando. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Procurar abrigo e uma rota de fuga",
            "Sair da área aberta e buscar proteção entre as estruturas da cidade.",
            "Ino corre até encontrar abrigo. Quando tenta recuperar o fôlego, percebe uma sensação estranha: como se algo, muito acima dele, estivesse observando."
          ]
        ],
        "correct": 2
      },
      {
        "tag": "RIWONDA · SOB O CÉU",
        "kicker": "OS OLHOS DO CÉU",
        "heading": "Algo observa",
        "objective": "Reagir à presença",
        "objectiveCopy": "Uma presença invisível parece observar Ino. Ela não se revela nem intervém.",
        "home": "Ruas de Riwonda",
        "group": "Sozinho",
        "condition": "Sobrevivente · marcado pela sensação",
        "art": "scene-smoke",
        "prompt": "Como Ino deve reagir à sensação de estar sendo observado?",
        "text": [
          "Em meio ao caos, Ino sentiu algo impossível de ignorar, como se o próprio céu estivesse observando. Um peso silencioso, uma presença invisível que gravou em sua mente a certeza de que nada naquele mundo seria igual outra vez.",
          "Mesmo em meio à destruição, Ino soube que não pertencia a lugar algum: nem aos humanos, nem aos porkidios, nem sequer ao mundo que queimava ao seu redor.",
          "A sensação permaneceu gravada em sua mente, como se os olhos do céu tivessem marcado cada pensamento, prontos para voltar a observá-lo anos depois."
        ],
        "choices": [
          [
            "Tentar localizar a presença",
            "Ino procura uma forma de alcançar aquilo que parece observá-lo.",
            "Esse não é o caminho do livro. No cânone, ino segue em frente, alerta. A presença não se revela, mas fica gravada em sua memória — anos depois, os olhos do céu voltariam. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Manter-se alerta e continuar",
            "Ino reconhece o perigo, mas não tenta enfrentar algo que não compreende.",
            "Ino segue em frente, alerta. A presença não se revela, mas fica gravada em sua memória — anos depois, os olhos do céu voltariam."
          ],
          [
            "Ignorar a sensação",
            "Ino decide agir como se nada estivesse acontecendo.",
            "Esse não é o caminho do livro. No cânone, ino segue em frente, alerta. A presença não se revela, mas fica gravada em sua memória — anos depois, os olhos do céu voltariam. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "cap1",
    "label": "CAPÍTULO 1",
    "title": "CONVOCADO AO ERRO",
    "age": "16 anos",
    "place": "Riwonda · ano R2000",
    "scenes": [
      {
        "tag": "RIWONDA · ANO R2000",
        "kicker": "MAIORIDADE",
        "heading": "Um rosto mais humano",
        "objective": "Recomeçar a vida",
        "objectiveCopy": "Aos 16, maior de idade em Riwonda, Ino opera o nariz e decide se mudar.",
        "home": "Riwonda",
        "group": "Sozinho",
        "condition": "Em transição · tentando passar por humano",
        "art": "scene-fog",
        "prompt": "Como Ino encara o próprio reflexo depois da cirurgia?",
        "text": [
          "A guerra ficou para trás, mas não as marcas dela. Aos 16 anos, Ino alcançou a maioridade em Riwonda — e tomou uma decisão que carregava havia tempos.",
          "Ele operou o nariz, tentando deixar o rosto mais humano. Não era vaidade: era a tentativa de caber em algum lugar, nem que fosse pela aparência.",
          "Com o rosto ainda em recuperação, Ino decidiu se mudar. Recomeçar em outro canto da cidade, longe dos olhares que já o conheciam."
        ],
        "choices": [
          [
            "Evitar espelhos",
            "Não olhar para o rosto novo por enquanto.",
            "Esse não é o caminho do livro. No cânone, ino concentra-se no plano de se mudar. O recomeço é a única direção que ele tem. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Testar o rosto na rua",
            "Observar se as pessoas reagem diferente.",
            "Esse não é o caminho do livro. No cânone, ino concentra-se no plano de se mudar. O recomeço é a única direção que ele tem. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Focar na mudança",
            "Pensar só no próximo passo: sair dali.",
            "Ino concentra-se no plano de se mudar. O recomeço é a única direção que ele tem."
          ]
        ],
        "correct": 2
      },
      {
        "tag": "RIWONDA · CONVOCAÇÃO",
        "kicker": "A PROPOSTA DE CYBERGRAD",
        "heading": "Lutar contra a própria cidade",
        "objective": "Decidir sobre a convocação",
        "objectiveCopy": "Cybergrad oferece cargo de capitão em troca de lutar contra Riwonda.",
        "home": "Riwonda",
        "group": "Sozinho",
        "condition": "Pressionado · sob observação",
        "art": "scene-smoke",
        "prompt": "Como Ino recebe a proposta de Cybergrad?",
        "text": [
          "A convocação chegou sem pedir licença: Cybergrad, o poder rival, queria Ino do seu lado — lutando contra a própria cidade.",
          "Em troca, ofereciam o que Riwonda nunca lhe deu: cargo, salário, um lugar. Capitão, diziam. Como se um título apagasse uma vida inteira de rejeição.",
          "Ino recusou. Mas, ao fazê-lo, sentiu de novo aquela sensação antiga: algo, em algum lugar acima, observando a escolha."
        ],
        "choices": [
          [
            "Recusar em silêncio",
            "Não dar a Cybergrad nem a satisfação de uma explicação.",
            "A recusa fica registrada sem palavras. Ino não lutará contra a própria cidade."
          ],
          [
            "Perguntar por que ele",
            "Querer saber por que escolheram justamente um híbrido rejeitado.",
            "Esse não é o caminho do livro. No cânone, a recusa fica registrada sem palavras. Ino não lutará contra a própria cidade. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Pensar no cargo por um instante",
            "Imaginar, por um segundo, ter um lugar e um salário.",
            "Esse não é o caminho do livro. No cânone, a recusa fica registrada sem palavras. Ino não lutará contra a própria cidade. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "SHOPPING PLANT CENTER",
        "kicker": "O PREÇO DA FOME",
        "heading": "Uma fruta pelo preço de uma casa",
        "objective": "Procurar emprego",
        "objectiveCopy": "No centro da cidade, Ino descobre o quanto a comida ficou impossível.",
        "home": "Centro de Riwonda",
        "group": "Sozinho",
        "condition": "Faminto · sem trabalho",
        "art": "scene-fog",
        "prompt": "O que Ino faz diante da vitrine impossível?",
        "text": [
          "Ino foi ao centro procurar emprego no Shopping Plant Center, tentando construir a vida nova com as próprias mãos.",
          "Lá, viu o tamanho do abismo: uma única fruta mutante custava o equivalente a uma casa. Depois da guerra, comer virou luxo — e ele nunca teve nem o básico.",
          "Foi então, na porta, que uma sombra imensa surgiu. Grande como três Inos. O dia ainda não tinha terminado de piorar — ou de mudar."
        ],
        "choices": [
          [
            "Contar o que tem no bolso",
            "Medir a distância entre ele e aquela fruta.",
            "Esse não é o caminho do livro. No cânone, ino mantém o foco no trabalho que veio buscar. É nesse momento que a sombra surge na porta. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Procurar o gerente",
            "Insistir na vaga de emprego, mesmo assim.",
            "Ino mantém o foco no trabalho que veio buscar. É nesse momento que a sombra surge na porta."
          ],
          [
            "Olhar para a sombra",
            "Encarar o que quer que tenha aparecido.",
            "Esse não é o caminho do livro. No cânone, ino mantém o foco no trabalho que veio buscar. É nesse momento que a sombra surge na porta. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "cap2",
    "label": "CAPÍTULO 2",
    "title": "ONDE O PÃO CAIU",
    "age": "16 anos",
    "place": "Ponte · Riwonda",
    "scenes": [
      {
        "tag": "PONTE DAS LUZES · RIWONDA",
        "kicker": "O ABRIGO DE INO",
        "heading": "O dia amanheceu",
        "objective": "A ponte está em perigo",
        "objectiveCopy": "A discussão entre os irmãos ameaça o único abrigo de Ino.",
        "home": "Ponte das Luzes",
        "group": "Sozinho",
        "condition": "Faminto · sem moradia",
        "art": "bridge-scene",
        "prompt": "Como Ino acompanha o conflito?",
        "text": [
          "O dia amanheceu e a madeira da ponte estremeceu sob cascos pesados. Ino acordou assustado: dois porkidios lutavam por um pedaço de pão.",
          "O maior era Trakam; o menor, Sairon — de nariz parecido com o de Ino. O sangue azul-escuro dos dois já manchava as tábuas.",
          "A briga cresceu, e uma palavra ecoou na mente de Ino como um sino: irmão. Ele nunca tivera alguém a quem chamar assim. Sairon, menor e desafiador, não recuava: \"Não é dois. Ou divide, ou eu tomo.\""
        ],
        "choices": [
          [
            "Manter-se imóvel",
            "Observar sem interferir, como aconteceu.",
            "Ino permanece imóvel. A briga continua e a madeira começa a ceder."
          ],
          [
            "Observar os irmãos",
            "Tentar entender o vínculo entre os dois.",
            "Esse não é o caminho do livro. No cânone, ino permanece imóvel. A briga continua e a madeira começa a ceder. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Prestar atenção no pão",
            "A fome dos dois desperta a própria fome.",
            "Esse não é o caminho do livro. No cânone, ino permanece imóvel. A briga continua e a madeira começa a ceder. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "PONTE DESTRUÍDA · RIO",
        "kicker": "O ÚNICO LAR",
        "heading": "A madeira cedeu",
        "objective": "Sairon está prestes a cair",
        "objectiveCopy": "A ponte se rompeu com o empurrão de Trakam.",
        "home": "Ponte destruída",
        "group": "Sozinho",
        "condition": "Faminto · abrigo destruído",
        "art": "scene-broken",
        "prompt": "O que mais chama a atenção de Ino?",
        "text": [
          "Com um empurrão brusco, Trakam lançou o irmão para trás — e a ponte, o único lar de Ino, quebrou.",
          "Sairon caiu em direção à água junto com o pão. No último instante, Trakam segurou o braço dele e hesitou — a memória da mãe atravessando a raiva: força não é tudo. Pediu perdão pelo impulso.",
          "Ino assistia à cena com uma dor estranha no peito: o abrigo dele desabava, mas, diante dele, dois irmãos se seguravam um ao outro."
        ],
        "choices": [
          [
            "Olhar para Sairon",
            "Acompanhar o esforço de Trakam para segurar o irmão.",
            "Esse não é o caminho do livro. No cânone, trakam reconhece o erro e Sairon o perdoa. Ino guarda aquilo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Olhar para a ponte",
            "A perda do abrigo pesa mais que tudo.",
            "Esse não é o caminho do livro. No cânone, trakam reconhece o erro e Sairon o perdoa. Ino guarda aquilo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Ouvir o pedido de perdão",
            "Prestar atenção no vínculo entre os irmãos.",
            "Trakam reconhece o erro e Sairon o perdoa. Ino guarda aquilo."
          ]
        ],
        "correct": 2
      },
      {
        "tag": "MARGEM DO RIO · PONTE",
        "kicker": "TRÊS CONTRA A FOME",
        "heading": "Não estamos sozinhos",
        "objective": "Encontrar comida juntos",
        "objectiveCopy": "Sem pão e sem abrigo, a cooperação é a única saída imediata.",
        "home": "Ponte destruída",
        "group": "Trio em formação",
        "condition": "Faminto · sem abrigo",
        "art": "scene-river",
        "prompt": "Como Ino se abre para os irmãos?",
        "text": [
          "A bolsa de Ino estava vazia. Nenhuma sobra, nenhum pedaço guardado — só a fome que os três dividiam sem saber.",
          "Ino contou que também tinha fome e que morava naquela ponte. Os irmãos entenderam, então, o que a briga deles tinha destruído.",
          "Sem pão, sem abrigo e sem solução, nasceu ali uma amizade improvável: procurariam comida juntos, sem líder, em cooperação mútua."
        ],
        "choices": [
          [
            "Ir embora sozinho",
            "Deixar os irmãos e seguir sem ninguém.",
            "Esse não é o caminho do livro. No cânone, Ino contou que também tinha fome e que morava naquela ponte — e os três decidiram procurar comida juntos. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Exigir ser o líder",
            "Só ajudar se os irmãos obedecerem a ele.",
            "Esse não é o caminho do livro. No cânone, não houve líder: os três fecharam em cooperação mútua, sem ninguém mandando em ninguém. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Aceitar procurar comida juntos",
            "Considerar não enfrentar tudo sozinho.",
            "Os três concordam em cooperar, sem escolher um líder."
          ]
        ],
        "correct": 2
      }
    ]
  },
  {
    "id": "cap3",
    "label": "CAPÍTULO 3",
    "title": "ROGH4RUM?",
    "age": "16 anos",
    "place": "Rogharum",
    "scenes": [
      {
        "tag": "ALÉM DA PONTE",
        "kicker": "O DOMO INVISÍVEL",
        "heading": "A paisagem some",
        "objective": "Entender onde estão",
        "objectiveCopy": "Ao atravessar, as ruínas desaparecem e surge uma floresta impossível.",
        "home": "Rogharum",
        "group": "Trio unido",
        "condition": "Desorientado · sem abrigo",
        "art": "scene-fog",
        "prompt": "Como Ino reage à floresta que não deveria existir?",
        "text": [
          "Ao atravessarem a ponte, a paisagem simplesmente sumiu. Nada de ruínas, nada de marcas humanas: só uma floresta fechada sob um domo invisível.",
          "Era Rogharum — um território onde o tempo, o clima e a própria realidade não obedeciam às regras que Ino conhecia.",
          "Os três se olharam sem entender. A fome continuava, o abrigo tinha ficado para trás, e agora nem o mundo era confiável."
        ],
        "choices": [
          [
            "Testar o domo",
            "Tocar a barreira invisível para confirmar que ela existe.",
            "Esse não é o caminho do livro. No cânone, os três permanecem juntos diante do desconhecido, como decidiram. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Observar a floresta",
            "Procurar sinais de gente ou de comida.",
            "Esse não é o caminho do livro. No cânone, os três permanecem juntos diante do desconhecido, como decidiram. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Manter o trio junto",
            "Não deixar ninguém se afastar.",
            "Os três permanecem juntos diante do desconhecido, como decidiram."
          ]
        ],
        "correct": 2
      },
      {
        "tag": "ROGHARUM · NÉVOA",
        "kicker": "CHUVA DE GELO",
        "heading": "Cubos duros como pedra",
        "objective": "Sobreviver ao clima",
        "objectiveCopy": "Chove gelo, a névoa traz alucinações e o tempo não obedece.",
        "home": "Rogharum",
        "group": "Trio unido",
        "condition": "Exposto · faminto",
        "art": "scene-fog",
        "prompt": "Como Ino atravessa a chuva de gelo e a névoa?",
        "text": [
          "A chuva que caiu sobre Rogharum não era de água: eram cubos de gelo duros como pedra, batendo na terra e nos corpos.",
          "A névoa trazia alucinações, e o tempo parecia escorrer em ritmos diferentes para cada um. Nada ali podia ser medido com as réguas de Riwonda.",
          "Sobreviver passou a ser o único plano: sair do gelo, não confiar no que os olhos mostravam e continuar juntos."
        ],
        "choices": [
          [
            "Cobrir a cabeça e correr",
            "Buscar qualquer cobertura contra o gelo.",
            "Ino se protege como pode. A chuva de cubos continua sendo a regra do lugar."
          ],
          [
            "Desconfiar das visões",
            "Tratar tudo que a névoa mostra como mentira.",
            "Esse não é o caminho do livro. No cânone, ino se protege como pode. A chuva de cubos continua sendo a regra do lugar. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Seguir o som dos irmãos",
            "Usar as vozes de Trakam e Sairon como bússola.",
            "Esse não é o caminho do livro. No cânone, ino se protege como pode. A chuva de cubos continua sendo a regra do lugar. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "ROGHARUM · ABRIGOS",
        "kicker": "FORÇA, INTELIGÊNCIA E INSTINTO",
        "heading": "Três abrigos, três fracassos",
        "objective": "Construir um abrigo",
        "objectiveCopy": "Cada um tenta do seu jeito — e os três falham.",
        "home": "Rogharum",
        "group": "Trio unido",
        "condition": "Faminto · sem abrigo",
        "art": "scene-river",
        "prompt": "Qual tentativa Ino acompanha de perto?",
        "text": [
          "Sem abrigo, cada um tentou resolver do seu jeito: Trakam pela força, Ino pela inteligência, Sairon pelo instinto.",
          "Os três abrigos falharam, cada um à sua maneira — como se Rogharum fizesse questão de recusar qualquer lógica trazida de fora.",
          "No fim, restou o humor seco de quem já perdeu tudo: estavam vivos, juntos e sem teto. Era o que havia."
        ],
        "choices": [
          [
            "Acompanhar a força de Trakam",
            "Ver o abrigo bruto do porkidio maior.",
            "Esse não é o caminho do livro. No cânone, a inteligência também falhou ali. Rogharum não negocia com lógica. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Defender o próprio plano",
            "Acreditar que o cálculo de Ino resolveria.",
            "A inteligência também falhou ali. Rogharum não negocia com lógica."
          ],
          [
            "Observar o instinto de Sairon",
            "Ver o menor se virar do jeito dele.",
            "Esse não é o caminho do livro. No cânone, a inteligência também falhou ali. Rogharum não negocia com lógica. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "cap4",
    "label": "CAPÍTULO 4",
    "title": "OS TRÊS FUNDAMENTOS",
    "age": "16 anos",
    "place": "Rogharum",
    "scenes": [
      {
        "tag": "ROGHARUM · SEPARAÇÃO",
        "kicker": "SOZINHO NA FLORESTA",
        "heading": "O grupo se separa",
        "objective": "Encontrar o caminho",
        "objectiveCopy": "Separado dos irmãos, Ino avança por um caminho que não é só floresta.",
        "home": "Rogharum",
        "group": "Sozinho",
        "condition": "Separado do trio",
        "art": "scene-fog",
        "prompt": "Como Ino lida com a separação?",
        "text": [
          "Em algum ponto do caminho, o trio se separou. Ino seguiu sozinho pela floresta de Rogharum, onde cada trilha parecia levar a um lugar que não existia no mapa de ninguém.",
          "A solidão, para ele, não era novidade — era a condição de sempre. Mas ali ela tinha outro peso: o lugar inteiro parecia prestar atenção.",
          "Foi então que o mundo ao redor começou a se dobrar, e a floresta deu lugar a outra coisa."
        ],
        "choices": [
          [
            "Chamar pelos irmãos",
            "Gritar os nomes de Trakam e Sairon na névoa.",
            "Esse não é o caminho do livro. No cânone, o silêncio de Ino combina com o lugar. A realidade ao redor começa a se dobrar. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Seguir em silêncio",
            "Avançar sem fazer barulho, como sempre fez.",
            "O silêncio de Ino combina com o lugar. A realidade ao redor começa a se dobrar."
          ],
          [
            "Marcar o caminho",
            "Tentar não se perder ainda mais.",
            "Esse não é o caminho do livro. No cânone, o silêncio de Ino combina com o lugar. A realidade ao redor começa a se dobrar. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      },
      {
        "tag": "O VAZIO",
        "kicker": "A ESPIRAL",
        "heading": "Um Olho sem pupila",
        "objective": "Encarar a visão",
        "objectiveCopy": "Uma espiral no vazio reflete Ino como ele poderia ser.",
        "home": "O vazio",
        "group": "Sozinho",
        "condition": "Em transe · observado",
        "art": "scene-smoke",
        "prompt": "O que Ino faz diante do Olho?",
        "text": [
          "No vazio, uma espiral girava devagar — e no centro dela, um Olho sem pupila. Não olhava para Ino: refletia Ino, como ele poderia ser.",
          "Era a sensação da noite da guerra, agora com forma. Algo acima do mundo acompanhava aquele ponto frágil, dividido entre duas naturezas.",
          "Ino não tinha para onde fugir de um reflexo. Só restava encarar o que o Olho mostrava."
        ],
        "choices": [
          [
            "Encarar o reflexo",
            "Olhar para o Ino que poderia ser.",
            "O reflexo não acusa nem consola. Ele apenas mostra — e Ino guarda a imagem."
          ],
          [
            "Procurar a pupila",
            "Tentar entender para onde o Olho olha.",
            "Esse não é o caminho do livro. No cânone, o reflexo não acusa nem consola. Ele apenas mostra — e Ino guarda a imagem. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Esperar a visão passar",
            "Não reagir, só atravessar.",
            "Esse não é o caminho do livro. No cânone, o reflexo não acusa nem consola. Ele apenas mostra — e Ino guarda a imagem. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "AO REDOR DO OLHO",
        "kicker": "TRÊS TRIÂNGULOS",
        "heading": "Os Fundamentos",
        "objective": "Compreender os pilares",
        "objectiveCopy": "Três triângulos flutuam: um expande, um absorve, um mede o peso.",
        "home": "O vazio",
        "group": "Sozinho",
        "condition": "Em transe · aprendendo",
        "art": "scene-fog",
        "prompt": "Em qual triângulo Ino fixa a atenção?",
        "text": [
          "Ao redor do Olho flutuavam três triângulos. Um expandia, outro absorvia, e o terceiro media o peso entre os dois.",
          "Não eram forças em guerra, como Ino poderia imaginar. Eram pilares — fundamentos que sustentavam o mundo em equilíbrio.",
          "A visão terminou deixando uma certeza estranha: o mundo tinha estrutura, e Ino, de algum modo, fazia parte da conta."
        ],
        "choices": [
          [
            "O que expande",
            "Acompanhar a força que cresce e empurra.",
            "Esse não é o caminho do livro. No cânone, é ele que decide quem carrega o peso. Ino entende que o equilíbrio nunca pede permissão. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "O que absorve",
            "Observar a força que recolhe e contém.",
            "Esse não é o caminho do livro. No cânone, é ele que decide quem carrega o peso. Ino entende que o equilíbrio nunca pede permissão. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "O que mede o peso",
            "Fixar no triângulo que equilibra os dois.",
            "É ele que decide quem carrega o peso. Ino entende que o equilíbrio nunca pede permissão."
          ]
        ],
        "correct": 2
      }
    ]
  },
  {
    "id": "cap5",
    "label": "CAPÍTULO 5",
    "title": "A DESORDEM",
    "age": "16 anos",
    "place": "Rogharum",
    "scenes": [
      {
        "tag": "ROGHARUM · CAMINHO CENTRAL",
        "kicker": "TRAKAM SOZINHO",
        "heading": "Uma mochila de vinhas",
        "objective": "Preparar-se para o pior",
        "objectiveCopy": "Trakam prepara uma mochila de vinhas caso Ino perca o controle.",
        "home": "Rogharum",
        "group": "Trakam sozinho",
        "condition": "Preocupado com Ino",
        "art": "scene-fog",
        "prompt": "Como acompanhar a preparação de Trakam?",
        "text": [
          "Enquanto Ino enfrentava a visão, Trakam seguia sozinho pelo caminho central de Rogharum.",
          "Ele preparou uma mochila de vinhas — não para si, mas para o caso de Ino perder o controle. Era o jeito dele de cuidar: com as mãos, antes do problema.",
          "A floresta, porém, tinha outros planos para aquele caminho. Algo se aproximava entre as árvores."
        ],
        "choices": [
          [
            "Valorizar o cuidado",
            "Reconhecer o gesto de Trakam por Ino.",
            "A mochila de vinhas fica pronta. Trakam cuida do seu jeito: se preparando."
          ],
          [
            "Estranhar a solidão dele",
            "Notar que o mais forte também está sozinho.",
            "Esse não é o caminho do livro. No cânone, a mochila de vinhas fica pronta. Trakam cuida do seu jeito: se preparando. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Prestar atenção nos sons",
            "Ouvir o que se aproxima entre as árvores.",
            "Esse não é o caminho do livro. No cânone, a mochila de vinhas fica pronta. Trakam cuida do seu jeito: se preparando. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "ROGHARUM · FLORESTA",
        "kicker": "O ERRO NA REALIDADE",
        "heading": "A criatura sem pele",
        "objective": "Enfrentar o impossível",
        "objectiveCopy": "Surge uma criatura que não deveria existir em mundo nenhum.",
        "home": "Rogharum",
        "group": "Trakam sozinho",
        "condition": "Em perigo",
        "art": "scene-smoke",
        "prompt": "Como Trakam reage à criatura?",
        "text": [
          "A criatura não tinha pele: uma camada translúcida cobria o corpo, com três braços, bocas em camadas e costelas para fora, como uma armadura de ossos.",
          "Olhos se espalhavam pelo corpo inteiro. Não era um animal de Rogharum — era um erro inserido na realidade, algo que o mundo não tinha decidido aceitar.",
          "Diante daquilo, força e instinto pareciam ferramentas pequenas demais."
        ],
        "choices": [
          [
            "Encarar os olhos",
            "Sustentar o olhar da criatura.",
            "Esse não é o caminho do livro. No cânone, o recuo não resolve: a criatura continua ali, errada, existindo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Proteger a mochila",
            "Não perder o que preparou para Ino.",
            "Esse não é o caminho do livro. No cânone, o recuo não resolve: a criatura continua ali, errada, existindo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Recuar devagar",
            "Não provocar o que não se entende.",
            "O recuo não resolve: a criatura continua ali, errada, existindo."
          ]
        ],
        "correct": 2
      },
      {
        "tag": "ROGHARUM · DESORDEM",
        "kicker": "O QUE NÃO DEVERIA EXISTIR",
        "heading": "A realidade falha",
        "objective": "Sobreviver ao encontro",
        "objectiveCopy": "A criatura é um erro — e erros, em Rogharum, têm consequência.",
        "home": "Rogharum",
        "group": "Trio separado",
        "condition": "Em perigo · desorientado",
        "art": "scene-smoke",
        "prompt": "O que fica desse encontro?",
        "text": [
          "A desordem tinha nome e forma: aquilo não pertencia ao mundo, e o mundo parecia saber disso.",
          "Para Trakam, ficou a certeza de que Rogharum não era só uma floresta estranha — era um lugar onde a realidade falhava e deixava vazar coisas.",
          "O trio seguia separado, cada um diante da própria versão do impossível."
        ],
        "choices": [
          [
            "Guardar a imagem",
            "Não esquecer o que a criatura era.",
            "Esse não é o caminho do livro. No cânone, trakam continua. A desordem fica para trás, mas não resolvida. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Pensar em Ino e Sairon",
            "Temer pelo que os outros estão enfrentando.",
            "Esse não é o caminho do livro. No cânone, trakam continua. A desordem fica para trás, mas não resolvida. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Seguir em frente",
            "Não parar diante do erro.",
            "Trakam continua. A desordem fica para trás, mas não resolvida."
          ]
        ],
        "correct": 2
      }
    ]
  },
  {
    "id": "cap6",
    "label": "CAPÍTULO 6",
    "title": "PILAR DO EQUILÍBRIO",
    "age": "16 anos",
    "place": "Rogharum",
    "scenes": [
      {
        "tag": "ROGHARUM · FLORESTA",
        "kicker": "A MÃO COLOSSAL",
        "heading": "O Zeflyn",
        "objective": "Escapar do colosso",
        "objectiveCopy": "Sairon é apanhado pela mão de uma criatura de pele rochosa.",
        "home": "Rogharum",
        "group": "Sairon sozinho",
        "condition": "Capturado · em perigo",
        "art": "scene-smoke",
        "prompt": "Como Sairon reage nas mãos do Zeflyn?",
        "text": [
          "A mão que apanhou Sairon era colossal: pele rochosa, veias azuladas correndo como rios sob a pedra. O Zeflyn o segurava como quem segura um brinquedo.",
          "Sairon, o menor dos três, o mais rápido, não tinha para onde correr dentro daquela mão. A força do irmão e a inteligência de Ino estavam longe.",
          "Foi então que uma figura apareceu entre as árvores — alguém que ninguém conhecia, vindo em socorro."
        ],
        "choices": [
          [
            "Se debater",
            "Tentar escapar da mão do colosso.",
            "A mão rochosa não cede. Sairon continua preso quando o mascarado surge."
          ],
          [
            "Gritar por Trakam",
            "Chamar o irmão, mesmo longe.",
            "Esse não é o caminho do livro. No cânone, a mão rochosa não cede. Sairon continua preso quando o mascarado surge. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Observar a criatura",
            "Procurar um ponto fraco no Zeflyn.",
            "Esse não é o caminho do livro. No cânone, a mão rochosa não cede. Sairon continua preso quando o mascarado surge. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "ROGHARUM · FLORESTA",
        "kicker": "O MASCARADO",
        "heading": "Máscara pálida de presas",
        "objective": "Receber ajuda de um estranho",
        "objectiveCopy": "Um mascarado de moletom colegial tenta salvar Sairon.",
        "home": "Rogharum",
        "group": "Sairon e o mascarado",
        "condition": "Em perigo · resgate improvável",
        "art": "scene-fog",
        "prompt": "O que Sairon nota no mascarado?",
        "text": [
          "O mascarado usava moletom colegial e uma máscara pálida, de presas e expressão triste. A pele era escura e viscosa, e ao redor dele flutuava um orbe rachado — metade orgânico, metade mecânico.",
          "Ele veio salvar Sairon, sem se apresentar, sem explicar quem era ou por que estava ali.",
          "Suas lâminas cortaram o ar contra o Zeflyn — e não fizeram nada. A pele rochosa do colosso nem registrou os golpes."
        ],
        "choices": [
          [
            "Olhar a máscara",
            "Fixar na expressão triste e nas presas.",
            "Esse não é o caminho do livro. No cânone, as lâminas não ferem o Zeflyn. A força do mascarado não basta. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Olhar o orbe rachado",
            "Acompanhar o objeto metade vivo, metade máquina.",
            "Esse não é o caminho do livro. No cânone, as lâminas não ferem o Zeflyn. A força do mascarado não basta. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Olhar as lâminas",
            "Esperar que os cortes funcionem.",
            "As lâminas não ferem o Zeflyn. A força do mascarado não basta."
          ]
        ],
        "correct": 2
      },
      {
        "tag": "ROGHARUM · FLORESTA",
        "kicker": "A AURA",
        "heading": "Arremessado longe",
        "objective": "Sobreviver à queda",
        "objectiveCopy": "O Zeflyn arremessa o mascarado; o orbe ativa uma defesa.",
        "home": "Rogharum",
        "group": "Sairon e o mascarado",
        "condition": "Em perigo · aura ativa",
        "art": "scene-smoke",
        "prompt": "Como acompanhar o desfecho do resgate?",
        "text": [
          "O Zeflyn arremessou o mascarado longe, como quem se livra de um inseto. O resgate tinha falhado em segundos.",
          "Mas o orbe rachado reagiu: uma defesa se ativou e envolveu o mascarado numa aura verde e azul, amortecendo o que seria o fim.",
          "Sairon continuava nas mãos do colosso, e o estranho que tentou salvá-lo desaparecia da cena sem nome e sem explicação."
        ],
        "choices": [
          [
            "Acompanhar a aura",
            "Ver o orbe proteger o mascarado.",
            "A aura verde e azul envolve o mascarado. Ele sobrevive — mas Sairon, não foi salvo."
          ],
          [
            "Olhar para Sairon",
            "Não perder o menor de vista.",
            "Esse não é o caminho do livro. No cânone, a aura verde e azul envolve o mascarado. Ele sobrevive — mas Sairon, não foi salvo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Guardar o mistério",
            "Registrar o mascarado para depois.",
            "Esse não é o caminho do livro. No cânone, a aura verde e azul envolve o mascarado. Ele sobrevive — mas Sairon, não foi salvo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "cap7",
    "label": "CAPÍTULO 7",
    "title": "A PONTE DAS LUZES",
    "age": "16 anos",
    "place": "Neve · Ponte das Luzes",
    "scenes": [
      {
        "tag": "LUGAR NEVADO",
        "kicker": "MEMÓRIA APAGADA",
        "heading": "Só instinto e fome",
        "objective": "Sobreviver sem lembrar",
        "objectiveCopy": "Sairon acorda na neve, longe de Rogharum, sem memória.",
        "home": "Neve",
        "group": "Sairon sozinho",
        "condition": "Sem memória · faminto",
        "art": "scene-fog",
        "prompt": "Como Sairon sobrevive sem lembrar de nada?",
        "text": [
          "Sairon caiu num lugar nevado, longe de Rogharum, com a memória apagada. Não sabia quem era, de onde vinha, nem por que estava ali.",
          "Restaram o instinto e a fome. Quando um coelho cruzou seu caminho, ele o comeu com os dentes, como um animal qualquer daquela neve.",
          "O irmão mais novo de Trakam, o que desafiava todos, agora era só um corpo tentando continuar vivo."
        ],
        "choices": [
          [
            "Seguir o instinto",
            "Deixar o corpo decidir.",
            "O instinto mantém Sairon vivo na neve, sem nome e sem passado."
          ],
          [
            "Esperar alguém aparecer",
            "Ficar parado na neve esperando resgate.",
            "Esse não é o caminho do livro. No cânone, Sairon seguiu o instinto e a fome: comeu o coelho com os dentes e continuou vivo sozinho. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Voltar para Rogharum",
            "Tentar refazer o caminho de volta sem memória.",
            "Esse não é o caminho do livro. No cânone, Sairon não tinha memória nem caminho de volta — só instinto, fome e neve. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "SOBRE UMA PEDRA",
        "kicker": "MENTE LIMPA",
        "heading": "A placa que se move",
        "objective": "Entender onde acordou",
        "objectiveCopy": "Ino acorda com a mente limpada e não consegue ler uma placa.",
        "home": "Ponte das Luzes",
        "group": "Sozinho",
        "condition": "Mente limpada · desorientado",
        "art": "scene-fog",
        "prompt": "O que Ino faz diante da placa ilegível?",
        "text": [
          "Ino acordou sobre uma pedra, com a mente estranhamente limpada — como se alguém tivesse varrido os pensamentos dele.",
          "Diante dele, uma placa com letras que se moviam e números formando um código. Ele, que sempre leu o mundo com facilidade, não conseguia decifrar nem as letras nem o código.",
          "Então veio um toque viscoso e gélido, e o terror tomou conta: algo o tocava sem se mostrar."
        ],
        "choices": [
          [
            "Forçar a leitura",
            "Insistir nas letras que se movem.",
            "Esse não é o caminho do livro. No cânone, o toque gélido some, mas o medo fica — e com ele, uma lembrança antiga. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Recuar do toque",
            "Afastar-se do que o tocou.",
            "O toque gélido some, mas o medo fica — e com ele, uma lembrança antiga."
          ],
          [
            "Procurar os irmãos",
            "Chamar por Trakam e Sairon.",
            "Esse não é o caminho do livro. No cânone, o toque gélido some, mas o medo fica — e com ele, uma lembrança antiga. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      },
      {
        "tag": "MARGEM DO RIO",
        "kicker": "O REFLEXO",
        "heading": "Tilt, mais velho",
        "objective": "Enfrentar a lembrança",
        "objectiveCopy": "Uma luz o leva ao rio, onde o reflexo mostra Tilt marcado.",
        "home": "Margem do rio",
        "group": "Sozinho",
        "condition": "Assombrado pela memória",
        "art": "scene-river",
        "prompt": "Como Ino encara o reflexo no rio?",
        "text": [
          "O terror trouxe de volta uma memória de infância: Tilt, o irmão de consideração que Ino tentou proteger — e que voltou um dia sem um braço.",
          "Uma luz branca o teletransportou à margem de um rio. Na água, o reflexo não era o dele: era Tilt, mais velho, marcado por experimentos.",
          "O passado de Ino, que ele carregava em silêncio, acabara de olhar de volta para ele."
        ],
        "choices": [
          [
            "Olhar o reflexo de frente",
            "Não desviar os olhos de Tilt.",
            "Esse não é o caminho do livro. No cânone, a memória de Tilt criança pesa. Ino não conseguiu protegê-lo então. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Lembrar da infância",
            "Voltar ao tempo em que tentou protegê-lo.",
            "A memória de Tilt criança pesa. Ino não conseguiu protegê-lo então."
          ],
          [
            "Perguntar o que fizeram com ele",
            "Querer respostas do reflexo.",
            "Esse não é o caminho do livro. No cânone, a memória de Tilt criança pesa. Ino não conseguiu protegê-lo então. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "cap8",
    "label": "CAPÍTULO 8",
    "title": "A NEVE AZUL",
    "age": "16 anos",
    "place": "Neve",
    "scenes": [
      {
        "tag": "NEVE",
        "kicker": "O FRIO POR DENTRO",
        "heading": "Sussurros no vento",
        "objective": "Atravessar a neve",
        "objectiveCopy": "Sairon sente o frio viver dentro dele e ouve sussurros.",
        "home": "Neve",
        "group": "Sairon sozinho",
        "condition": "Sem memória · congelando",
        "art": "scene-fog",
        "prompt": "Como Sairon atravessa a neve?",
        "text": [
          "Na neve, Sairon sentia o frio viver dentro dele — não era só o clima, era algo que tinha entrado e ficado.",
          "O vento trazia sussurros que ele não entendia, vozes sem dono atravessando as árvores. Sem memória, tudo era ameaça ou mistério.",
          "Ele seguia andando porque parar, naquele lugar, era o mesmo que desistir."
        ],
        "choices": [
          [
            "Ouvir os sussurros",
            "Tentar entender o que o vento diz.",
            "Os sussurros não se explicam. Sairon continua andando na neve."
          ],
          [
            "Ignorar o vento",
            "Focar só em continuar vivo.",
            "Esse não é o caminho do livro. No cânone, os sussurros não se explicam. Sairon continua andando na neve. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Procurar abrigo",
            "Buscar qualquer proteção entre as árvores.",
            "Esse não é o caminho do livro. No cânone, os sussurros não se explicam. Sairon continua andando na neve. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "NEVE · ÁRVORES",
        "kicker": "BANG",
        "heading": "Tiros na neve",
        "objective": "Fugir do que não entende",
        "objectiveCopy": "Tiros ecoam e Sairon foge sem saber o que é uma arma.",
        "home": "Neve",
        "group": "Sairon sozinho",
        "condition": "Sob tiros · apavorado",
        "art": "scene-smoke",
        "prompt": "Como Sairon foge dos tiros?",
        "text": [
          "BANG. O som rasgou a neve e Sairon correu sem entender o que era aquilo — ele não sabia o que era uma arma, só que o ar de repente matava.",
          "Os tiros ecoavam entre as árvores, e cada estampido empurrava o corpo dele para longe, no puro instinto.",
          "Sem memória, sem nome, sem irmão por perto: só um alvo correndo na neve."
        ],
        "choices": [
          [
            "Correr em zigue-zague",
            "Não dar um alvo fácil.",
            "Sairon corre como pode. Os tiros continuam ecoando atrás dele."
          ],
          [
            "Se esconder nas árvores",
            "Usar os troncos como escudo.",
            "Esse não é o caminho do livro. No cânone, sairon corre como pode. Os tiros continuam ecoando atrás dele. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Gritar",
            "Chamar por alguém, qualquer um.",
            "Esse não é o caminho do livro. No cânone, sairon corre como pode. Os tiros continuam ecoando atrás dele. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "NEVE AZUL",
        "kicker": "SANGUE NA NEVE",
        "heading": "Atingido no peito",
        "objective": "Sobreviver ao tiro",
        "objectiveCopy": "O sangue azul mancha a neve; uma silhueta surge entre as árvores.",
        "home": "Neve",
        "group": "Sairon sozinho",
        "condition": "Baleado · sangrando",
        "art": "scene-fog",
        "prompt": "O que Sairon vê antes de cair?",
        "text": [
          "O tiro acertou o peito de Sairon. O sangue azul — o sangue dos porkidios — manchou a neve branca ao redor dele.",
          "Ele caiu sem entender o que tinha acontecido, sem lembrar de quem era, longe de Trakam e de Ino.",
          "Entre as árvores, então, surgiu uma silhueta com brilho azul e som metálico, aproximando-se do corpo caído."
        ],
        "choices": [
          [
            "Olhar a silhueta",
            "Fixar no brilho azul entre as árvores.",
            "A silhueta metálica se aproxima. Quem ou o que é, o capítulo não diz."
          ],
          [
            "Olhar o próprio sangue",
            "Ver o azul manchar a neve.",
            "Esse não é o caminho do livro. No cânone, a silhueta metálica se aproxima. Quem ou o que é, o capítulo não diz. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Levantar e correr",
            "Ignorar o tiro e fugir pela neve.",
            "Esse não é o caminho do livro. No cânone, Sairon caiu atingido, sem entender o que aconteceu, enquanto a silhueta de brilho azul se aproximava. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "cap9",
    "label": "CAPÍTULO 9",
    "title": "A PERCA DAS CORES",
    "age": "16 anos",
    "place": "Ponte das Luzes",
    "scenes": [
      {
        "tag": "PONTE DAS LUZES",
        "kicker": "O LIVRO VELHO",
        "heading": "Um pergaminho escondido",
        "objective": "Descobrir o que o livro guarda",
        "objectiveCopy": "Num livro velho, Ino encontra um pergaminho escondido.",
        "home": "Ponte das Luzes",
        "group": "Sozinho",
        "condition": "Curioso · em alerta",
        "art": "bridge-scene",
        "prompt": "Como Ino examina o pergaminho?",
        "text": [
          "Na Ponte das Luzes, Ino encontrou num livro velho algo que não devia estar ali: um pergaminho escondido entre as páginas.",
          "Ao abri-lo, viu que não era um texto comum — era um mapa, desenhado com o cuidado de quem planeja manter pessoas presas.",
          "Torres de vigia, celas, trilhos subterrâneos. Um mapa de cativeiro, completo, detalhado, real."
        ],
        "choices": [
          [
            "Estudar cada detalhe",
            "Memorizar torres, celas e trilhos.",
            "Ino grava o mapa na mente acelerada dele. Aquilo é um sistema, não um improviso."
          ],
          [
            "Procurar uma assinatura",
            "Descobrir quem desenhou aquilo.",
            "Esse não é o caminho do livro. No cânone, ino grava o mapa na mente acelerada dele. Aquilo é um sistema, não um improviso. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Devolver o pergaminho ao livro",
            "Fechar o livro e fingir que não viu nada.",
            "Esse não é o caminho do livro. No cânone, Ino estudou o mapa de cativeiro e guardou o pergaminho como prova do que Cybergrad fazia. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "PONTE DAS LUZES",
        "kicker": "O FEIXE",
        "heading": "Luz que irrompe",
        "objective": "Controlar o que despertou",
        "objectiveCopy": "Um feixe de luz irrompe de Ino diante do mapa.",
        "home": "Ponte das Luzes",
        "group": "Sozinho",
        "condition": "Poder despertando",
        "art": "scene-smoke",
        "prompt": "Como Ino reage ao feixe de luz?",
        "text": [
          "Diante do mapa, algo em Ino respondeu: um feixe de luz irrompeu dele, sem aviso e sem controle.",
          "Era a primeira manifestação clara de um poder que vinha crescendo em silêncio desde a guerra — e que o céu, talvez, já conhecesse.",
          "Ino olhou para as próprias mãos sem entender o que tinha acontecido, nem quanto aquilo custaria."
        ],
        "choices": [
          [
            "Olhar as mãos",
            "Procurar a origem do feixe.",
            "Esse não é o caminho do livro. No cânone, o mapa continua ali, e a conclusão sobre Cybergrad fica ainda mais pesada. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Olhar o mapa de novo",
            "Ligar o feixe ao que descobriu.",
            "O mapa continua ali, e a conclusão sobre Cybergrad fica ainda mais pesada."
          ],
          [
            "Esconder o que houve",
            "Não deixar ninguém saber do feixe.",
            "Esse não é o caminho do livro. No cânone, o mapa continua ali, e a conclusão sobre Cybergrad fica ainda mais pesada. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      },
      {
        "tag": "PONTE DAS LUZES",
        "kicker": "A CONCLUSÃO",
        "heading": "Cybergrad aprisiona",
        "objective": "Decidir o que fazer com a verdade",
        "objectiveCopy": "O mapa prova: Cybergrad aprisiona pessoas de Riwonda como sistema.",
        "home": "Ponte das Luzes",
        "group": "Sozinho",
        "condition": "Endurecido pela descoberta",
        "art": "bridge-scene",
        "prompt": "O que Ino faz com essa verdade?",
        "text": [
          "A conclusão endureceu Ino: Cybergrad não apenas governava — aprisionava pessoas de Riwonda como sistema, com torres, celas e trilhos. E isso ainda acontecia.",
          "A mesma Cybergrad que o convocara para lutar contra a própria cidade mantinha os seus em cativeiro. A recusa dele, agora, tinha um peso novo.",
          "Ino guardou o mapa. Aquela verdade, um dia, precisaria ser usada."
        ],
        "choices": [
          [
            "Guardar o mapa como prova",
            "Proteger o pergaminho a qualquer custo.",
            "O mapa fica com Ino. É a prova do que Cybergrad faz — e um dia será necessário."
          ],
          [
            "Pensar nos presos",
            "Imaginar quem está nas celas do mapa.",
            "Esse não é o caminho do livro. No cânone, o mapa fica com Ino. É a prova do que Cybergrad faz — e um dia será necessário. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Lembrar da convocação",
            "Rever a proposta que recusou.",
            "Esse não é o caminho do livro. No cânone, o mapa fica com Ino. É a prova do que Cybergrad faz — e um dia será necessário. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "cap10",
    "label": "CAPÍTULO 10",
    "title": "ONDE A LUZ PERMANECE ⭐",
    "age": "16 anos",
    "place": "Ponte das Luzes",
    "scenes": [
      {
        "tag": "PONTE DAS LUZES",
        "kicker": "O REENCONTRO",
        "heading": "Trakam em lágrimas",
        "objective": "Receber o irmão de volta",
        "objectiveCopy": "Trakam reencontra Ino carregando Sairon nas costas.",
        "home": "Ponte das Luzes",
        "group": "Ino e Trakam",
        "condition": "De luto antecipado",
        "art": "bridge-scene",
        "prompt": "Como Ino recebe Trakam e Sairon?",
        "text": [
          "Trakam reencontrou Ino em lágrimas, carregando Sairon nas costas. O maior dos três, o que resolvia tudo na força, chorava sem esconder.",
          "Sairon estava ali, mas não estava: o corpo nas costas do irmão carregava o fim de uma história que começou com um pão disputado.",
          "Ino se aproximou devagar, sem saber o que dizer diante daquela cena."
        ],
        "choices": [
          [
            "Dar espaço a Trakam",
            "Deixar o irmão tocar Sairon pela última vez.",
            "Ino deu espaço. Foi ao Trakam tocar o irmão que Sairon se desfez em luz azul — cada partícula carregando lembranças."
          ],
          [
            "Perguntar o que houve",
            "Querer saber como Sairon foi encontrado.",
            "Esse não é o caminho do livro. No cânone, os dois baixam Sairon juntos. É ao tocar o irmão que tudo muda. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Ficar em silêncio",
            "Não dizer nada diante do choro de Trakam.",
            "Esse não é o caminho do livro. No cânone, os dois baixam Sairon juntos. É ao tocar o irmão que tudo muda. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "PONTE DAS LUZES",
        "kicker": "A TRANSFORMAÇÃO",
        "heading": "Luz azul",
        "objective": "Testemunhar a despedida",
        "objectiveCopy": "Ao ser tocado, Sairon se desfaz em luz azul: não morre, transforma-se.",
        "home": "Ponte das Luzes",
        "group": "Ino e Trakam",
        "condition": "De luto · diante do impossível",
        "art": "scene-river",
        "prompt": "Como Ino acompanha a transformação de Sairon?",
        "text": [
          "Ao tocar o irmão, Trakam viu Sairon se desfazer em luz azul. Não foi uma morte comum: foi uma transformação.",
          "Cada partícula daquela luz carregava lembranças — risadas, provocações, o desafio de dividir ou tomar o pão. Sairon virava memória viva.",
          "Ino e Trakam ficaram ali, banhados na luz do menor deles, entendendo que perder e permanecer podiam ser a mesma coisa."
        ],
        "choices": [
          [
            "Estender a mão para a luz",
            "Tentar tocar as partículas.",
            "A luz atravessa os dedos de Ino, carregando lembranças de Sairon."
          ],
          [
            "Olhar para Trakam",
            "Ver o irmão mais velho diante da luz.",
            "Esse não é o caminho do livro. No cânone, a luz atravessa os dedos de Ino, carregando lembranças de Sairon. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Guardar cada partícula na memória",
            "Não deixar nenhuma lembrança escapar.",
            "Esse não é o caminho do livro. No cânone, a luz atravessa os dedos de Ino, carregando lembranças de Sairon. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "PONTE DAS LUZES · PEDRA",
        "kicker": "O NOME GRAVADO",
        "heading": "S... Sarion?",
        "objective": "Gravar o nome na pedra",
        "objectiveCopy": "Os dois decidem gravar o nome de Sairon numa pedra da ponte.",
        "home": "Ponte das Luzes",
        "group": "Ino e Trakam",
        "condition": "De luto · memorial",
        "art": "scene-broken",
        "prompt": "Como Ino grava o nome de Sairon?",
        "text": [
          "Os dois decidiram gravar o nome dele numa pedra da ponte, para que o lugar guardasse quem Sairon foi.",
          "Mas, ao dizer o nome, Trakam hesitou: “S... Sarion?” — como se a memória já estivesse escorregando pelas mãos dele.",
          "Ino gravou o nome errado na pedra. E nenhum dos dois percebeu, naquele momento, o tamanho do que isso significava."
        ],
        "choices": [
          [
            "Gravar como ouviu",
            "Escrever o nome do jeito que Trakam disse.",
            "O nome errado fica na pedra. A memória já cobra seu preço, mesmo ali."
          ],
          [
            "Hesitar sobre a grafia",
            "Sentir que algo está errado no nome.",
            "Esse não é o caminho do livro. No cânone, o nome errado fica na pedra. A memória já cobra seu preço, mesmo ali. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Olhar para Trakam",
            "Notar a falha na memória do irmão.",
            "Esse não é o caminho do livro. No cânone, o nome errado fica na pedra. A memória já cobra seu preço, mesmo ali. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "cap11",
    "label": "CAPÍTULO 11",
    "title": "O CONFLITO DAS NATUREZAS - ARCO II",
    "age": "16 anos",
    "place": "Caminho de Neval Walts",
    "scenes": [
      {
        "tag": "A CAMINHO DE NEVAL WALTS",
        "kicker": "O PASSADO DE TRAKAM",
        "heading": "A criatura de sangue",
        "objective": "Ouvir a história de Trakam",
        "objectiveCopy": "Trakam conta como uma criatura de sangue o levou a Neval Walts.",
        "home": "Estrada",
        "group": "Ino e Trakam",
        "condition": "Ouvindo · em travessia",
        "art": "scene-fog",
        "prompt": "Como Ino ouve o relato de Trakam?",
        "text": [
          "A caminho de Neval Walts, Trakam finalmente contou o próprio passado — coisa que ele não fazia com ninguém.",
          "Uma criatura de sangue o tinha levado até lá. Lá, ele morreu. E morreu de novo. E de novo, como se a morte fosse uma porta giratória.",
          "Um dos olhos de Trakam já não era mais dele. Ino ouvia sem interromper, entendendo que o irmão de Sairon carregava muito mais que culpa."
        ],
        "choices": [
          [
            "Ouvir sem interromper",
            "Deixar Trakam contar no ritmo dele.",
            "Trakam conta tudo. A confiança entre os dois muda de nível ali."
          ],
          [
            "Perguntar do olho",
            "Querer saber o que aconteceu com o olho dele.",
            "Esse não é o caminho do livro. No cânone, trakam conta tudo. A confiança entre os dois muda de nível ali. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Perguntar das mortes",
            "Entender como alguém morre várias vezes.",
            "Esse não é o caminho do livro. No cânone, trakam conta tudo. A confiança entre os dois muda de nível ali. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "NEVAL WALTS · MEMÓRIA",
        "kicker": "NEVE QUE VIROU SANGUE",
        "heading": "Enlouquecer e voltar",
        "objective": "Acompanhar a memória dele",
        "objectiveCopy": "A neve virou sangue e Trakam enlouqueceu naquele lugar.",
        "home": "Neval Walts (memória)",
        "group": "Ino e Trakam",
        "condition": "Ouvindo · pesado",
        "art": "scene-smoke",
        "prompt": "O que mais pesa no relato de Trakam?",
        "text": [
          "Em Neval Walts, a neve virou sangue. O lugar que Sairon conheceria um dia, sem memória, já tinha quebrado Trakam muito antes.",
          "Ele enlouqueceu ali — entre mortes repetidas e um olho que não era seu, a mente dele chegou ao limite.",
          "Ouvir aquilo fez Ino entender o tamanho do que o porkidio maior escondia atrás da força. No meio do relato, Trakam murmurou algo sobre \"a mistura do frasco com o sangue\" — e não explicou. Ino guardou a frase estranha sem saber onde ela cabia."
        ],
        "choices": [
          [
            "A neve de sangue",
            "Fixar na imagem que quebrou Trakam.",
            "Esse não é o caminho do livro. No cânone, o olho que não é dele continua ali, vendo o mundo com Trakam. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "A loucura",
            "Pensar no que é enlouquecer e voltar.",
            "Esse não é o caminho do livro. No cânone, o olho que não é dele continua ali, vendo o mundo com Trakam. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "O olho trocado",
            "Pensar no que um olho alheio vê.",
            "O olho que não é dele continua ali, vendo o mundo com Trakam."
          ]
        ],
        "correct": 2
      },
      {
        "tag": "NEVAL WALTS · MEMÓRIA",
        "kicker": "O ESTILINGUE",
        "heading": "Tomar o centro de pesquisas",
        "objective": "Ver como ele escapou",
        "objectiveCopy": "Com a mochila de vinhas, Trakam atacou um olho da criatura e tomou o centro.",
        "home": "Neval Walts (memória)",
        "group": "Ino e Trakam",
        "condition": "Ouvindo · admirado",
        "art": "scene-broken",
        "prompt": "Como Ino reage à virada de Trakam?",
        "text": [
          "A virada veio do improviso: com vinhas — o mesmo improviso que ele repetiria anos depois, preparando uma mochila para proteger Ino — Trakam fez um estilingue.",
          "Ele atacou um olho da criatura de sangue e, no caos, tomou o centro de pesquisas para si. O porkidio que só tinha força venceu pensando.",
          "Ino ouviu aquilo e reconheceu: Trakam não era só músculo. Era um sobrevivente do mesmo tipo que ele."
        ],
        "choices": [
          [
            "Admirar o improviso",
            "Reconhecer a inteligência de Trakam.",
            "O estilingue de vinhas mudou o destino dele. Ino registra: força não é tudo."
          ],
          [
            "Ligar à mochila de Rogharum",
            "Achar que é a mesma mochila de vinhas do presente.",
            "Esse não é o caminho do livro. No cânone, as vinhas eram um improviso antigo de Trakam, repetido anos depois na mochila preparada para proteger Ino — não o mesmo objeto. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Perguntar do centro de pesquisas",
            "Querer saber o que ele fez com o lugar.",
            "Esse não é o caminho do livro. No cânone, o estilingue de vinhas mudou o destino dele. Ino registra: força não é tudo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "cap12",
    "label": "CAPÍTULO 12",
    "title": "A RESPOSTA DOS CÉUS",
    "age": "16 anos",
    "place": "Buraco · Rogharum",
    "scenes": [
      {
        "tag": "SOB O CÉU",
        "kicker": "A VOZ DE TODOS OS LADOS",
        "heading": "Pilares instáveis",
        "objective": "Ouvir a acusação dos céus",
        "objectiveCopy": "Uma voz acusa: a quantidade de pilares está instável.",
        "home": "Estrada",
        "group": "Ino e Trakam",
        "condition": "Acusados por algo maior",
        "art": "scene-smoke",
        "prompt": "Como Ino recebe a voz dos céus?",
        "text": [
          "A voz veio de todos os lados ao mesmo tempo, sem boca e sem dono: a quantidade de pilares estava instável.",
          "Discutiam também sobre uma placa — a mesma placa de letras móveis e código numérico que Ino não conseguira ler. E uma palavra atravessou a discussão sem explicação: \"bump\". Algo acima do mundo fazia contas, e Ino estava nelas.",
          "Era a presença da noite da guerra, agora falando. E o que ela dizia não era consolo: era acusação."
        ],
        "choices": [
          [
            "Ouvir cada palavra",
            "Não perder nada do que a voz diz.",
            "Pilares instáveis, uma placa em discussão. Ino guarda cada termo."
          ],
          [
            "Procurar a origem",
            "Olhar para o céu em busca da voz.",
            "Esse não é o caminho do livro. No cânone, pilares instáveis, uma placa em discussão. Ino guarda cada termo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Pensar na placa",
            "Ligar a voz à placa ilegível.",
            "Esse não é o caminho do livro. No cânone, pilares instáveis, uma placa em discussão. Ino guarda cada termo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "O CHÃO CEDE",
        "kicker": "A QUEDA",
        "heading": "Um buraco sob os dois",
        "objective": "Sobreviver à queda",
        "objectiveCopy": "O chão cede e Ino e Trakam caem num buraco.",
        "home": "Buraco",
        "group": "Ino e Trakam",
        "condition": "Caindo · em perigo",
        "art": "scene-broken",
        "prompt": "Como Ino cai?",
        "text": [
          "O chão simplesmente cedeu sob os dois, e Ino e Trakam caíram num buraco que não estava ali um segundo antes.",
          "A realidade, mais uma vez, mostrava que podia ser editada por quem quer que estivesse do outro lado.",
          "Na queda, Ino teve tempo de pensar que o mundo estava ficando cada vez menos sólido ao redor dele."
        ],
        "choices": [
          [
            "Agarrar-se a Trakam",
            "Não cair sozinho.",
            "Os dois caem juntos. O buraco recebe os dois sem pressa."
          ],
          [
            "Olhar para cima",
            "Ver o céu se afastar.",
            "Esse não é o caminho do livro. No cânone, os dois caem juntos. O buraco recebe os dois sem pressa. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Preparar o corpo",
            "Tentar cair sem se quebrar.",
            "Esse não é o caminho do livro. No cânone, os dois caem juntos. O buraco recebe os dois sem pressa. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "ACIMA DO BURACO",
        "kicker": "O IDOSO FLUTUANTE",
        "heading": "Cheiro fermentado",
        "objective": "Encarar quem flutua",
        "objectiveCopy": "Um idoso flutua sobre eles, com olhos que veem demais.",
        "home": "Buraco",
        "group": "Ino, Trakam e o idoso",
        "condition": "Diante de algo antigo",
        "art": "scene-fog",
        "prompt": "O que Ino nota primeiro no idoso?",
        "text": [
          "Acima do buraco, um idoso flutuava. Tinha cheiro fermentado, daqueles que até a neblina evita, e olhos sem brilho e sem cor definida.",
          "Eram olhos que viam demais — como se enxergassem não só os dois caídos, mas tudo o que eles poderiam ser.",
          "Ino entendeu, sem ninguém dizer, que aquele velho não era um velho. E que a conversa que vinha não seria uma conversa comum."
        ],
        "choices": [
          [
            "Os olhos sem cor",
            "Fixar no olhar que vê demais.",
            "Os olhos do idoso não têm brilho nem cor — mas veem tudo."
          ],
          [
            "O cheiro fermentado",
            "Notar o que a neblina evita.",
            "Esse não é o caminho do livro. No cânone, os olhos do idoso não têm brilho nem cor — mas veem tudo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "O fato de flutuar",
            "Aceitar o impossível diante dele.",
            "Esse não é o caminho do livro. No cânone, os olhos do idoso não têm brilho nem cor — mas veem tudo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "cap13",
    "label": "CAPÍTULO 13",
    "title": "ONDE ERRAR É INEVITÁVEL",
    "age": "16 anos",
    "place": "Diante do idoso",
    "scenes": [
      {
        "tag": "DIANTE DO IDOSO",
        "kicker": "PERDENDO DEFINIÇÃO",
        "heading": "Atravessar o chão",
        "objective": "Não se dissolver",
        "objectiveCopy": "Ino perde definição e atravessa o chão como se não fosse sólido.",
        "home": "Buraco",
        "group": "Ino, Trakam e o idoso",
        "condition": "Se desmaterializando",
        "art": "scene-smoke",
        "prompt": "Como Ino sente a própria dissolução?",
        "text": [
          "Diante do idoso, Ino começou a perder definição — as bordas do corpo falhando, como uma imagem que o mundo não conseguia mais desenhar.",
          "Ele atravessou o chão. Não caiu: deixou de ser sólido o bastante para o chão segurá-lo.",
          "O corpo dele não tinha mudado de peso. Era o mundo que tinha deixado de validá-lo."
        ],
        "choices": [
          [
            "Olhar as próprias mãos",
            "Ver a definição se perder.",
            "As mãos de Ino falham nas bordas. Ele está se desfazendo."
          ],
          [
            "Chamar por Trakam",
            "Buscar o irmão de Sairon com a voz.",
            "Esse não é o caminho do livro. No cânone, as mãos de Ino falham nas bordas. Ele está se desfazendo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Deixar-se apagar",
            "Parar de lutar contra a perda de definição.",
            "Esse não é o caminho do livro. No cânone, Ino atravessou o chão perdendo definição, mas resistiu — é essa resistência que o mantém na rota do livro. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "O FRASCO",
        "kicker": "PONTOS DE LUZ",
        "heading": "O que o mundo não decidiu",
        "objective": "Ser recolhido",
        "objectiveCopy": "O idoso recolhe os pontos de luz de Ino num frasco.",
        "home": "Buraco",
        "group": "Trakam e o idoso",
        "condition": "Dissolvido · guardado",
        "art": "scene-fog",
        "prompt": "Como acompanhar Ino dentro do frasco?",
        "text": [
          "Ino se desmaterializou em pontos de luz — como Sairon, mas sem a beleza da despedida. Era coleta, não transformação.",
          "O idoso recolheu os pontos num frasco. Não era o Ino que ele guardava: era o que o mundo ainda não tinha decidido que Ino seria.",
          "Existência tratada como possibilidade engarrafada. Para o idoso, pessoas eram frascos; para Trakam, aquilo era um crime."
        ],
        "choices": [
          [
            "Pensar em Sairon",
            "Comparar as duas luzes.",
            "Esse não é o caminho do livro. No cânone, trakam não aceita aquilo em silêncio. O confronto vem a seguir. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Ouvir Trakam",
            "Acompanhar a reação do porkidio.",
            "Trakam não aceita aquilo em silêncio. O confronto vem a seguir."
          ],
          [
            "Sentir o frasco",
            "Existir como possibilidade guardada.",
            "Esse não é o caminho do livro. No cânone, trakam não aceita aquilo em silêncio. O confronto vem a seguir. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      },
      {
        "tag": "DIANTE DO IDOSO",
        "kicker": "O CONFRONTO",
        "heading": "Direito é resistir",
        "objective": "Ouvir Trakam desafiar o idoso",
        "objectiveCopy": "Trakam pergunta se Sairon também foi só um frasco para ele.",
        "home": "Buraco",
        "group": "Trakam e o idoso",
        "condition": "Confronto · luto",
        "art": "scene-smoke",
        "prompt": "Como acompanhar o confronto de Trakam?",
        "text": [
          "Trakam confrontou o idoso com a pergunta que doía: Sairon também tinha sido apenas um frasco para ele?",
          "A resposta veio fria, burocrática, sem um pingo de luto: “direito” só existe enquanto algo consegue resistir à remoção.",
          "Era a filosofia de quem trata o mundo como um sistema a corrigir — e pessoas como erros removíveis. Trakam ouviu aquilo com o irmão morto na memória."
        ],
        "choices": [
          [
            "Ficar do lado da pergunta",
            "Sentir o peso do que Trakam perguntou.",
            "Esse não é o caminho do livro. No cânone, direito é resistir à remoção. Ino registra a regra do inimigo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Ouvir a resposta fria",
            "Guardar a definição de “direito” do idoso.",
            "Direito é resistir à remoção. Ino registra a regra do inimigo."
          ],
          [
            "Pensar no frasco",
            "Lembrar que Ino está guardado ali.",
            "Esse não é o caminho do livro. No cânone, direito é resistir à remoção. Ino registra a regra do inimigo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "cap14",
    "label": "CAPÍTULO 14",
    "title": "HORA DE SE LEVANTAR",
    "age": "16 anos",
    "place": "Diante do idoso",
    "scenes": [
      {
        "tag": "DE VOLTA",
        "kicker": "TRANSFORMADO",
        "heading": "Pele cinzenta, olhos vazios",
        "objective": "Reconhecer o novo corpo",
        "objectiveCopy": "Ino volta transformado, com cabelos que estremecem a realidade.",
        "home": "Buraco",
        "group": "Ino e o idoso",
        "condition": "Transformado · instável",
        "art": "scene-smoke",
        "prompt": "Como Ino encara o próprio corpo novo?",
        "text": [
          "Ino estava de volta, transformado: pele cinzenta e obscura, olhos vazios, cabelos tão longos que tocavam o chão.",
          "Os cabelos estremeciam a realidade ao redor, como se o corpo dele agora vazasse para fora das regras do mundo.",
          "Não era o Ino que entrou no frasco. Era o que o mundo, enfim, tinha decidido que ele seria — ou o que sobrou da decisão."
        ],
        "choices": [
          [
            "Olhar os cabelos no chão",
            "Ver o que toca e estremece a realidade.",
            "Esse não é o caminho do livro. No cânone, trakam não está ali. A resposta do idoso vem a seguir — e não consola. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Procurar o reflexo",
            "Querer ver o próprio rosto.",
            "Esse não é o caminho do livro. No cânone, trakam não está ali. A resposta do idoso vem a seguir — e não consola. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Pensar em Trakam",
            "Perguntar onde está o porkidio.",
            "Trakam não está ali. A resposta do idoso vem a seguir — e não consola."
          ]
        ],
        "correct": 2
      },
      {
        "tag": "DIANTE DO IDOSO",
        "kicker": "O BUMP",
        "heading": "Ele foi sozinho",
        "objective": "Ouvir a notícia",
        "objectiveCopy": "O idoso diz que Trakam foi buscar o bump sozinho.",
        "home": "Buraco",
        "group": "Ino e o idoso",
        "condition": "Transformado · preocupado",
        "art": "scene-fog",
        "prompt": "Como Ino recebe a notícia sobre Trakam?",
        "text": [
          "O idoso contou, com a calma de quem relata o clima: Trakam tinha ido buscar o “bump” sozinho.",
          "E completou, sem mudar o tom: o máximo que pode acontecer é ele morrer. Como se a morte de Trakam fosse um item de relatório.",
          "Ino, recém-devolvido ao mundo num corpo que não reconhecia, ouviu aquilo e sentiu a raiva subir."
        ],
        "choices": [
          [
            "Perguntar o que é o bump",
            "Exigir explicação do termo.",
            "Esse não é o caminho do livro. No cânone, trakam foi sozinho. Ino, preso ali, não pode ir atrás. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Temer por Trakam",
            "Imaginar o porkidio sozinho na missão.",
            "Trakam foi sozinho. Ino, preso ali, não pode ir atrás."
          ],
          [
            "Odiar a calma do idoso",
            "Reagir ao descaso dele.",
            "Esse não é o caminho do livro. No cânone, trakam foi sozinho. Ino, preso ali, não pode ir atrás. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      },
      {
        "tag": "DIANTE DO IDOSO",
        "kicker": "A AMEAÇA",
        "heading": "A boca apagada",
        "objective": "Ameaçar o idoso",
        "objectiveCopy": "Ino ameaça matá-lo; o idoso apaga sua boca com uma luz.",
        "home": "Buraco",
        "group": "Ino e o idoso",
        "condition": "Silenciado à força",
        "art": "scene-smoke",
        "prompt": "Como Ino reage ao ser silenciado?",
        "text": [
          "Ino ameaçou matar o idoso. Era a primeira vez que ele dizia aquilo a alguém — e dizia a sério.",
          "O idoso respondeu apagando a boca dele com uma luz que não atravessou o espaço: apenas apareceu, e a boca de Ino deixou de existir.",
          "Silenciado à força, Ino entendeu a distância entre ele e aquela criatura. Ainda."
        ],
        "choices": [
          [
            "Tentar falar mesmo assim",
            "Forçar a voz que não existe mais.",
            "Esse não é o caminho do livro. No cânone, a ameaça fica guardada. Ino não esquece quem o silenciou. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Guardar a ameaça",
            "Prometer a si mesmo que um dia...",
            "A ameaça fica guardada. Ino não esquece quem o silenciou."
          ],
          [
            "Pensar em Trakam",
            "Voltar a preocupação para o porkidio.",
            "Esse não é o caminho do livro. No cânone, a ameaça fica guardada. Ino não esquece quem o silenciou. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "cap15",
    "label": "CAPÍTULO 15",
    "title": "NEVERLAND",
    "age": "16 anos",
    "place": "Neverland",
    "scenes": [
      {
        "tag": "NEVERLAND",
        "kicker": "A PROMESSA",
        "heading": "Se conseguir o Bump, Sairon volta",
        "objective": "Carregar a promessa",
        "objectiveCopy": "Trakam lembra a promessa do idoso: o Bump traria Sairon de volta.",
        "home": "Neverland",
        "group": "Trakam sozinho",
        "condition": "Em missão · de luto",
        "art": "scene-fog",
        "prompt": "Como Trakam carrega a promessa?",
        "text": [
          "Sozinho em Neverland, Trakam repetia a promessa do idoso como quem segura uma corda: se conseguisse o Bump, Sairon voltaria.",
          "Era uma promessa feita por quem tratava pessoas como frascos — e, mesmo assim, era a única esperança que ele tinha.",
          "O irmão mais velho, que não conseguiu segurar Sairon na ponte, agora atravessava um mundo estranho para trazê-lo de volta."
        ],
        "choices": [
          [
            "Acreditar na promessa",
            "Segurar-se na palavra do idoso.",
            "Trakam acredita porque precisa. A promessa move cada passo dele."
          ],
          [
            "Desconfiar do idoso",
            "Saber que ele manipula pessoas.",
            "Esse não é o caminho do livro. No cânone, trakam acredita porque precisa. A promessa move cada passo dele. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Pensar em Sairon",
            "Lembrar do irmão como ele era.",
            "Esse não é o caminho do livro. No cânone, trakam acredita porque precisa. A promessa move cada passo dele. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "NEVERLAND",
        "kicker": "SEM MAPA",
        "heading": "O mapa ficou com Ino",
        "objective": "Encontrar o caminho",
        "objectiveCopy": "Sem o mapa de Cybergrad e sem civilização, Trakam está travado.",
        "home": "Neverland",
        "group": "Trakam sozinho",
        "condition": "Perdido · sem mapa",
        "art": "scene-broken",
        "prompt": "Como Trakam lida com a falta do mapa?",
        "text": [
          "O mapa de Cybergrad tinha ficado com Ino — e Ino estava com o idoso. Sem mapa e sem civilização por perto, Trakam não sabia nem para onde andar.",
          "Ele concluiu que, se não podia comprar nem roubar o Bump, precisaria descobrir a receita. E, para isso, de um alquimista.",
          "O porkidio da força, sozinho, precisava agora de conhecimento — a ferramenta que sempre foi de Ino."
        ],
        "choices": [
          [
            "Procurar civilização",
            "Buscar qualquer sinal de gente.",
            "Esse não é o caminho do livro. No cânone, sem receita e sem alquimista, a ideia é só um começo. Mas é um começo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Pensar na receita",
            "Considerar fabricar o Bump.",
            "Sem receita e sem alquimista, a ideia é só um começo. Mas é um começo."
          ],
          [
            "Culpar a separação",
            "Sentir a falta de Ino e do mapa.",
            "Esse não é o caminho do livro. No cânone, sem receita e sem alquimista, a ideia é só um começo. Mas é um começo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      },
      {
        "tag": "NEVERLAND · LAMA",
        "kicker": "O PAPEL ENCHARCADO",
        "heading": "O verdadeiro herói",
        "objective": "Ler a frase na lama",
        "objectiveCopy": "Um papel na lama diz que o herói escolhe ficar entre o perigo.",
        "home": "Neverland",
        "group": "Trakam sozinho",
        "condition": "Em missão · reflexivo",
        "art": "scene-river",
        "prompt": "O que Trakam faz com a frase do papel?",
        "text": [
          "Na lama, Trakam encontrou um papel encharcado com uma frase que parecia esperar por ele: o verdadeiro herói escolhe ficar entre o perigo.",
          "Não era um mapa, não era uma receita, não era o Bump. Era um espelho — do tipo que Rogharum e Neverland gostavam de deixar no caminho.",
          "Trakam leu, e seguiu. Ficar entre o perigo era, afinal, o que ele vinha fazendo desde a ponte."
        ],
        "choices": [
          [
            "Guardar o papel",
            "Levar a frase consigo.",
            "Esse não é o caminho do livro. No cânone, trakam continua a busca pelo Bump. O herói, se é que é, anda. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Pensar na ponte",
            "Ligar a frase ao dia em que tudo quebrou.",
            "Esse não é o caminho do livro. No cânone, trakam continua a busca pelo Bump. O herói, se é que é, anda. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Seguir em frente",
            "Não parar por uma frase.",
            "Trakam continua a busca pelo Bump. O herói, se é que é, anda."
          ]
        ],
        "correct": 2
      }
    ]
  },
  {
    "id": "cap16",
    "label": "CAPÍTULO 16",
    "title": "O FUNDAMENTO ERRADO",
    "age": "16 anos",
    "place": "Neverland",
    "scenes": [
      {
        "tag": "NEVERLAND · CAMINHO",
        "kicker": "FOGO AZUL NA MÃO",
        "heading": "Um companheiro de estrada",
        "objective": "Caminhar com o estranho",
        "objectiveCopy": "Um homem com fogo azul na mão caminha com Trakam.",
        "home": "Neverland",
        "group": "Trakam e o homem de fogo azul",
        "condition": "Acompanhado · intrigado",
        "art": "scene-fog",
        "prompt": "Como Trakam recebe o companheiro de estrada?",
        "text": [
          "Um homem com fogo azul queimando na mão passou a caminhar com Trakam, como se a estrada fosse dos dois desde sempre.",
          "Ele falava em enigmas, do tipo que não entrega a resposta — só muda a pergunta que a pessoa faz a si mesma.",
          "Trakam, que preferia respostas diretas e pão na mão, ouvia mesmo assim. Algo naquele homem merecia ser ouvido."
        ],
        "choices": [
          [
            "Perguntar quem ele é",
            "Querer um nome, pelo menos.",
            "Esse não é o caminho do livro. No cânone, os enigmas apontam para a floresta, para a criatura — e para o olho de Trakam. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Olhar o fogo azul",
            "Fixar na chama que não queima a mão.",
            "Esse não é o caminho do livro. No cânone, os enigmas apontam para a floresta, para a criatura — e para o olho de Trakam. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Ouvir os enigmas",
            "Deixar o homem falar.",
            "Os enigmas apontam para a floresta, para a criatura — e para o olho de Trakam."
          ]
        ],
        "correct": 2
      },
      {
        "tag": "NEVERLAND · CAMINHO",
        "kicker": "LIDO PELA METADE",
        "heading": "A criatura não atacou: leu",
        "objective": "Entender o que aconteceu na floresta",
        "objectiveCopy": "O homem explica que a criatura leu Trakam como páginas de um livro.",
        "home": "Neverland",
        "group": "Trakam e o homem de fogo azul",
        "condition": "Intrigado · inquieto",
        "art": "scene-smoke",
        "prompt": "Como Trakam recebe a explicação?",
        "text": [
          "O homem explicou, do jeito dele: a criatura da floresta não tinha atacado Trakam. Ela o tinha lido.",
          "Como quem lê só algumas páginas de um livro — e quem é lido pela metade passa a imaginar o resto, preenchendo os vazios com o que não aconteceu.",
          "Trakam pensou nas mortes em Neval Walts, no olho trocado, e sentiu o chão da própria história ficar menos firme."
        ],
        "choices": [
          [
            "Pensar nas páginas lidas",
            "Imaginar o que a criatura leu dele.",
            "Algumas páginas de Trakam foram lidas. O resto, ele mesmo imagina — talvez errado."
          ],
          [
            "Desconfiar do homem",
            "Perguntar como ele sabe disso.",
            "Esse não é o caminho do livro. No cânone, algumas páginas de Trakam foram lidas. O resto, ele mesmo imagina — talvez errado. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Pensar no olho",
            "Ligar a leitura ao olho que não é dele.",
            "Esse não é o caminho do livro. No cânone, algumas páginas de Trakam foram lidas. O resto, ele mesmo imagina — talvez errado. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "NEVERLAND · CAMINHO",
        "kicker": "O OLHO QUE MUDOU",
        "heading": "Ele ainda não viu como",
        "objective": "Aceitar a mudança",
        "objectiveCopy": "O olho de Trakam o mudou — e ele ainda não viu como.",
        "home": "Neverland",
        "group": "Trakam e o homem de fogo azul",
        "condition": "Mudado · sem saber como",
        "art": "scene-fog",
        "prompt": "O que Trakam faz com essa revelação?",
        "text": [
          "O homem foi direto no ponto final: o olho de Trakam o tinha mudado. E ele ainda não tinha visto como.",
          "Não era uma ameaça, nem uma promessa. Era um fato esperando o momento de se mostrar — como tudo naquele mundo.",
          "Trakam seguiu caminhando, com um olho que era dele e outro que talvez visse por outra pessoa."
        ],
        "choices": [
          [
            "Tocar o próprio olho",
            "Sentir o olho que não é dele.",
            "Esse não é o caminho do livro. No cânone, olho ou não, Sairon continua esperando. Trakam anda. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Perguntar como mudou",
            "Exigir a resposta completa.",
            "Esse não é o caminho do livro. No cânone, olho ou não, Sairon continua esperando. Trakam anda. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Seguir a missão",
            "Voltar o foco para o Bump.",
            "Olho ou não, Sairon continua esperando. Trakam anda."
          ]
        ],
        "correct": 2
      }
    ]
  },
  {
    "id": "cap17",
    "label": "CAPÍTULO 17",
    "title": "O CHAOS",
    "age": "16 anos",
    "place": "Diante do idoso",
    "scenes": [
      {
        "tag": "DE VOLTA AO IDOSO",
        "kicker": "ANTES DE DECIDIR",
        "heading": "Mover-se sem querer",
        "objective": "Controlar o próprio corpo",
        "objectiveCopy": "Ino percebe que se move antes de decidir se mover.",
        "home": "Buraco",
        "group": "Ino e o idoso",
        "condition": "Antecipando · instável",
        "art": "scene-smoke",
        "prompt": "Como Ino lida com o corpo que antecipa?",
        "text": [
          "De volta diante do idoso, Ino percebeu algo errado no próprio corpo: ele se movia antes de decidir se mover.",
          "Era como se o futuro chegasse um instante antes do presente, e o corpo obedecesse ao que ainda não tinha acontecido.",
          "O poder que despertara com o feixe de luz agora mexia com o tempo dentro dele."
        ],
        "choices": [
          [
            "Observar o próprio corpo",
            "Estudar o atraso entre querer e fazer.",
            "O corpo chega antes da decisão. Ino registra o fenômeno sem entender."
          ],
          [
            "Tentar frear",
            "Forçar o corpo a esperar a ordem.",
            "Esse não é o caminho do livro. No cânone, o corpo chega antes da decisão. Ino registra o fenômeno sem entender. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Perguntar ao idoso",
            "Exigir explicação do que está acontecendo.",
            "Esse não é o caminho do livro. No cânone, o corpo chega antes da decisão. Ino registra o fenômeno sem entender. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "FRAGMENTOS",
        "kicker": "O FUTURO EM PEDAÇOS",
        "heading": "Fogo azul e olhos no vazio",
        "objective": "Ver sem se perder",
        "objectiveCopy": "Ino vê fragmentos: Trakam caindo, olhos no vazio, algo observando.",
        "home": "Buraco",
        "group": "Ino e o idoso",
        "condition": "Vendo fragmentos",
        "art": "scene-fog",
        "prompt": "Em qual fragmento Ino fixa a atenção?",
        "text": [
          "Os fragmentos vieram sem ordem: Trakam caindo sob um fogo azul, olhos abertos no vazio, algo observando através dele.",
          "Não era uma visão limpa como a do Olho. Era caos — pedaços de futuro, de medo e de alucinação misturados sem etiqueta.",
          "Separar o real do imaginado, ali, era a diferença entre enxergar e enlouquecer."
        ],
        "choices": [
          [
            "Trakam caindo",
            "Fixar no porkidio sob o fogo azul.",
            "Trakam cai no fragmento. Se é futuro ou medo, Ino não sabe — e isso o assombra."
          ],
          [
            "Os olhos no vazio",
            "Olhar para os olhos que o encaram.",
            "Esse não é o caminho do livro. No cânone, trakam cai no fragmento. Se é futuro ou medo, Ino não sabe — e isso o assombra. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "O observador",
            "Procurar quem assiste por dentro dele.",
            "Esse não é o caminho do livro. No cânone, trakam cai no fragmento. Se é futuro ou medo, Ino não sabe — e isso o assombra. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "A SEGUNDA LIÇÃO",
        "kicker": "SEGURAR A ANTECIPAÇÃO",
        "heading": "Mundo desequilibrado",
        "objective": "Aprender a lição",
        "objectiveCopy": "O idoso chama de segunda lição: segurar a antecipação sem se perder.",
        "home": "Buraco",
        "group": "Ino e o idoso",
        "condition": "Em treinamento forçado",
        "art": "scene-smoke",
        "prompt": "Como Ino encara a segunda lição?",
        "text": [
          "O idoso chamou aquilo de segunda lição: o mundo estava desequilibrado, e Ino precisava aprender a segurar a antecipação sem se perder entre o real e o alucinatório.",
          "Não era um dom oferecido com carinho. Era um treinamento imposto por quem tratava pessoas como frascos e erros como tarefas.",
          "Ino, transformado, silenciado e vendo o futuro em pedaços, não tinha escolha senão aprender — ou se perder no caos."
        ],
        "choices": [
          [
            "Tentar segurar",
            "Praticar conter a antecipação.",
            "Segurar é difícil e instável. Mas é o que a lição exige, e Ino tenta."
          ],
          [
            "Desconfiar da lição",
            "Perguntar a quem esse treino serve.",
            "Esse não é o caminho do livro. No cânone, segurar é difícil e instável. Mas é o que a lição exige, e Ino tenta. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Pensar em Trakam",
            "Lembrar por quem precisa continuar inteiro.",
            "Esse não é o caminho do livro. No cânone, segurar é difícil e instável. Mas é o que a lição exige, e Ino tenta. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "cap18",
    "label": "CAPÍTULO 18",
    "title": "O PILAR INDEFINIDO ☯️",
    "age": "16 anos",
    "place": "Diante do idoso",
    "scenes": [
      {
        "tag": "DIANTE DO IDOSO",
        "kicker": "VIVO OU NÃO",
        "heading": "Desistir do Bump por hoje",
        "objective": "Ser examinado",
        "objectiveCopy": "O idoso tenta verificar se Ino está vivo e desiste do Bump por hoje.",
        "home": "Buraco",
        "group": "Ino e o idoso",
        "condition": "Examinado · incerto",
        "art": "scene-fog",
        "prompt": "Como Ino suporta o exame do idoso?",
        "text": [
          "O idoso tentou verificar se Ino estava vivo — como quem confere um item de inventário, não uma pessoa.",
          "Depois de tanto caos, ele desistiu do Bump por hoje, com o cansaço de quem adia uma tarefa burocrática.",
          "Ino, entre o vivo e o indefinido, percebeu que até o carrasco dele tinha limites — e vícios."
        ],
        "choices": [
          [
            "Ficar imóvel",
            "Deixar o exame acontecer.",
            "O exame não conclui nada definitivo. Ino continua indefinido para ele."
          ],
          [
            "Provocar o idoso",
            "Testar os limites dele.",
            "Esse não é o caminho do livro. No cânone, o exame não conclui nada definitivo. Ino continua indefinido para ele. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Pensar no Bump",
            "Ligar o cansaço dele à substância.",
            "Esse não é o caminho do livro. No cânone, o exame não conclui nada definitivo. Ino continua indefinido para ele. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "A CHEGADA",
        "kicker": "LUPYTER, O OBSERVADOR",
        "heading": "O espaço se curva",
        "objective": "Encarar a hierarquia",
        "objectiveCopy": "Lupyter chega, a pele de idoso de Lucky se desfaz.",
        "home": "Buraco",
        "group": "Ino, Lucky e Lupyter",
        "condition": "Diante do superior",
        "art": "scene-smoke",
        "prompt": "O que Ino nota na chegada de Lupyter?",
        "text": [
          "Então Lupyter chegou — o Observador. E o espaço se curvou por hierarquia, como se a realidade reconhecesse quem mandava.",
          "Diante dele, a pele de idoso se desfez: o velho era Lucky, um corretor de bugs subordinado, agora exposto diante do chefe.",
          "Ino assistia à máscara cair e entendia, enfim, a estrutura: havia quem corrigia, quem observava — e quem era o erro."
        ],
        "choices": [
          [
            "Olhar Lucky sem a pele",
            "Ver o corretor por trás do idoso.",
            "Sem a pele de velho, Lucky é menor do que parecia. E tem medo."
          ],
          [
            "Olhar Lupyter",
            "Medir o Observador.",
            "Esse não é o caminho do livro. No cânone, sem a pele de velho, Lucky é menor do que parecia. E tem medo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Sentir a hierarquia",
            "Notar como o mundo reage a ele.",
            "Esse não é o caminho do livro. No cânone, sem a pele de velho, Lucky é menor do que parecia. E tem medo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "A REPREENSÃO",
        "kicker": "ELIMINAR O TILT",
        "heading": "A garrafa de Bump",
        "objective": "Ouvir a verdade",
        "objectiveCopy": "Lupyter revela a missão e o vício de Lucky em Bump.",
        "home": "Buraco",
        "group": "Ino, Lucky e Lupyter",
        "condition": "Diante da revelação",
        "art": "scene-smoke",
        "prompt": "Qual revelação pesa mais para Ino?",
        "text": [
          "Lupyter repreendeu Lucky sem elevar o tom: ele deveria ser um corretor de bugs, e Ino devia eliminar o Tilt — não morrer.",
          "A missão original, enfim dita em voz alta: o irmão de consideração de Ino era o alvo. Ino era a ferramenta que falhou.",
          "Então Lupyter jogou aos pés de Lucky uma garrafa de Bump concentrado, expondo o vício: para humanos é só bebida; para seres como eles, é veneno — e Lucky bebia para se sentir comum."
        ],
        "choices": [
          [
            "A missão sobre Tilt",
            "Fixar no que devia ter feito.",
            "Eliminar o Tilt. A frase fica gravada em Ino como uma lâmina."
          ],
          [
            "O vício de Lucky",
            "Ver o corretor exposto pelo chefe.",
            "Esse não é o caminho do livro. No cânone, eliminar o Tilt. A frase fica gravada em Ino como uma lâmina. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Ser a ferramenta",
            "Entender o papel que lhe deram.",
            "Esse não é o caminho do livro. No cânone, eliminar o Tilt. A frase fica gravada em Ino como uma lâmina. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "cap19",
    "label": "CAPÍTULO 19",
    "title": "SEM LAR",
    "age": "16 anos",
    "place": "Acima da ponte",
    "scenes": [
      {
        "tag": "LEVITANDO",
        "kicker": "VISTA DE CIMA",
        "heading": "Dois javalis sob a ponte",
        "objective": "Ver a própria história de fora",
        "objectiveCopy": "Lucky faz Ino levitar e mostra a briga na ponte, vista de cima.",
        "home": "Acima da ponte",
        "group": "Ino e Lucky",
        "condition": "Fora do tempo",
        "art": "bridge-scene",
        "prompt": "Como Ino vê a cena da ponte de cima?",
        "text": [
          "Lucky fez Ino levitar e mostrou, lá embaixo, dois javalis humanoides lutando sob a ponte.",
          "Era a cena do pão disputado — Trakam e Sairon brigando, Ino imóvel — agora vista de cima e de fora do tempo, como um registro arquivado.",
          "Ver a própria história como espectador doeu de um jeito novo: ali embaixo, ele ainda não sabia de nada do que viria."
        ],
        "choices": [
          [
            "Procurar a si mesmo",
            "Achar o Ino imóvel na cena.",
            "Esse não é o caminho do livro. No cânone, os irmãos brigam pelo pão, vivos e inteiros. A cena guarda o que se perdeu. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Olhar os irmãos",
            "Ver Trakam e Sairon brigando de novo.",
            "Os irmãos brigam pelo pão, vivos e inteiros. A cena guarda o que se perdeu."
          ],
          [
            "Desviar os olhos",
            "Não suportar rever aquilo.",
            "Esse não é o caminho do livro. No cânone, os irmãos brigam pelo pão, vivos e inteiros. A cena guarda o que se perdeu. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      },
      {
        "tag": "LEVITANDO",
        "kicker": "A NEGAÇÃO",
        "heading": "Eu não sou um Porkideo",
        "objective": "Negar o que é",
        "objectiveCopy": "Diante da cena, Ino nega a própria natureza.",
        "home": "Acima da ponte",
        "group": "Ino e Lucky",
        "condition": "Em negação · exposto",
        "art": "scene-fog",
        "prompt": "Como Ino sustenta a negação?",
        "text": [
          "Diante da cena, a negação saiu antes do pensamento: ele não era um porkidio. Não era aquilo lá embaixo.",
          "Era a frase de uma vida inteira — rejeitado pelos humanos pelo focinho, pelos porkidios por parecer humano demais, Ino aprendeu a negar os dois lados.",
          "Lucky ouviu a negação com a calma de quem já sabia a resposta, e preparou a revelação seguinte."
        ],
        "choices": [
          [
            "Repetir a negação",
            "Insistir que não é um deles.",
            "A frase se repete, mas a cena lá embaixo não muda. Ino continua entre dois povos."
          ],
          [
            "Olhar o próprio corpo",
            "Comparar-se aos javalis da ponte.",
            "Esse não é o caminho do livro. No cânone, a frase se repete, mas a cena lá embaixo não muda. Ino continua entre dois povos. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Esperar a resposta de Lucky",
            "Sentir que vem algo pior.",
            "Esse não é o caminho do livro. No cânone, a frase se repete, mas a cena lá embaixo não muda. Ino continua entre dois povos. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "LEVITANDO",
        "kicker": "O PREÇO",
        "heading": "Memórias que desaparecem",
        "objective": "Ouvir o efeito colateral",
        "objectiveCopy": "Cada uso de poder mistura e apaga as memórias de Ino.",
        "home": "Acima da ponte",
        "group": "Ino e Lucky",
        "condition": "Diante do preço",
        "art": "scene-smoke",
        "prompt": "Como Ino recebe o preço dos poderes?",
        "text": [
          "Lucky revelou o efeito colateral sem rodeios: cada vez que Ino usa seus poderes, suas memórias se misturam e desaparecem.",
          "O feixe, a dissolução, a antecipação — cada uso cobrava um pedaço de quem ele era. Quanto mais forte, menos Ino.",
          "E então, como resposta, a memória veio inteira por um instante: Sairon, o sangue, o chão, a ponte, a amizade. Tudo o que ele não podia perder."
        ],
        "choices": [
          [
            "Segurar as lembranças",
            "Repetir os nomes para não esquecer.",
            "Sairon, Trakam, a ponte, a amizade. Ino segura os nomes com força."
          ],
          [
            "Pensar no nome errado",
            "Ligar o preço à pedra gravada.",
            "Esse não é o caminho do livro. No cânone, sairon, Trakam, a ponte, a amizade. Ino segura os nomes com força. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Temer o próximo uso",
            "Entender o que cada poder custa.",
            "Esse não é o caminho do livro. No cânone, sairon, Trakam, a ponte, a amizade. Ino segura os nomes com força. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "cap20",
    "label": "CAPÍTULO 20",
    "title": "MASCARA QUEBRADA",
    "age": "16 anos",
    "place": "Never Lands",
    "scenes": [
      {
        "tag": "NEVER LANDS · MONTANHAS",
        "kicker": "A DESCIDA",
        "heading": "Montanhas que descem",
        "objective": "Sair das montanhas",
        "objectiveCopy": "Trakam e Shidda tentam sair enquanto as montanhas descem sobre eles.",
        "home": "Never Lands",
        "group": "Trakam e Shidda",
        "condition": "Ferido · em fuga",
        "art": "scene-broken",
        "prompt": "Como acompanhar a descida de Trakam e Shidda?",
        "text": [
          "Em Never Lands, as montanhas desciam sobre Trakam e Shidda, o mago exilado, enquanto os dois tentavam sair dali.",
          "Shidda usava fogo, segurava vinhas e improvisava saída onde não havia caminho. \"Bora, mano, segura firme que a gente sai dessa\", ele gritava — um parceiro de verdade, do tipo que Trakam não tinha desde Sairon, e o primeiro vínculo real dele depois do irmão.",
          "Trakam estava ferido, com sangue azul cobrindo os olhos, e mesmo assim continuava descendo."
        ],
        "choices": [
          [
            "Acompanhar Shidda",
            "Ver o mago improvisar a saída.",
            "Fogo, vinhas e improviso: Shidda abre caminho onde a montanha fecha."
          ],
          [
            "Olhar o ferimento de Trakam",
            "Ver o sangue azul nos olhos dele.",
            "Esse não é o caminho do livro. No cânone, fogo, vinhas e improviso: Shidda abre caminho onde a montanha fecha. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Olhar as montanhas",
            "Medir o tamanho da ameaça.",
            "Esse não é o caminho do livro. No cânone, fogo, vinhas e improviso: Shidda abre caminho onde a montanha fecha. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "NEVER LANDS · DESCIDA",
        "kicker": "O SKATE DE PEDRA",
        "heading": "Não carregar sozinho",
        "objective": "Descer com Shidda",
        "objectiveCopy": "Shidda transforma uma pedra num skate sem rodas e segura a mão de Trakam.",
        "home": "Never Lands",
        "group": "Trakam e Shidda",
        "condition": "Ferido · amparado",
        "art": "scene-river",
        "prompt": "O que pesa mais na descida?",
        "text": [
          "Shidda transformou uma pedra num skate sem rodas e desceu a montanha com Trakam ferido, do jeito impossível que só ele faria.",
          "Trakam temia não conseguir o Bump — falhar com Sairon de novo, agora com a promessa na mão.",
          "Shidda segurou a mão dele e disse o que ninguém tinha dito: \"Lek, tu não precisa carregar isso sozinho.\""
        ],
        "choices": [
          [
            "A mão segurada",
            "Fixar no gesto de Shidda.",
            "A mão segurada diz tudo: Trakam tem um parceiro de novo."
          ],
          [
            "O medo do Bump",
            "Sentir o peso da promessa.",
            "Esse não é o caminho do livro. No cânone, a mão segurada diz tudo: Trakam tem um parceiro de novo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "O skate de pedra",
            "Admirar o improviso de Shidda.",
            "Esse não é o caminho do livro. No cânone, a mão segurada diz tudo: Trakam tem um parceiro de novo. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 0
      },
      {
        "tag": "NEVER LANDS · CÉU",
        "kicker": "O TREMOR",
        "heading": "O céu muda de forma",
        "objective": "Levantar-se",
        "objectiveCopy": "O céu muda de um jeito que não é clima, e Trakam se levanta causando um tremor.",
        "home": "Never Lands",
        "group": "Trakam e Shidda",
        "condition": "Ferido · se levantando",
        "art": "scene-smoke",
        "prompt": "Como fechar o capítulo diante do céu que muda?",
        "text": [
          "Então o céu mudou de forma — de um jeito que não parecia climático, como se algo acima tivesse decidido intervir na cena.",
          "Trakam, ferido, de sangue azul nos olhos, se levantou. E o chão tremeu com ele.",
          "O capítulo termina ali: o porkidio de pé diante de um céu errado, com Shidda ao lado e a promessa ainda por cumprir."
        ],
        "choices": [
          [
            "Olhar o céu",
            "Encarar a forma que não é clima.",
            "Esse não é o caminho do livro. No cânone, trakam de pé, causando tremor. A força dele responde a algo maior. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ],
          [
            "Olhar Trakam de pé",
            "Ver o ferido se levantar.",
            "Trakam de pé, causando tremor. A força dele responde a algo maior."
          ],
          [
            "Olhar Shidda",
            "Ver quem fica ao lado dele.",
            "Esse não é o caminho do livro. No cânone, trakam de pé, causando tremor. A força dele responde a algo maior. Escolher isto abriria um desvio da história — um final alternativo futuro —, então a rota canônica não avança por aqui."
          ]
        ],
        "correct": 1
      }
    ]
  }
];
