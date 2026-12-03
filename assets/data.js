/* ==========================================================================
   Dados completos da Apresentação de 15 minutos
   Artigo: Metzger et al. (Nature, 2023) — Neuroprótese Multimodal de Fala
   Todos os números, métricas e coordenadas verificados direto do PDF original.
   ========================================================================== */

const PRESENTATION_DATA = {
  meta: {
    articleTitlePt: "Neuroprótese de Alto Desempenho para Decodificação de Fala e Controle de Avatar",
    articleTitleEn: "A high-performance neuroprosthesis for speech decoding and avatar control",
    authors: "Sean L. Metzger, Kaylo T. Littlejohn, Alexander B. Silva, David A. Moses, Margaret P. Seaton, ..., Gopala K. Anumanchipalli & Edward F. Chang",
    institution: "UCSF (Weill Institute for Neuroscience) & UC Berkeley",
    journal: "Nature • Vol. 620 • 31 de Agosto de 2023 • pp. 1037–1046",
    doi: "10.1038/s41586-023-06443-4",
    totalMinutes: 15
  },

  slides: [
    /* ================================================================
       SLIDE 1 — CAPA & VISÃO GERAL
       ================================================================ */
    {
      id: "cover",
      shortLabel: "1. Capa",
      kicker: "Apresentação de Artigo • Interface Cérebro-Máquina",
      timeRange: "00:00 – 00:45",
      durationSec: 45,
      title: "Neuroprótese de Alto Desempenho para Decodificação de Fala e Controle de Avatar",
      subtitle: "Como um implante cortical de superfície devolveu texto, voz personalizada e expressões faciais em tempo real após 18 anos de paralisia.",
      type: "cover",
      notes: "Boa noite/bom dia, professora e colegas. Hoje vou apresentar o artigo publicado na revista Nature em agosto de 2023, do laboratório de Edward Chang (UCSF). O objetivo central do trabalho foi criar uma Interface Cérebro-Máquina multimodal — capaz de traduzir a atividade cerebral de uma paciente com paralisia severa da fala em três saídas simultâneas: texto em tela, voz audível personalizada e um avatar facial 3D. Ao longo destes 15 minutos, vou contextualizar rapidamente o caso clínico e focar principalmente em explicar, parte por parte, cada uma das 5 figuras principais do artigo."
    },

    /* ================================================================
       SLIDE 2 — CONTEXTO CLÍNICO E BASES DE NEUROCIÊNCIA
       ================================================================ */
    {
      id: "context",
      shortLabel: "2. Contexto",
      kicker: "Bases Clínicas e Neuroanatômicas",
      timeRange: "00:45 – 02:00",
      durationSec: 75,
      title: "Quem é a participante e como o cérebro é lido?",
      subtitle: "Entendendo o caso clínico (anartria após AVC), a diferença entre falar em silêncio e imaginar, e o implante ECoG.",
      type: "context",
      notes: "Antes de entrar nas figuras, três conceitos básicos de neurociência tornam o artigo todo muito mais fácil de entender. Primeiro, a paciente (código Bravo-3, 47 anos): aos 30 anos ela sofreu um AVC no tronco encefálico, na região da ponte. Isso bloqueou os comandos motores que descem do cérebro para o corpo e para os músculos da fala — causando tetraplegia e anartria (incapacidade de articular palavras). Porém, a cognição e o córtex cerebral dela estão intactos (29/30 no Mini-Exame do Estado Mental). Segundo, a tarefa usada: 'tentativa de fala silenciosa'. Não é apenas pensar na frase — ela realmente tenta mexer língua, lábios e mandíbula, gerando comandos elétricos reais no córtex sensório-motor. Terceiro, o sensor: em vez de agulhas que penetram o tecido cerebral, usaram uma película flexível de ECoG com 253 eletrodos apoiada sobre a superfície do hemisfério esquerdo, cobrindo o giro pré-central (motor, em azul), o giro pós-central (somatossensorial, em vermelho) e parte do lobo temporal (em verde). Do sinal elétrico, eles extraem principalmente a atividade gama alta (HGA, 70–150 Hz), que reflete o disparo local dos neurônios logo abaixo de cada eletrodo."
    },

    /* ================================================================
       SLIDE 3 — FIGURA 1 (a, b, c, d)
       ================================================================ */
    {
      id: "fig1",
      shortLabel: "3. Fig. 1",
      kicker: "Figura 1 • Visão Geral do Sistema e Implante",
      timeRange: "02:00 – 04:00",
      durationSec: 120,
      title: "Figura 1 — Decodificação multimodal da fala na paralisia do trato vocal",
      subtitle: "Do AVC no tronco encefálico à placa de 253 eletrodos e aos primeiros sinais motores no córtex.",
      type: "figure",
      figureId: "fig1",
      fullImg: "assets/figures/fig1.png",
      captionShort: "Fig. 1 original (Metzger et al., Nature 2023, p. 1038) — Clique em qualquer painel (a–d) na imagem ou nas abas ao lado.",
      defaultPanel: "overview",
      panels: [
        {
          id: "overview",
          tabLabel: "Geral",
          badge: "Visão Geral • Fig. 1",
          heading: "O panorama completo do experimento",
          what: "A Figura 1 apresenta o sistema inteiro de ponta a ponta: como o sinal sai do cérebro e vira comunicação (a), onde está a lesão do AVC (b), onde a placa de eletrodos foi colocada (c) e a prova inicial de que o córtex ainda responde separadamente a mandíbula, lábios e língua (d).",
          bullets: [
            "<strong>Fluxo lógico da figura:</strong> primeiro o esquema geral do sistema (a), depois a anatomia clínica (b e c), e por fim a validação fisiológica básica (d).",
            "<strong>Ideia central:</strong> mesmo 18 anos sem falar, o córtex cerebral mantém 'vivos' os comandos motores da fala."
          ],
          takeaway: "Use a sequência A → B → C → D para guiar a plateia: primeiro mostre o que o sistema faz, depois onde está o problema, onde está o implante e a prova de que o sinal existe.",
          analogy: "Pense no cérebro como uma central telefônica que continua funcionando perfeitamente, mas o cabo principal no tronco encefálico foi rompido. O implante 'lê' a ligação direto na central e envia para um computador.",
          cue: "Na Figura 1 temos a arquitetura geral do trabalho. Vou detalhar cada um dos quatro painéis, de A até D."
        },
        {
          id: "a",
          tabLabel: "A",
          badge: "Painel 1a • Arquitetura do Sistema",
          heading: "Fluxo completo: do cérebro às 3 modalidades de saída",
          box: { left: 0.17, top: 0.0, width: 55.14, height: 97.82 },
          img: "assets/figures/fig1_a.png",
          what: "Desenho esquemático de toda a Interface Cérebro-Máquina. No topo à direita, a paciente tenta falar silenciosamente a frase 'Good to see you again' (Bom te ver de novo).",
          bullets: [
            "<strong>Captação (linha verde):</strong> a placa de 253 eletrodos sobre o córtex envia a atividade elétrica por um conector no crânio até <strong>três redes neurais profundas</strong> (caixas cinzas embaixo).",
            "<strong>Ramo roxo (Texto):</strong> a 1ª rede prevê probabilidades de <strong>fonemas</strong> (g, d, s, u...) e escreve o texto na tela.",
            "<strong>Ramo azul escuro (Voz):</strong> a 2ª rede gera <strong>características sonoras</strong> (espectrograma) e sintetiza áudio no alto-falante.",
            "<strong>Ramo azul claro (Avatar):</strong> os <strong>gestos articulatórios</strong> (movimentos de língua, lábios e mandíbula) animam o rosto 3D na tela — seja diretamente do cérebro (seta tracejada) ou sincronizados pelo áudio."
          ],
          takeaway: "Um único implante alimenta três canais complementares: ler (texto), ouvir (voz) e ver (rosto animado).",
          cue: "No painel A, acompanhamos o caminho do sinal pela linha verde: quando a paciente tenta dizer 'Good to see you again' em silêncio, os 253 eletrodos enviam os sinais para três modelos de deep learning. O ramo roxo prevê fonemas para gerar texto; o azul escuro cria o som da voz; e o azul claro traduz os gestos da boca para animar o avatar na tela."
        },
        {
          id: "b",
          tabLabel: "B",
          badge: "Painel 1b • Neuroimagem Clínica",
          heading: "Ressonância magnética mostrando o AVC na ponte",
          box: { left: 56.17, top: 0.0, width: 20.48, height: 28.84 },
          img: "assets/figures/fig1_b.png",
          what: "Exame de ressonância magnética em corte sagital (vista lateral do meio da cabeça) do cérebro da participante.",
          bullets: [
            "<strong>Seta vermelha:</strong> aponta para um afinamento/atrofia clara na região da <strong>ponte</strong> (parte do tronco encefálico), sequela do AVC da artéria basilar ocorrido 18 anos antes.",
            "<strong>O que está preservado:</strong> repare que todo o córtex cerebral acima do tronco está estruturalmente intacto.",
            "<strong>Consequência funcional:</strong> as vias motoras descendentes foram interrompidas na ponte — o cérebro planeja a fala, mas a ordem não chega aos músculos."
          ],
          takeaway: "A lesão está no 'cabo de saída' (ponte), não no 'centro de comando' (córtex) — por isso uma neuroprótese cortical é possível.",
          cue: "No painel B, esta ressonância lateral explica por que ela perdeu a fala: a seta vermelha aponta para a atrofia na ponte, no tronco encefálico, causada pelo AVC há 18 anos. O córtex lá em cima está preservado, mas a passagem do sinal para os músculos foi bloqueada."
        },
        {
          id: "c",
          tabLabel: "C",
          badge: "Painel 1c • Posição do Implante",
          heading: "Grade de 253 eletrodos ECoG sobre o hemisfério esquerdo",
          box: { left: 76.59, top: 0.19, width: 23.28, height: 28.71 },
          img: "assets/figures/fig1_c.png",
          what: "Reconstrução 3D em ressonância magnética do hemisfério esquerdo da participante, com os pontinhos pretos indicando exatamente cada um dos 253 eletrodos.",
          bullets: [
            "<strong>Localização estratégica:</strong> centrada sobre o <strong>Sulco Central</strong>, cobrindo o córtex sensório-motor (SMC) responsável por lábios, língua, mandíbula e laringe, além de parte do giro temporal superior.",
            "<strong>Alta densidade:</strong> os eletrodos têm apenas 3 mm de distância de centro a centro — muito mais densos que placas clínicas antigas.",
            "<strong>Subdural (não penetrante):</strong> fica apoiada na superfície pial do cérebro, o que traz grande estabilidade e menor dano ao tecido."
          ],
          takeaway: "Alta densidade (253 canais) + cobertura ampla do córtex da fala foi uma das grandes chaves para o salto de desempenho.",
          cue: "No painel C vemos a reconstrução 3D do hemisfério esquerdo da paciente. Cada ponto preto é um eletrodo da matriz de 253 canais, posicionada bem sobre o sulco central — exatamente onde ficam as áreas que comandam os movimentos da boca e da fala."
        },
        {
          id: "d",
          tabLabel: "D",
          badge: "Painel 1d • Validação Fisiológica",
          heading: "Cada movimento ativa eletrodos diferentes na grade!",
          box: { left: 56.17, top: 28.9, width: 42.08, height: 71.1 },
          img: "assets/figures/fig1_d.png",
          what: "Experimento simples de prova de conceito dividido em três faixas verticais (topo, meio e base) para três movimentos tentados: abrir mandíbula (marrom), lábios para frente/trás (azul) e língua para cima/baixo (verde).",
          bullets: [
            "<strong>Topo (Esquema anatômico):</strong> mostra qual movimento a paciente tentou fazer (sem conseguir mexer normalmente na prática).",
            "<strong>Meio (Mapas de ativação):</strong> representam a grade de eletrodos. Círculos maiores e mais escuros são os <strong>20% eletrodos com maior ativação</strong> (HGA). Note como o 'foco' muda de lugar: mandíbula nas bordas (marrom), lábios na parte superior-central (azul), língua no meio (verde)!",
            "<strong>Base (Curvas no tempo):</strong> mostram a atividade cortical (HGA em z-score, de −2s a +2s ao redor do pico em 0s) para os <strong>3 eletrodos circulados com quadradinho preto</strong>. No eletrodo da mandíbula, só a curva marrom dispara alto; no dos lábios, dispara a azul; no da língua, dispara a verde!"
          ],
          takeaway: "Prova direta de que, após 18 anos de paralisia, o cérebro ainda gera padrões elétricos distintos e claros para cada articulador.",
          analogy: "É como observar um piano visto de cima: tentar mexer a mandíbula, os lábios ou a língua aperta 'teclas' (eletrodos) em regiões bem diferentes do córtex.",
          cue: "O painel D é muito bonito porque mostra a base biológica de tudo. No topo, pediram três movimentos simples: abrir a mandíbula (marrom), mexer os lábios (azul) e mexer a língua (verde). No meio, vemos a grade de eletrodos: cada movimento acende um grupo diferente de eletrodos. E embaixo, olhando um único eletrodo destacado em cada mapa, vemos o pico da atividade neural (HGA) no instante zero — a linha marrom só sobe na mandíbula, a azul nos lábios e a verde na língua. Ou seja: os sinais são nítidos e separáveis!"
        }
      ],
      notes: "Meta: 2 minutos neste slide. Não corra no painel D — professores de neurociência adoram ver que o aluno entendeu o eixo do tempo (-2s a +2s) e que HGA z-score mede quanto a atividade subiu acima da linha de base normal."
    },

    /* ================================================================
       SLIDE 4 — FIGURA 2 (PARTE 1: a, b, c, d, e)
       ================================================================ */
    {
      id: "fig2_part1",
      shortLabel: "4. Fig. 2 (a–e)",
      kicker: "Figura 2 (Parte 1) • Decodificação de Texto em Tempo Real",
      timeRange: "04:00 – 06:00",
      durationSec: 120,
      title: "Figura 2 (a–e) — Como o cérebro vira texto rápido e preciso",
      subtitle: "O algoritmo de fonemas (a), taxas de erro comparadas ao acaso (b–d) e o salto de velocidade para 78 palavras/min (e).",
      type: "figure",
      figureId: "fig2",
      fullImg: "assets/figures/fig2.png",
      captionShort: "Fig. 2 original (Metzger et al., Nature 2023, p. 1039) — Foco nos painéis a–e (painéis f–h no próximo slide).",
      defaultPanel: "a",
      focusPanels: ["a", "b", "c", "d", "e"],
      panels: [
        {
          id: "overview",
          tabLabel: "Geral",
          badge: "Visão Geral • Fig. 2",
          heading: "Avaliação completa do decodificador de texto",
          what: "A Figura 2 testa o sistema em 249 frases inéditas (nunca vistas no treino!) dentro de um vocabulário geral de 1.024 palavras. Neste slide vamos focar nos painéis A até E (como funciona + precisão + velocidade).",
          bullets: [
            "<strong>A:</strong> o passo a passo computacional (RNN + CTC + Modelo de Linguagem).",
            "<strong>B, C, D:</strong> taxas de erro de fonemas (PER), palavras (WER) e letras (CER) — <em>quanto mais baixo, melhor</em>.",
            "<strong>E:</strong> velocidade de comunicação em palavras por minuto (WPM) — <em>quanto mais alto, melhor</em>."
          ],
          takeaway: "O grande segredo da velocidade e flexibilidade foi decodificar <strong>fonemas</strong> (39 sons básicos) em vez de palavras inteiras.",
          cue: "Agora chegamos à Figura 2, que mostra os resultados da decodificação de texto em tempo real. Vamos dividi-la em duas partes: primeiro os painéis A até E — como funciona, os erros e a velocidade."
        },
        {
          id: "a",
          tabLabel: "A",
          badge: "Painel 2a • Algoritmo de Texto",
          heading: "Da atividade neural até a frase escolhida na tela",
          box: { left: 0.24, top: 0.13, width: 99.76, height: 23.17 },
          img: "assets/figures/fig2_a.png",
          what: "Mostra as 4 etapas que transformam sinais elétricos do cérebro em uma frase escrita em inglês (exemplo: 'Where was...').",
          bullets: [
            "<strong>1. RNN Bidirecional (barra laranja):</strong> rede neural recorrente que lê os sinais cerebrais ao longo do tempo e gera uma matriz de probabilidades (quadro preto e branco) para os <strong>39 fonemas + silêncio (Ø)</strong>. Quadrados pretos = alta probabilidade naquele instante.",
            "<strong>2. CTC Beam Search (círculos ligados):</strong> resolve um problema difícil — como a fala é silenciosa, não sabemos exatamente quando cada som começa ou termina! O CTC colapsa repetições (ex: <code>w-w-ε-r</code> vira o som de 'where').",
            "<strong>3. Conversão Fonema → Texto:</strong> transforma os sons em palavras candidatas válidas do vocabulário ('Wear was...', 'Where was...', 'Was was...').",
            "<strong>4. Modelo de Linguagem (n-gram):</strong> avalia qual frase faz mais sentido gramaticalmente — e destaca <strong>'Where was...'</strong> como vencedora!"
          ],
          takeaway: "A rede neural decodifica os sons do cérebro e o modelo de linguagem atua como um 'corretor contextual' inteligente.",
          analogy: "É parecido com o corretor automático do celular combinado com reconhecimento de voz: primeiro o cérebro diz os sons ('uér uóz'), e o modelo de linguagem decide que 'Where was' faz muito mais sentido do que 'Wear was'.",
          cue: "No painel A, da esquerda para a direita: os sinais do córtex entram numa rede neural recorrente bidirecional (em laranja), que estima a probabilidade de cada um dos 39 fonemas a cada instante — esses blocos pretos no gráfico. Depois, o algoritmo CTC Beam Search monta a sequência de sons mais provável, converte esses fonemas em palavras candidatas (como 'Wear was' e 'Where was') e um modelo de linguagem escolhe a frase mais natural no contexto: 'Where was...'."
        },
        {
          id: "b",
          tabLabel: "B",
          badge: "Painel 2b • Erro de Fonemas (PER)",
          heading: "PER: O cérebro faz a maior parte do trabalho!",
          box: { left: 0.31, top: 25.27, width: 32.14, height: 37.26 },
          img: "assets/figures/fig2_b.png",
          what: "Gráfico de caixas (boxplot) mostrando a Taxa de Erro de Fonemas (PER % — quanto MENOR, melhor) em 3 condições diferentes.",
          bullets: [
            "<strong>Chance (~77% erro):</strong> controle estatístico feito embaralhando os dados neurais (equivale a chutar).",
            "<strong>Neural decoding alone (29,4% erro):</strong> desempenho usando <em>apenas</em> a rede neural lendo o cérebro, SEM vocabulário restrito e SEM modelo de linguagem!",
            "<strong>Real-time results (18,5% erro):</strong> sistema completo em tempo real (melhora só mais 10,9 pontos percentuais).",
            "<strong>Asteriscos (****):</strong> significam <em>P</em> &lt; 0,0001 — ou seja, chance praticamente nula de ser coincidência."
          ],
          takeaway: "Este controle é essencial: prova que a IA não está 'inventando frases sozinha' — o sinal cerebral já carrega a maior parte da informação fonética!",
          cue: "O painel B é um dos gráficos mais importantes para provar que o sistema realmente lê o cérebro. No eixo vertical temos o erro de fonemas — quanto menor, melhor. No acaso ('Chance'), o erro é quase 77%. Usando SÓ a decodificação neural, sem nenhum modelo de linguagem ajudando, o erro já despenca para 29,4%. Com o sistema completo em tempo real, cai para 18,5%. Os quatro asteriscos indicam altíssima significância estatística (p < 0,0001)."
        },
        {
          id: "c",
          tabLabel: "C",
          badge: "Painel 2c • Erro de Palavras (WER)",
          heading: "WER de 25,5%: abaixo do limiar de uso clínico!",
          box: { left: 32.4, top: 25.64, width: 22.88, height: 35.32 },
          img: "assets/figures/fig2_c.png",
          what: "Taxa de Erro de Palavras (WER %) nas 249 frases inéditas do conjunto de 1.024 palavras, comparando acaso vs. tempo real.",
          bullets: [
            "<strong>Como ler o boxplot:</strong> a linha horizontal dentro da caixa é a <strong>mediana</strong>; a caixa mostra os 50% centrais dos blocos (25º a 75º percentis); as hastes mostram a variação.",
            "<strong>Chance (~96%):</strong> quase todas as palavras saem erradas quando os sinais neurais são embaralhados.",
            "<strong>Real-time results (25,5%):</strong> aproximadamente <strong>3 em cada 4 palavras</strong> são decodificadas corretamente — e 44,6% das frases saíram com <strong>0% de erro</strong>!",
            "<strong>Marco prático:</strong> na literatura de reconhecimento de fala, WER abaixo de 30% já é considerado funcionalmente útil."
          ],
          takeaway: "Cruzar a barreira de <30% de erro com mais de 1.000 palavras em tempo real é um marco histórico em ICM.",
          cue: "No painel C temos o erro de palavras (WER). No acaso, quase 96% das palavras erram. Em tempo real, a mediana cai para 25,5% — abaixo da marca de 30% que a literatura considera útil para aplicações clínicas reais."
        },
        {
          id: "d",
          tabLabel: "D",
          badge: "Painel 2d • Erro de Caracteres (CER)",
          heading: "CER de 19,9%: alta fidelidade letra por letra",
          box: { left: 55.22, top: 25.27, width: 22.31, height: 35.7 },
          img: "assets/figures/fig2_d.png",
          what: "Taxa de Erro de Caracteres (CER %), medindo quantas letras precisariam ser corrigidas para igualar a frase-alvo.",
          bullets: [
            "<strong>Chance (~78%) vs. Real-time (19,9%):</strong> redução drástica e altamente significativa (**** <em>P</em> &lt; 0,0001).",
            "<strong>Por que o CER (19,9%) é menor que o WER (25,5%)?</strong> Porque muitas vezes uma palavra errada difere por apenas uma ou duas letras (ex: 'get' em vez de 'got', ou 'No' em vez de 'So'), mantendo a frase compreensível!"
          ],
          takeaway: "Mesmo quando uma palavra erra, os sons e letras costumam ficar muito próximos da intenção real da paciente.",
          cue: "O painel D mostra o erro de caracteres (CER): cai de quase 78% no acaso para 19,9% em tempo real. Ele é menor que o erro de palavras porque muitos erros trocam apenas uma letra parecida, como 'get' por 'got'."
        },
        {
          id: "e",
          tabLabel: "E",
          badge: "Painel 2e • Velocidade (WPM)",
          heading: "78,3 palavras por minuto: mais de 5× mais rápido!",
          box: { left: 77.47, top: 25.64, width: 22.19, height: 35.32 },
          img: "assets/figures/fig2_e.png",
          what: "Velocidade de decodificação medida em palavras por minuto (WPM — aqui, quanto MAIS ALTO, melhor!).",
          bullets: [
            "<strong>Resultado mediano:</strong> <strong>78,3 WPM</strong> (chegando a 89,9 WPM em 529 frases e 101 WPM em 50 frases AAC!).",
            "<strong>Linha tracejada (~15 WPM):</strong> representa o recorde anterior de ICM de fala em paciente com paralisia (Moses et al., 2021) — e a paciente escrevia a apenas <strong>14,2 WPM</strong> com seu rastreador de cabeça.",
            "<strong>Comparação humana:</strong> uma conversa falada normal gira em torno de 130–160 WPM. A neuroprótese já chegou à metade da velocidade natural!"
          ],
          takeaway: "Um salto de 14–15 para 78 palavras/min transforma radicalmente a fluidez de uma conversa no dia a dia.",
          cue: "E o painel E mostra o salto impressionante de velocidade: no eixo vertical, palavras por minuto. A linha tracejada lá embaixo, em torno de 15 palavras por minuto, era o recorde anterior — e era também a velocidade do dispositivo de cabeça da paciente. Este sistema alcançou mediana de 78,3 palavras por minuto — mais de cinco vezes mais rápido!"
        }
      ],
      notes: "Dica de ouro: destaque bem o painel 2b ('Neural decoding alone'), porque sempre existe a dúvida se o modelo de linguagem está 'chutando'. O gráfico 2b mata essa dúvida visualmente!"
    },

    /* ================================================================
       SLIDE 5 — FIGURA 2 (PARTE 2: f, g, h + TABELA 1)
       ================================================================ */
    {
      id: "fig2_part2",
      shortLabel: "5. Fig. 2 (f–h)",
      kicker: "Figura 2 (Parte 2) + Tabela 1 • Escalabilidade e Estabilidade",
      timeRange: "06:00 – 07:30",
      durationSec: 90,
      title: "Figura 2 (f–h) — Treino rápido, vocabulário enorme e estabilidade de meses",
      subtitle: "Quanto tempo precisa para treinar (f), se funciona com quase 40 mil palavras (g), se aguenta meses sem recalibrar (h) e exemplos reais.",
      type: "figure",
      figureId: "fig2",
      fullImg: "assets/figures/fig2.png",
      captionShort: "Fig. 2 original (painéis inferiores f, g, h) + exemplos reais da Tabela 1 (p. 1040).",
      defaultPanel: "f",
      focusPanels: ["f", "g", "h"],
      showTable1: true,
      panels: [
        {
          id: "f",
          tabLabel: "F",
          badge: "Painel 2f • Curva de Aprendizado",
          heading: "Menos de 2 semanas de treino para alta performance",
          box: { left: 0.24, top: 63.2, width: 32.65, height: 36.8 },
          img: "assets/figures/fig2_f.png",
          what: "Mostra como as taxas de erro caem conforme os pesquisadores coletam mais dias e horas de treino.",
          bullets: [
            "<strong>Eixo X (duplo):</strong> dias de coleta (1 a 13 dias) e horas acumuladas de treino (de 1,6 h até 17,7 h, ~1,6 h/dia).",
            "<strong>Três curvas:</strong> erro de palavra (verde), fonema (laranja) e caractere (roxo), com barras de intervalo de confiança de 99%.",
            "<strong>Tendência clara:</strong> o erro despenca de ~80% no Dia 1 para ~25% no Dia 13 — e ainda parece poder melhorar com mais dados!"
          ],
          takeaway: "Treinar em menos de 2 semanas torna a tecnologia muito mais viável clinicamente para pacientes reais.",
          cue: "Seguindo para a parte de baixo da Figura 2, o painel F responde: quanto tempo demorou para treinar? No eixo horizontal vemos de 1 a 13 dias (de 1,6 até 17,7 horas de gravação). As três linhas — erro de palavra, fonema e letra — caem continuamente, atingindo ótimo desempenho em menos de duas semanas."
        },
        {
          id: "g",
          tabLabel: "G",
          badge: "Painel 2g • Escala do Vocabulário",
          heading: "Funciona com até 39.378 palavras sem perder precisão!",
          box: { left: 32.82, top: 63.58, width: 32.14, height: 34.13 },
          img: "assets/figures/fig2_g.png",
          what: "Simulação offline testando o mesmo decodificador conforme o dicionário cresce de 1.024 até quase 40.000 palavras.",
          bullets: [
            "<strong>Eixo X (escala logarítmica):</strong> vai de 10³ (1.024 palavras) até quase 4×10⁴ (<strong>39.378 palavras</strong>!).",
            "<strong>Linha quase plana:</strong> o WER varia de 25,5% para apenas <strong>27,6%</strong> — sem aumento estatisticamente significativo!",
            "<strong>Por que isso acontece?</strong> Porque o implante lê <em>fonemas</em> (unidades menores que constroem qualquer palavra), e não 'decorou' uma lista fechada de palavras."
          ],
          takeaway: "Um vocabulário de ~39 mil palavras cobre praticamente toda a língua inglesa cotidiana!",
          cue: "No painel G, os autores testaram: e se aumentarmos o vocabulário de 1.024 para quase 40 mil palavras? Reparem que a linha verde fica praticamente reta! O erro passa de 25,5% para apenas 27,6%. Isso acontece porque o sistema decodifica fonemas, então consegue montar quase qualquer palavra do idioma."
        },
        {
          id: "h",
          tabLabel: "H",
          badge: "Painel 2h • Estabilidade no Tempo",
          heading: "96,8% de acerto estável mesmo após 61 dias sem uso!",
          box: { left: 64.91, top: 63.2, width: 34.23, height: 35.07 },
          img: "assets/figures/fig2_h.png",
          what: "Teste de estabilidade longitudinal: a paciente tentava falar 26 palavras do código fonético da OTAN (Alpha, Bravo, Charlie...) entre os dias 25 e 125 após a cirurgia.",
          bullets: [
            "<strong>Linha vertical cinza (Dia 40):</strong> marca 'Classifier frozen' — a partir dali, <strong>nunca mais retreinaram o modelo</strong>!",
            "<strong>Desempenho congelado:</strong> média de <strong>96,8% de acerto</strong> em 19 sessões (chegando a 100% em 8 sessões!), contra menos de 4% no acaso (linha tracejada embaixo).",
            "<strong>A quebra no eixo X (dias 60 a 115):</strong> a paciente ficou <strong>61 dias viajando</strong> sem gravar nada. Quando voltou, o sistema continuou funcionando perfeitamente sem recalibrar!"
          ],
          takeaway: "Grande vantagem do ECoG de superfície: o sinal não 'deriva' facilmente ao longo de meses, dispensando recalibração diária.",
          cue: "O painel H avalia a estabilidade do implante ao longo de meses usando as 26 palavras do alfabeto da OTAN. No dia 40, na linha cinza vertical, os pesquisadores congelaram o classificador — ou seja, pararam de retreinar. Mesmo assim, o acerto ficou em 96,8%, com vários dias em 100%. E notem a quebra no eixo horizontal entre os dias 60 e 115: a paciente viajou por 61 dias e, quando voltou, o implante funcionou de primeira sem precisar recalibrar!"
        }
      ],
      table1Rows: [
        { target: "Do you want to get some coffee", decoded: "Do you want to get some coffee", wer: "0%", cls: "perfect", note: "Perfeito (44,6% das frases)" },
        { target: "Did you know him very well", decoded: "Did you know him well", wer: "17%", cls: "good", note: "1 palavra omitida, sentido intacto" },
        { target: "You got your wish", decoded: "You get your wish", wer: "25%", cls: "mid", note: "Mediana do sistema (1 troca)" },
        { target: "How is your cold", decoded: "Your old", wer: "75%", cls: "high", note: "Exemplo difícil (percentil 89%)" }
      ],
      notes: "Mostre rapidamente a Tabela 1 no painel direito ao falar dos exemplos: quase metade das frases (44,6%) saiu sem nenhum erro, como 'Do you want to get some coffee', e na mediana de 25% o sentido quase sempre continua totalmente claro ('You got your wish' → 'You get your wish')."
    },

    /* ================================================================
       SLIDE 6 — FIGURA 3 (a, b, c, d, e)
       ================================================================ */
    {
      id: "fig3",
      shortLabel: "6. Fig. 3",
      kicker: "Figura 3 • Síntese de Voz Inteligível e Personalizada",
      timeRange: "07:30 – 09:15",
      durationSec: 105,
      title: "Figura 3 — Transformando sinais cerebrais diretamente em fala audível",
      subtitle: "Do córtex às unidades acústicas HuBERT (a), comparação visual dos espectrogramas (b) e avaliação objetiva e humana (c–e).",
      type: "figure",
      figureId: "fig3",
      fullImg: "assets/figures/fig3.png",
      captionShort: "Fig. 3 original (Metzger et al., Nature 2023, p. 1041) — Síntese de fala em tempo real e personalização vocal.",
      defaultPanel: "a",
      panels: [
        {
          id: "overview",
          tabLabel: "Geral",
          badge: "Visão Geral • Fig. 3",
          heading: "Voz audível — com o timbre original da paciente!",
          what: "Texto resolve mensagens básicas, mas a voz traz entonação, presença e identidade. A Figura 3 mostra como a ICM gera som de fala diretamente do cérebro, sem precisar passar pelo texto escrito.",
          bullets: [
            "<strong>A:</strong> algoritmo de síntese (RNN → unidades HuBERT → espectrograma Mel → áudio → voz personalizada).",
            "<strong>B:</strong> 3 exemplos comparando o som gerado pelo cérebro com o som-alvo original.",
            "<strong>C, D, E:</strong> métricas acústicas (MCD) e testes reais com ouvintes humanos (WER e CER)."
          ],
          takeaway: "Primeira demonstração de síntese de fala inteligível em tempo real a partir do cérebro de uma pessoa com paralisia.",
          cue: "Na Figura 3 passamos para a segunda modalidade: síntese de voz. Aqui o objetivo é gerar áudio audível diretamente da atividade cerebral — e até recriar a voz que a paciente tinha antes do AVC."
        },
        {
          id: "a",
          tabLabel: "A",
          badge: "Painel 3a • Algoritmo de Voz",
          heading: "Unidades discretas de fala (HuBERT) + voz personalizada",
          box: { left: 0.31, top: 0.13, width: 99.14, height: 20.2 },
          img: "assets/figures/fig3_a.png",
          what: "Descreve o pipeline completo da síntese de voz a partir dos sinais do ECoG.",
          bullets: [
            "<strong>1. RNN Bidirecional:</strong> lê os eletrodos e prevê a cada 5 ms qual de <strong>100 'unidades discretas de fala'</strong> (caixinhas coloridas numeradas: 86, 13, 7, 23...) representa aquele pedaço de som. Essas unidades vêm do modelo acústico <strong>HuBERT</strong>.",
            "<strong>2. Unit-to-mel + Espectrograma Mel:</strong> converte as unidades num mapa colorido de frequências no tempo (ex: 'I think you are wonderful') — cores mais claras/amarelas indicam mais energia sonora.",
            "<strong>3. Vocoder → Onda padrão (preta):</strong> transforma o espectrograma em som audível tocado em tempo real.",
            "<strong>4. Conversão de Voz → Onda personalizada (dourada):</strong> usando um modelo (YourTTS) treinado em um vídeo antigo da paciente <strong>antes do AVC</strong>, convertem o áudio para a voz pessoal dela!"
          ],
          takeaway: "Usar unidades acústicas do HuBERT funcionou como uma 'ponte' compacta e robusta entre neurônios e áudio.",
          analogy: "Pense nas 100 unidades do HuBERT como 'peças de LEGO sonoras': o cérebro escolhe a sequência de peças, e o vocoder monta o som contínuo da fala.",
          cue: "No painel A vemos como a voz nasce: a rede neural lê o córtex e prevê uma sequência de 100 'bloquinhos sonoros' — as unidades discretas do modelo HuBERT. Depois, esses bloquinhos viram um espectrograma Mel (esse gráfico roxo e laranja de frequências ao longo do tempo), que um vocoder transforma em áudio audível em tempo real. E olhem à direita: usando um modelo de conversão de voz treinado num vídeo antigo da paciente antes do AVC, eles conseguiram transformar a onda preta padrão na onda dourada — a própria voz dela!"
        },
        {
          id: "b",
          tabLabel: "B",
          badge: "Painel 3b • Espectrogramas Reais",
          heading: "Fala decodificada (cima) vs. Fala de referência (baixo)",
          box: { left: 0.37, top: 20.35, width: 98.95, height: 51.85 },
          img: "assets/figures/fig3_b.png",
          what: "Compara visualmente o áudio produzido pelo cérebro ('Decoded speech', duas fileiras de cima) com o áudio original de referência ('Reference speech', duas fileiras de baixo) em 3 frases.",
          bullets: [
            "<strong>Como ler o gráfico:</strong> em cada par, o retângulo azul é o <strong>espectrograma</strong> (eixo Y = frequência de 0 a 8 kHz; eixo X = tempo em segundos) e a faixa preta embaixo é a <strong>forma de onda</strong> (volume/amplitude).",
            "<strong>Frases 1 e 2 ('All the time' e 'I think you are wonderful'):</strong> o ritmo, as pausas e as faixas de frequência decodificadas espelham de forma impressionante a referência — e ouvintes transcreveram 100% certo!",
            "<strong>Frase 3 (à direita):</strong> referência era '<em>When</em> will I see you next' e ouvintes escutaram '<em>Where</em> will I see you next' — um erro mínimo que mostra o grau de realismo."
          ],
          takeaway: "O cérebro consegue reconstruir tanto o ritmo global quanto os detalhes finos de frequência da fala!",
          cue: "No painel B temos uma comparação visual de três frases: em cima está o som decodificado do cérebro e embaixo está o áudio de referência. Os blocos azuis são os espectrogramas (frequência pelo tempo) e embaixo deles a forma de onda. Reparem como o padrão das duas fileiras é muito parecido em 'All the time' e 'I think you are wonderful'. Na terceira frase, a referência era 'When will I see you next' e os ouvintes entenderam 'Where will I see you next' — super próximo!"
        },
        {
          id: "c",
          tabLabel: "C",
          badge: "Painel 3c • Qualidade Acústica (MCD)",
          heading: "Distorção Mel-Cepstral (MCD): quanto menor, melhor!",
          box: { left: 0.31, top: 73.16, width: 32.96, height: 26.84 },
          img: "assets/figures/fig3_c.png",
          what: "Mede matematicamente a distância acústica (em decibéis, dB) entre o áudio sintetizado e o áudio de referência nos 3 conjuntos de frases + acaso.",
          bullets: [
            "<strong>50-phrase-AAC (verde):</strong> <strong>3,45 dB</strong> — melhor fidelidade acústica!",
            "<strong>529-phrase-AAC (laranja):</strong> <strong>4,49 dB</strong>.",
            "<strong>1024-word-General (azul):</strong> <strong>5,21 dB</strong>.",
            "<strong>Chance (rosa, ~8,5 dB):</strong> todos os resultados reais são muito melhores que o acaso (**** <em>P</em> &lt; 0,0001) e comparáveis a sintetizadores de texto-para-voz comerciais!"
          ],
          takeaway: "Quanto menor o MCD, mais fiel é o áudio — e o desempenho se manteve ótimo também na voz personalizada!",
          cue: "No painel C avaliamos a qualidade acústica com a métrica MCD, em decibéis — aqui, quanto mais baixo, mais fiel ao som real. Em 50 frases ficou em 3,45 dB; em 529 frases, 4,49 dB; e em 1.024 palavras, 5,21 dB — todos muito abaixo do acaso em rosa (8,5 dB)."
        },
        {
          id: "d",
          tabLabel: "D",
          badge: "Painel 3d • Ouvintes Humanos (WER)",
          heading: "O que pessoas reais conseguiram entender ouvindo?",
          box: { left: 33.19, top: 72.79, width: 33.15, height: 27.21 },
          img: "assets/figures/fig3_d.png",
          what: "Teste perceptual: avaliadores humanos (sem treino prévio) escutaram os áudios sintetizados e digitaram o que ouviram; daí calculou-se o WER (erro de palavras).",
          bullets: [
            "<strong>50 frases AAC (verde):</strong> apenas <strong>8,2% de erro</strong> (mais de 91% das palavras entendidas perfeitamente!).",
            "<strong>529 frases AAC (laranja):</strong> <strong>28,2% de erro</strong> — altamente compreensível para comunicação diária.",
            "<strong>1.024 palavras gerais (azul):</strong> <strong>54,4% de erro</strong> — tarefa muito mais difícil (sem modelo de linguagem corrigindo o áudio!), mas ainda muito acima do acaso."
          ],
          takeaway: "Em conjuntos práticos de comunicação (50 a 529 frases), a voz sintetizada do cérebro é claramente inteligível para ouvintes comuns!",
          cue: "Nos painéis D e E vem o teste mais honesto: pessoas reais, sem treino, escutaram os áudios sintetizados e escreveram o que entenderam. No painel D, o erro de palavras foi de apenas 8,2% para 50 frases e 28,2% para 529 frases. Com 1.024 palavras livres o erro sobe para 54,4%, porque aqui não há modelo de linguagem corrigindo o som."
        },
        {
          id: "e",
          tabLabel: "E",
          badge: "Painel 3e • Ouvintes Humanos (CER)",
          heading: "Erro de caracteres na transcrição humana",
          box: { left: 66.34, top: 73.16, width: 33.47, height: 26.84 },
          img: "assets/figures/fig3_e.png",
          what: "Mesmo experimento de avaliação humana do painel D, agora medindo o erro letra por letra (CER %).",
          bullets: [
            "<strong>50 frases AAC (verde):</strong> apenas <strong>6,6% de erro</strong>.",
            "<strong>529 frases AAC (laranja):</strong> <strong>26,3% de erro</strong>.",
            "<strong>1.024 palavras gerais (azul):</strong> <strong>45,7% de erro</strong>.",
            "<strong>Padrão consistente:</strong> todos os grupos diferem significativamente entre si (**** <em>P</em> &lt; 0,0001) — quanto menor a variedade de frases, mais cristalina a inteligibilidade."
          ],
          takeaway: "Juntos, os painéis C, D e E provam objetivamente (acústica) e subjetivamente (ouvido humano) que a fala sintetizada funciona.",
          cue: "E o painel E confirma exatamente a mesma tendência no erro por caractere: 6,6% em 50 frases, 26,3% em 529 frases e 45,7% no vocabulário geral."
        }
      ],
      notes: "Lembre a turma que, diferente do Slide 4 (texto), na síntese de voz não existe um 'corretor ortográfico' — o cérebro está gerando diretamente as ondas sonoras!"
    },

    /* ================================================================
       SLIDE 7 — FIGURA 4 (a, b, c, d, e)
       ================================================================ */
    {
      id: "fig4",
      shortLabel: "7. Fig. 4",
      kicker: "Figura 4 • Controle de Avatar Facial 3D e Expressões",
      timeRange: "09:15 – 11:00",
      durationSec: 105,
      title: "Figura 4 — Animando um rosto digital e expressões emocionais pelo cérebro",
      subtitle: "Decodificação direta de gestos faciais (a), leitura labial sem som (b), realismo comparado a humanos (c) e gestos/emoções sem fala (d–e).",
      type: "figure",
      figureId: "fig4",
      fullImg: "assets/figures/fig4.png",
      captionShort: "Fig. 4 original (Metzger et al., Nature 2023, p. 1043) — Avatar MetaHuman animado diretamente pela atividade cerebral.",
      defaultPanel: "a",
      panels: [
        {
          id: "overview",
          tabLabel: "Geral",
          badge: "Visão Geral • Fig. 4",
          heading: "Comunicação face a face: além das palavras",
          what: "Grande parte da comunicação humana é visual — movimentos da boca ajudam a entender a fala e expressões faciais transmitem emoção e empatia. A Figura 4 mostra a criação de um 'rosto falante digital' escolhido pela própria paciente.",
          bullets: [
            "<strong>A:</strong> como o cérebro gera diretamente movimentos de língua, mandíbula e lábios para o avatar 3D.",
            "<strong>B e C:</strong> testes de leitura labial (sem áudio) e comparação dos movimentos com 8 falantes saudáveis.",
            "<strong>D e E:</strong> controle voluntário de 6 movimentos faciais e 3 emoções em diferentes intensidades!"
          ],
          takeaway: "O avatar devolve a 'corporificação' (embodiment) e a expressividade não verbal perdidas na paralisia.",
          cue: "Na Figura 4 entramos na terceira grande novidade do artigo: o avatar facial 3D. Falar cara a cara envolve muito mais que palavras — envolve ver a boca se mexer e enxergar emoções no rosto."
        },
        {
          id: "a",
          tabLabel: "A",
          badge: "Painel 4a • Algoritmo do Avatar",
          heading: "Decodificação direta de gestos articulatórios (VQ-VAE)",
          box: { left: 0.31, top: 0.13, width: 99.62, height: 21.25 },
          img: "assets/figures/fig4_a.png",
          what: "Esquema da abordagem direta: traduzir sinais cerebrais em movimentos faciais <strong>sem passar por som</strong>.",
          bullets: [
            "<strong>1. RNN Bidirecional → Gestos discretos:</strong> prevê códigos discretos de gestos faciais (40 unidades aprendidas por um compressor neural chamado <strong>VQ-VAE</strong>).",
            "<strong>2. Dequantizador (barra marrom):</strong> reconstrói as 16 trajetórias contínuas no tempo — o gráfico mostra 3 exemplos durante 'Great to see you again': <strong>língua subindo</strong> (verde), <strong>mandíbula abrindo</strong> (azul) e <strong>lábios arredondando</strong> (laranja).",
            "<strong>3. Sistema de animação (Speech Graphics / Unreal Engine):</strong> aplica essas curvas no rosto 3D do avatar!",
            "<strong>Nota prática:</strong> em tempo real, para sincronizar perfeitamente com o som (latência de 50 ms), eles usaram também o caminho acústico."
          ],
          takeaway: "Decodificar gestos direto do cérebro permite animar expressões mudas e sorrisos mesmo quando não há fala!",
          cue: "No painel A vemos a decodificação direta dos gestos faciais. A rede neural prevê códigos discretos de gestos comprimidos por um modelo VQ-VAE. Um decodificador reconstrói as curvas contínuas de cada músculo ao longo do tempo — em verde a língua subindo, em azul a mandíbula abrindo, em laranja os lábios arredondando — e isso anima o rosto 3D à direita."
        },
        {
          id: "b",
          tabLabel: "B",
          badge: "Painel 4b • Leitura Labial (Mudo)",
          heading: "74% a 88% de acerto lendo os lábios do avatar SEM áudio!",
          box: { left: 0.37, top: 22.11, width: 40.13, height: 31.12 },
          img: "assets/figures/fig4_b.png",
          what: "Avaliadores humanos assistiram a vídeos <strong>totalmente sem som</strong> do avatar falando e tiveram que escolher qual de duas frases ele estava dizendo.",
          bullets: [
            "<strong>Linha tracejada (50%):</strong> nível de acerto no cara-ou-coroa (acaso).",
            "<strong>50 frases AAC (verde):</strong> <strong>85,7%</strong> de acerto!",
            "<strong>529 frases AAC (laranja):</strong> <strong>87,7%</strong> de acerto!",
            "<strong>1.024 palavras gerais (azul):</strong> <strong>74,3%</strong> de acerto!"
          ],
          takeaway: "Prova perceptual de que a boca do avatar não está 'mexendo aleatoriamente' — ela realmente articula as palavras pensadas pela paciente.",
          cue: "No painel B fizeram um teste de leitura labial: avaliadores assistiram a vídeos completamente mudos do avatar e tinham que escolher entre duas frases (o acaso é a linha tracejada em 50%). Os acertos chegaram a 85,7% em 50 frases, 87,7% em 529 frases e 74,3% nas 1.024 palavras! Ou seja, os lábios do avatar realmente comunicam a fala."
        },
        {
          id: "c",
          tabLabel: "C",
          badge: "Painel 4c • Avatar vs. Humanos",
          heading: "Movimentos do avatar se parecem com falantes saudáveis!",
          box: { left: 43.07, top: 22.49, width: 56.76, height: 29.94 },
          img: "assets/figures/fig4_c.png",
          what: "Compara os movimentos faciais do avatar (medidos com detector de pontos faciais <em>dlib</em>) com vídeos de <strong>8 voluntários saudáveis</strong> falando as mesmas frases.",
          bullets: [
            "<strong>Eixo Y (correlação DTW, r):</strong> vai até 1,0 — quanto mais alto, mais parecida a trajetória da boca no tempo.",
            "<strong>Três medidas:</strong> <strong>Mandíbula (Jaw: r = 0,733)</strong>, <strong>Abertura labial (r = 0,690)</strong> e <strong>Largura da boca (r = 0,446)</strong>.",
            "<strong>Caixas amarelas vs. azuis:</strong> amarelo = comparação entre duas pessoas saudáveis; azul = Avatar vs. pessoa saudável. Há <strong>grande sobreposição</strong> entre os dois — e ambos ficam muito acima do acaso (caixas bege claras)!"
          ],
          takeaway: "A diferença entre o avatar e um humano é quase da mesma ordem que a variação natural entre duas pessoas saudáveis falando!",
          cue: "No painel C, eles rastrearam pontos da boca do avatar e compararam com 8 pessoas saudáveis falando as mesmas frases. Em amarelo temos a correlação entre duas pessoas saudáveis; em azul, entre o avatar e uma pessoa saudável; e em bege claro, o acaso. Para mandíbula (0,73), abertura labial (0,69) e largura da boca (0,45), as caixas azuis quase se sobrepõem às amarelas — mostrando movimentos muito próximos do natural."
        },
        {
          id: "d",
          tabLabel: "D",
          badge: "Painel 4d • Gestos sem Fala",
          heading: "6 movimentos orofaciais voluntários (87,8% de acerto)",
          box: { left: 0.31, top: 53.55, width: 47.17, height: 46.45 },
          img: "assets/figures/fig4_d.png",
          what: "A paciente tentou fazer 6 movimentos isolados (sem falar): puxar lábios para trás (sorriso), fazer bico, abrir boca, fechar boca, subir língua e abaixar língua.",
          bullets: [
            "<strong>Topo:</strong> capturas reais do avatar executando cada um dos 6 gestos.",
            "<strong>Base (Matriz de Confusão):</strong> cada linha é o movimento <em>real</em> tentado e cada coluna é o movimento <em>previsto</em> pela IA. Quadrados <strong>pretos na diagonal</strong> = acertos próximos de 100%; branco fora = quase zero confusão!",
            "<strong>Desempenho:</strong> mediana de <strong>87,8% de acerto</strong> entre os 6 gestos (pequena confusão apenas entre fazer bico e fechar a boca)."
          ],
          takeaway: "Como ler uma matriz de confusão na prova: diagonal escura e resto branco significa classificador excelente!",
          cue: "O painel D mostra gestos sem fala. No topo vemos o avatar fazendo seis movimentos: puxar os lábios, fazer bico, abrir ou fechar a boca, levantar ou abaixar a língua. Embaixo temos uma matriz de confusão: o movimento tentado nas linhas e o previsto nas colunas. Quanto mais preta a diagonal principal, melhor o acerto — e o classificador atingiu 87,8% de acurácia!"
        },
        {
          id: "e",
          tabLabel: "E",
          badge: "Painel 4e • Expressões Emocionais",
          heading: "Surpresa, Felicidade e Tristeza em 3 intensidades!",
          box: { left: 52.72, top: 53.92, width: 45.97, height: 46.08 },
          img: "assets/figures/fig4_e.png",
          what: "A paciente tentou expressar 3 emoções — <strong>Surpresa (Surprised)</strong>, <strong>Felicidade (Happy)</strong> e <strong>Tristeza (Sad)</strong> — em intensidade Alta (H), Média (M) ou Baixa (L), somando 9 classes.",
          bullets: [
            "<strong>Matriz de confusão (9×9):</strong> a diagonal escura mostra <strong>74,0% de acerto</strong> distinguindo todas as 9 combinações!",
            "<strong>Observe onde ficam os poucos erros (cinza claro):</strong> quase sempre entre intensidades vizinhas da <em>mesma</em> emoção (ex: Tristeza Média vs. Baixa), raramente confundindo Felicidade com Tristeza!",
            "<strong>Emoções fortes (H):</strong> olhando apenas a intensidade alta das 3 emoções, o acerto chega a <strong>96,9%</strong>!"
          ],
          takeaway: "Uma pessoa com paralisia facial severa conseguiu sorrir, demonstrar surpresa ou tristeza através de seu avatar em quase 97% das tentativas fortes!",
          cue: "E no painel E vem um resultado super humano: expressões emocionais — surpresa, felicidade e tristeza, cada uma em intensidade baixa, média e alta. Na matriz de confusão 9 por 9, o acerto geral foi de 74%, e reparem que os pequenos erros cinzentos acontecem quase só entre intensidades vizinhas da mesma emoção. Olhando apenas as três emoções fortes, o acerto chega a 96,9%!"
        }
      ],
      notes: "Na matriz de confusão (4d e 4e), vale muito a pena gastar 5 segundos explicando para a turma 'linha = o que ela tentou, coluna = o que o modelo previu, diagonal preta = acertou!' — isso demonstra domínio didático."
    },

    /* ================================================================
       SLIDE 8 — FIGURA 5 (PARTE 1: a, b, c, d, e)
       ================================================================ */
    {
      id: "fig5_part1",
      shortLabel: "8. Fig. 5 (a–e)",
      kicker: "Figura 5 (Parte 1) • Neurociência por Trás da Decodificação",
      timeRange: "11:00 – 12:15",
      durationSec: 75,
      title: "Figura 5 (a–e) — O cérebro organiza os sons pelo ponto de articulação",
      subtitle: "Por que o sistema funcionou tão bem? Os eletrodos codificam a anatomia da boca (lábios, língua, laringe), não letras soltas.",
      type: "figure",
      figureId: "fig5",
      fullImg: "assets/figures/fig5.png",
      captionShort: "Fig. 5 original (Metzger et al., Nature 2023, p. 1045) — Foco nos painéis a–e (mapa somatotópico f–i no próximo slide).",
      defaultPanel: "a",
      focusPanels: ["a", "b", "c", "d", "e"],
      panels: [
        {
          id: "a",
          tabLabel: "A",
          badge: "Painel 5a • Anatomia do Trato Vocal",
          heading: "Os 4 grandes Pontos de Articulação (POA)",
          box: { left: 0.21, top: 0.04, width: 32.46, height: 24.82 },
          img: "assets/figures/fig5_a.png",
          what: "Corte lateral esquemático da boca e garganta (trato vocal) classificando os fonemas pelo principal órgão usado para produzi-los (<em>Place of Articulation — POA</em>).",
          bullets: [
            "<strong>Labial (laranja):</strong> sons feitos nos lábios — ex: <code>p, b, m, f, v</code>.",
            "<strong>Frente da língua / Front tongue (azul):</strong> ponta da língua no céu da boca/dentes — ex: <code>t, d, s, z, n, l</code>.",
            "<strong>Fundo da língua / Back tongue (verde):</strong> dorso da língua atrás — ex: <code>k, g</code>.",
            "<strong>Vocálico / Laringe (vermelho):</strong> vogais moduladas na laringe — ex: <code>a, ʌ, u</code>."
          ],
          takeaway: "Guarde essas 4 cores (laranja, azul, verde, vermelho) — elas se repetem em todos os gráficos da Figura 5!",
          cue: "A Figura 5 é o coração de neurociência do artigo: ela responde POR QUE o cérebro permitiu decodificar tão bem a fala. No painel A temos um corte da boca mostrando os quatro grandes pontos de articulação (POA) e suas cores: labial em laranja (p, b), frente da língua em azul (t, d), fundo da língua em verde (k, g) e vocálico na laringe em vermelho (as vogais)."
        },
        {
          id: "b",
          tabLabel: "B",
          badge: "Painel 5b • Mapa de Calor + Agrupamento",
          heading: "Sem ninguém ensinar, os eletrodos agrupam fonemas pela boca!",
          box: { left: 38.58, top: 0.0, width: 60.54, height: 44.35 },
          img: "assets/figures/fig5_b.png",
          what: "Mapa de calor (heatmap) onde cada <strong>linha é um fonema</strong> e cada <strong>coluna é um eletrodo</strong>. Quanto mais preto o quadradinho, mais aquele eletrodo responde àquele fonema.",
          bullets: [
            "<strong>Agrupamento não supervisionado (árvore/dendrograma à esquerda):</strong> o computador organizou os fonemas apenas pela semelhança da atividade cerebral — sem saber quem era lábio ou língua!",
            "<strong>Resultado impressionante:</strong> olhe as cores das letras à esquerda! Todos os <strong>labiais (laranja: v, p, m, b, f)</strong> ficaram colados lá em cima; as <strong>vogais (vermelho)</strong> se juntaram; e os sons da <strong>língua (azul/verde)</strong> formaram blocos próprios (<em>P</em> &lt; 0,0001)!"
          ],
          takeaway: "O córtex motor não guarda 'palavras no dicionário' — ele organiza os fonemas pelos movimentos musculares que os produzem!",
          cue: "O painel B é um mapa de calor: cada linha é um fonema, cada coluna é um eletrodo, e quadrados mais escuros indicam ativação mais forte. Usando agrupamento automático, sem dizer ao algoritmo qual som vinha de qual parte da boca, os fonemas se agruparam sozinhos pelas cores! Vejam lá no topo: todos os labiais em laranja (v, p, m, b, f) juntos no mesmo bloco; depois vogais em vermelho; depois sons de língua em azul e verde."
        },
        {
          id: "c",
          tabLabel: "C",
          badge: "Painel 5c • Sintonia por Categoria (POA)",
          heading: "Alguns eletrodos são especialistas; outros são mistos",
          box: { left: 38.58, top: 44.31, width: 60.54, height: 10.7 },
          img: "assets/figures/fig5_c.png",
          what: "Versão resumida do painel B: agrupa os fonemas nas 4 linhas de POA (Labial, Vocálico, Fundo da língua, Frente da língua) para os mesmos eletrodos (colunas).",
          bullets: [
            "<strong>À esquerda:</strong> eletrodos muito fortes em <strong>Labial</strong> (alguns também respondem a Vocálico).",
            "<strong>No centro:</strong> eletrodos focados principalmente em <strong>Vocálico</strong>.",
            "<strong>À direita:</strong> eletrodos focados em <strong>Fundo e Frente da língua</strong>.",
            "<strong>Riqueza populacional:</strong> essa mistura de eletrodos especialistas e combinados dá ao decodificador uma 'assinatura' única para cada som."
          ],
          takeaway: "Cada grupo de eletrodos funciona como um detector especializado de um articulador do trato vocal.",
          cue: "O painel C resume o painel B em apenas quatro linhas — os quatro pontos de articulação. Fica ainda mais fácil enxergar blocos escuros bem marcados: eletrodos especialistas em lábios à esquerda, em vogais no meio, e em língua à direita."
        },
        {
          id: "d",
          tabLabel: "D",
          badge: "Painel 5d • Projeção 2D (Consoantes)",
          heading: "Consoantes labiais separadas das consoantes da língua",
          box: { left: 38.53, top: 55.11, width: 28.65, height: 19.48 },
          img: "assets/figures/fig5_d.png",
          what: "Projeção em 2 dimensões (MDS — <em>Escalonamento Multidimensional</em>) dos padrões cerebrais das consoantes. Quanto mais perto dois símbolos, mais parecida é a atividade cerebral deles.",
          bullets: [
            "<strong>Embaixo (laranja):</strong> todas as consoantes <strong>labiais</strong> (<code>w, f, b, m, p, v</code>) ficam isoladas em seu próprio território!",
            "<strong>Em cima (azul e verde):</strong> consoantes produzidas com a <strong>língua</strong> (<code>g, k, t, d, s, z, n, l...</code>) ficam claramente separadas das labiais!"
          ],
          takeaway: "A geometria da atividade cerebral das consoantes espelha diretamente a anatomia da boca.",
          cue: "Nos painéis D e E, eles projetaram a atividade cerebral de cada som em duas dimensões — quanto mais próximos dois símbolos, mais parecido o padrão neural. Em D, todas as consoantes labiais (em laranja, lá embaixo) se separam nitidamente das consoantes de língua (em azul e verde, lá em cima)."
        },
        {
          id: "e",
          tabLabel: "E",
          badge: "Painel 5e • Projeção 2D (Vogais)",
          heading: "Vogais separadas pelo arredondamento dos lábios!",
          box: { left: 68.77, top: 54.98, width: 30.09, height: 19.61 },
          img: "assets/figures/fig5_e.png",
          what: "Mesma projeção 2D (MDS), agora apenas para as vogais (todas em vermelho).",
          bullets: [
            "<strong>Linha vertical tracejada:</strong> divide o gráfico ao meio de forma quase perfeita!",
            "<strong>Esquerda (Unrounded):</strong> vogais pronunciadas sem fazer 'bico' (lábios abertos/esticados, ex: <code>æ, ɛ, ɪ, ɑ</code>).",
            "<strong>Direita (Lip rounded):</strong> vogais pronunciadas arredondando os lábios (ex: <code>u, oʊ, aʊ, ɔ</code>)."
          ],
          takeaway: "Até dentro das vogais, o cérebro organiza os sons pela forma física que os lábios precisam fazer!",
          cue: "E em E acontece algo fantástico com as vogais: uma linha tracejada vertical separa limpinho à esquerda as vogais sem arredondamento labial e, à direita, as vogais em que arredondamos os lábios (como o som de 'u' e 'ou')."
        }
      ],
      notes: "Se a plateia parecer cansada de siglas, traduza MDS simplesmente como 'um mapa 2D onde sons com atividade cerebral parecida ficam pertinho um do outro'."
    },

    /* ================================================================
       SLIDE 9 — FIGURA 5 (PARTE 2: f, g, h, i)
       ================================================================ */
    {
      id: "fig5_part2",
      shortLabel: "9. Fig. 5 (f–i)",
      kicker: "Figura 5 (Parte 2) • Somatotopia Preservada Após 18 Anos",
      timeRange: "12:15 – 13:45",
      durationSec: 90,
      title: "Figura 5 (f–i) — O 'homúnculo da fala' sobreviveu a 18 anos de paralisia",
      subtitle: "Mapa espacial ordenado na grade de eletrodos (f) e prova de que os mesmos eletrodos controlam fala e movimentos não verbais (g–i).",
      type: "figure",
      figureId: "fig5",
      fullImg: "assets/figures/fig5.png",
      captionShort: "Fig. 5 original (painéis f, g, h, i) — Organização somatotópica no córtex sensório-motor e compartilhamento fala/gestos.",
      defaultPanel: "f",
      focusPanels: ["f", "g", "h", "i"],
      panels: [
        {
          id: "f",
          tabLabel: "F",
          badge: "Painel 5f • Mapa Somatotópico no Córtex",
          heading: "Ordem anatômica intacta: Mão → Lábios → Língua + Laringe!",
          box: { left: 0.26, top: 25.28, width: 36.2, height: 47.48 },
          img: "assets/figures/fig5_f.png",
          what: "Mapa da grade de 253 eletrodos mostrando a localização espacial dos 30% eletrodos mais sintonizados para cada categoria — junto com curvas de densidade em cima (anterior–posterior) e à esquerda (dorsal–ventral).",
          bullets: [
            "<strong>Linhas pretas anatômicas:</strong> <strong>CS</strong> = Sulco Central (divide motor à esquerda/anterior e sensorial à direita/posterior); <strong>SF</strong> = Fissura de Sylvius (divide lobo temporal embaixo).",
            "<strong>Eixo Dorsal → Ventral (de cima para baixo, curva à esquerda):</strong> repare a escadinha somatotópica clássica do <em>homúnculo motor</em>! Lá no alto posterior: <strong>Mão (amarelo)</strong> → depois <strong>Lábios (laranja)</strong> → mais abaixo <strong>Frente da língua (azul)</strong>!",
            "<strong>Vocálico / Laringe (vermelho):</strong> concentrado na região anterior (giro pré-central) — exatamente onde fica o <strong>córtex motor laríngeo</strong> descrito em pessoas saudáveis!"
          ],
          takeaway: "Descoberta neurocientífica monumental: mesmo após 18 anos sem conseguir mover a boca ou as mãos, o mapa somatotópico do córtex NÃO se apagou!",
          analogy: "Lembra do Homúnculo de Penfield das aulas de neuroanatomia? O painel F mostra o homúnculo da mão e da fala ainda organizado no lugar certo depois de quase duas décadas de paralisia.",
          cue: "Agora chegamos ao painel F, talvez o achado mais marcante para a neurociência. Este retângulo é a grade de eletrodos sobre o cérebro, com as linhas pretas marcando o Sulco Central (CS) e a Fissura de Sylvius (SF). As cores mostram onde estão os eletrodos mais fortes para cada parte do corpo. Seguindo de cima para baixo (eixo dorsal-ventral), vemos a organização somatotópica clássica — igual ao homúnculo motor de pessoas saudáveis: lá em cima a mão (em amarelo), depois os lábios (em laranja) e mais abaixo a língua (em azul). E à esquerda, no giro pré-central anterior, o bloco vermelho das vogais, que corresponde ao córtex motor da laringe. Mesmo após 18 anos de paralisia, esse mapa permaneceu preservado!"
        },
        {
          id: "g",
          tabLabel: "G",
          badge: "Painel 5g • Fala vs. Movimento da Língua",
          heading: "Correlação forte (r = 0,84): língua na fala = língua sem fala!",
          box: { left: 0.26, top: 75.48, width: 31.06, height: 24.52 },
          img: "assets/figures/fig5_g.png",
          what: "Gráfico de dispersão onde cada pontinho é um eletrodo (pontos azuis = eletrodos de frente da língua do mapa 5f).",
          bullets: [
            "<strong>Eixo X:</strong> quanto o eletrodo responde a fonemas de frente da língua (<code>t, d, s...</code>) durante a fala silenciosa.",
            "<strong>Eixo Y:</strong> quanto o <em>mesmo</em> eletrodo ativa quando a paciente simplesmente tenta <strong>levantar a língua</strong> (sem falar!).",
            "<strong>Resultado:</strong> linha diagonal ascendente fortíssima — <strong>r = 0,84, <em>P</em> &lt; 0,0001</strong>!"
          ],
          takeaway: "Os mesmos eletrodos que codificam os sons 't' e 'd' na fala são os que disparam ao levantar a língua sem falar.",
          cue: "Por fim, os painéis G, H e I testam se os eletrodos da fala são exclusivos da fala ou se controlam movimentos gerais da boca. No painel G, cada pontinho é um eletrodo: no eixo horizontal temos a resposta a fonemas da frente da língua e no vertical a resposta ao simples ato de levantar a língua sem falar. A correlação é fortíssima: r = 0,84!"
        },
        {
          id: "h",
          tabLabel: "H",
          badge: "Painel 5h • Fala vs. Movimento dos Lábios",
          heading: "Correlação ainda maior (r = 0,89) nos lábios!",
          box: { left: 35.45, top: 75.22, width: 29.39, height: 24.78 },
          img: "assets/figures/fig5_h.png",
          what: "Mesmo tipo de comparação do painel G, agora para os eletrodos labiais (pontos laranja do mapa 5f).",
          bullets: [
            "<strong>Eixo X:</strong> peso de codificação para fonemas labiais (<code>p, b, m...</code>) durante a fala.",
            "<strong>Eixo Y:</strong> ativação ao tentar <strong>arredondar / fazer bico com os lábios</strong> sem falar.",
            "<strong>Resultado:</strong> correlação de <strong>r = 0,89, <em>P</em> &lt; 0,0001</strong> — quase uma linha reta!"
          ],
          takeaway: "O córtex sensório-motor mantém um código articulatório de uso geral — que serve tanto para falar quanto para fazer gestos faciais!",
          cue: "No painel H, o mesmo acontece com os lábios: eletrodos que respondem a fonemas labiais na fala são os mesmos que disparam ao tentar fazer bico, com correlação de 0,89."
        },
        {
          id: "i",
          tabLabel: "I",
          badge: "Painel 5i • Seletividade Língua vs. Lábios",
          heading: "Eletrodos seletivos explicam por que não há confusão",
          box: { left: 70.83, top: 75.22, width: 29.04, height: 24.78 },
          img: "assets/figures/fig5_i.png",
          what: "Cruza diretamente a ativação ao <strong>arredondar os lábios</strong> (eixo X) contra a ativação ao <strong>levantar a língua</strong> (eixo Y).",
          bullets: [
            "<strong>Pontos azuis (canto superior esquerdo):</strong> disparam muito para a língua e pouco para os lábios.",
            "<strong>Pontos laranja (canto inferior direito):</strong> disparam muito para os lábios e pouco para a língua.",
            "<strong>Meio (pontos mistos):</strong> alguns eletrodos participam dos dois movimentos.",
            "<strong>Curiosidade extra do artigo:</strong> eletrodos de movimento da mão e da fala quase não se sobrepõem (o modelo separou mão de fala em <strong>569 de 570 testes</strong>!)."
          ],
          takeaway: "Essa separação nítida (lábios ≠ língua ≠ mão) é o alicerce biológico que permite à IA decodificar texto, voz e avatar com um único implante!",
          cue: "E o painel I cruza levantar a língua (eixo vertical) com arredondar os lábios (eixo horizontal): os pontos azuis sobem lá em cima à esquerda e os laranjas descem à direita — mostrando seletividade muito clara entre articuladores. Isso explica por que o mesmo implante consegue controlar fala e expressões faciais sem confundir os comandos."
        }
      ],
      notes: "Se sobrar 15 segundos aqui, mencione a Extended Data Fig. 7 e 8: os mesmos eletrodos do SMC foram igualmente importantes para texto, voz e avatar (r = 0,87 a 0,93), e quando os autores 'desligam' o SMC nas simulações, o desempenho despenca quase ao acaso!"
    },

    /* ================================================================
       SLIDE 10 — CONCLUSÕES, LIMITAÇÕES E IMPACTO
       ================================================================ */
    {
      id: "conclusion",
      shortLabel: "10. Conclusão",
      kicker: "Síntese Final • Impacto Clínico e Próximos Passos",
      timeRange: "13:45 – 15:00",
      durationSec: 75,
      title: "Conclusões, Limitações e o Futuro das ICMs de Fala",
      subtitle: "O que este artigo mudou na neurociência, quais limites ainda existem e o que vem pela frente.",
      type: "summary",
      notes: "Para fechar nos nossos 15 minutos, resumo três grandes avanços, três limitações honestas do artigo e uma reflexão final. Nos avanços: primeiro, velocidade e vocabulário sem precedentes — 78 palavras/min, erro de 25% e escalável para quase 40 mil palavras em menos de duas semanas de treino. Segundo, multimodalidade pioneira — devolvendo não só texto, mas a própria voz pré-AVC da paciente e um avatar expressivo. Terceiro, a evidência neurocientífica de que o mapa somatotópico articulatório no córtex sensório-motor permanece preservado após 18 anos de paralisia, e que o ECoG de superfície é estável por meses sem recalibração (como mostra também a análise anatômica complementar aqui ao lado: removendo o SMC, o erro dispara quase ao acaso). Como limitações: foi um estudo prova-de-conceito com apenas 1 participante; ainda usa cabo conectado ao crânio; e precisa evoluir para feedback instantâneo em malha fechada e sistemas sem fio totalmente implantáveis. Em suma, este trabalho mostra que Interfaces Cérebro-Máquina podem restaurar não apenas mensagens básicas, mas identidade, emoção e conexão humana. Muito obrigado — estou aberto às perguntas!"
    }
  ],

  glossary: [
    {
      term: "ICM / BCI (Interface Cérebro-Máquina)",
      def: "Sistema que lê sinais elétricos diretamente do cérebro e os traduz em comandos para computadores, próteses, voz ou avatares, contornando nervos ou músculos lesionados."
    },
    {
      term: "Anartria",
      def: "Perda severa da capacidade de articular palavras devido à paralisia ou fraqueza extrema dos músculos orofaciais e vocais — diferente de afasia, pois a linguagem e o pensamento no córtex estão preservados."
    },
    {
      term: "Tentativa de Fala Silenciosa (Attempted Silent Speech)",
      def: "A paciente tenta ativamente engajar e mover lábios, língua e mandíbula para falar, sem emitir som. É diferente de 'fala imaginada' (pensar nas palavras sem comando motor) e gera sinais motores muito mais fortes."
    },
    {
      term: "ECoG (Eletrocorticografia)",
      def: "Técnica de registro neural com uma grade fina de eletrodos colocada sobre a superfície do córtex (subdural, sem perfurar o tecido). Mais precisa que EEG externo e mais estável/menos invasiva que microagulhas intracorticais."
    },
    {
      term: "HGA (High-Gamma Activity — 70 a 150 Hz)",
      def: "Oscilações rápidas de alta frequência do sinal elétrico cortical. Em neurociência, a HGA é um excelente indicador da atividade local sincronizada dos neurônios logo abaixo de cada eletrodo."
    },
    {
      term: "SMC (Córtex Sensório-Motor)",
      def: "Conjunto formado pelo Giro Pré-Central (PrCG, área motora primária) e Giro Pós-Central (PoCG, área somatossensorial), separados pelo Sulco Central (CS). É a região-chave que comanda a fala."
    },
    {
      term: "RNN Bidirecional (Rede Neural Recorrente)",
      def: "Tipo de modelo de inteligência artificial especializado em sequências temporais. Ser 'bidirecional' significa analisar o sinal neural olhando tanto para instantes anteriores quanto posteriores para prever melhor cada som."
    },
    {
      term: "CTC (Connectionist Temporal Classification) & Beam Search",
      def: "Método de treino e busca que permite associar sinais cerebrais a sequências de fonemas sem precisar saber o milissegundo exato de início/fim de cada som — essencial na fala silenciosa, onde não há áudio para alinhar!"
    },
    {
      term: "WER, PER e CER",
      def: "Word/Phone/Character Error Rate — porcentagem de palavras, fonemas ou caracteres errados (substituições + inserções + deleções). Quanto MENOR, melhor! Abaixo de 30% de WER já é útil clinicamente."
    },
    {
      term: "WPM (Words Per Minute)",
      def: "Palavras por minuto — mede a velocidade de comunicação. Quanto MAIOR, melhor. A paciente tinha 14,2 WPM no rastreador de cabeça e atingiu 78,3 WPM com a neuroprótese."
    },
    {
      term: "HuBERT e Unidades Discretas de Fala",
      def: "Modelo acústico autossupervisionado que transforma áudio contínuo em uma sequência de 100 'blocos sonoros' padronizados. A rede neural prevê esses blocos a partir do cérebro, facilitando sintetizar voz."
    },
    {
      term: "Espectrograma Mel & MCD (Mel-Cepstral Distortion)",
      def: "O espectrograma Mel é uma 'foto' das frequências do som ao longo do tempo (em escala próxima ao ouvido humano). O MCD (em dB) mede a diferença entre o áudio decodificado e o original — quanto MENOR, mais fiel."
    },
    {
      term: "VQ-VAE (Vector-Quantized Variational Autoencoder)",
      def: "Modelo neural usado na Figura 4 para comprimir os 16 movimentos faciais contínuos do avatar em apenas 40 códigos discretos (mais fáceis de prever a partir do cérebro) e depois reconstruí-los suavemente."
    },
    {
      term: "Correlação DTW (Dynamic Time Warping)",
      def: "Técnica que compara duas curvas de movimento (ex: mandíbula do avatar vs. humano saudável) ajustando pequenas diferenças de ritmo/velocidade antes de calcular a correlação (r, de −1 a +1)."
    },
    {
      term: "POA (Place of Articulation) & Somatotopia",
      def: "POA é o local da boca onde o som nasce (lábios, ponta da língua, fundo da língua, laringe). Somatotopia é a organização ordenada dessas partes no mapa do córtex (o famoso 'homúnculo')."
    },
    {
      term: "Boxplot & Significância Estatística (**** P < 0,0001)",
      def: "No boxplot, a linha do meio é a mediana e a caixa mostra os 50% centrais dos dados. Quatro asteriscos (****) indicam que a probabilidade de a diferença observada ter ocorrido por puro acaso é menor que 0,01%."
    }
  ],

  qa: [
    {
      q: "1. Por que usaram ECoG na superfície do cérebro em vez de eletrodos intracorticais (como o Utah array)?",
      a: "O ECoG fica apoiado sobre a superfície pial do córtex sem perfurar o tecido cerebral. Isso traz duas grandes vantagens destacadas no artigo: (1) cobre uma área bem mais ampla do córtex sensório-motor (pegando mão, lábios, língua e laringe ao mesmo tempo); e (2) oferece enorme estabilidade de longo prazo — na Figura 2h, o classificador congelado manteve 96,8% de acerto mesmo após uma pausa de 61 dias, sem exigir recalibração diária."
    },
    {
      q: "2. Qual a diferença entre 'fala imaginada' e 'tentativa de fala silenciosa'?",
      a: "Na fala imaginada (inner speech), a pessoa apenas 'ouve' a frase mentalmente sem ativar comandos motores. Na tentativa de fala silenciosa, a paciente tenta realmente movimentar língua, lábios e mandíbula como se fosse falar — mesmo que a paralisia impeça o movimento visível (a leitura labial do rosto real dela teve 95,8% de erro!). Isso gera sinais motores intensos no córtex sensório-motor."
    },
    {
      q: "3. Como saber se é o cérebro mesmo que está gerando as frases e não o modelo de linguagem 'adivinhando'?",
      a: "A Figura 2b responde isso diretamente! Os autores desligaram completamente o modelo de linguagem e o vocabulário restrito ('Neural decoding alone') e ainda assim a taxa de erro de fonemas foi de apenas 29,4% (contra ~77% no acaso). O modelo de linguagem reduz o erro de 29,4% para 18,5% — ou seja, o cérebro já entrega a maior parte da informação."
    },
    {
      q: "4. Por que o giro pós-central (somatossensorial, PoCG) também ajudou a decodificar a fala?",
      a: "Embora classicamente o giro pré-central seja 'motor' e o pós-central seja 'sensorial', evidências crescentes mostram que o giro pós-central também codifica comandos motores (cópias eferentes). No artigo, o tempo até o pico de ativação foi estatisticamente igual entre o pré-central e o pós-central — mostrando que não era apenas feedback sensorial tardio — e excluir qualquer um dos dois piora o desempenho (Extended Data Fig. 8)."
    },
    {
      q: "5. Se a paciente não fala há 18 anos, como eles conseguiram criar uma voz personalizada parecida com a dela?",
      a: "A família forneceu um trecho curto de vídeo gravado antes do AVC (quando ela tinha menos de 30 anos e falava normalmente). Os pesquisadores usaram um modelo de conversão de voz (YourTTS) condicionado a esse pequeno clipe de áudio para transformar o som neutro sintetizado do cérebro no timbre original dela."
    },
    {
      q: "6. Qual a diferença entre a abordagem 'direta' e a 'acústica' no controle do avatar (Figura 4)?",
      a: "Na abordagem direta (mostrada na Fig. 4a), o cérebro prevê diretamente os movimentos musculares do rosto via VQ-VAE, sem passar por áudio — isso é fundamental para expressões não verbais (sorrisos, emoções, gestos mudos). Na abordagem acústica (usada em tempo real no teste audiovisual), o áudio sintetizado alimenta o software Speech Graphics (50 ms de latência), garantindo sincronia labial perfeita com a voz falada."
    },
    {
      q: "7. Por que o erro na síntese de voz (54,4% WER em 1.024 palavras) parece maior que no texto (25,5% WER)?",
      a: "Duas razões principais: primeiro, na decodificação de texto existe um modelo de linguagem (5-gram) que corrige combinações improváveis de fonemas; na síntese de voz, o áudio sai direto das unidades acústicas sem correção linguística. Segundo, o modelo de síntese usou menos dados de treino (6.449 frases contra 9.506 do texto) porque levava dias para treinar. Em conjuntos focados (50 e 529 frases AAC), o erro perceptual da voz foi baixíssimo (8,2% e 28,2%)."
    },
    {
      q: "8. Quais são as principais limitações do estudo que a professora pode cobrar?",
      a: "(1) Apenas 1 participante (n = 1) — precisa ser validado em outros pacientes e causas de paralisia, como ELA avançada (locked-in). (2) Ainda depende de um conector percutâneo com cabo na cabeça, não sendo ainda um implante sem fio portátil. (3) No teste de 1.024 palavras, a paciente inseria pequenas pausas (300–500 ms) entre palavras para ajudar a segmentar, e o retorno ainda não era em malha fechada instantânea sílaba a sílaba."
    }
  ]
};
