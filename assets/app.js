/* ==========================================================================
   Controlador Interativo da Apresentação (15 min)
   Suporta: navegação por teclado, destaque SVG por painel, modo zoom ampliado,
   cronômetro de 15 min, roteiro de fala, glossário, arguição e lightbox.
   ========================================================================== */

(function () {
  const { meta, slides, glossary, qa } = PRESENTATION_DATA;

  const state = {
    slideIndex: 0,
    panelBySlide: {},   // slideId -> panelId
    viewMode: "spotlight", // "spotlight" | "zoom"
    notesOpen: false,
    timerRunning: false,
    elapsedSec: 0,
    timerInterval: null
  };

  // Inicializa painel padrão de cada slide de figura
  slides.forEach((s) => {
    if (s.type === "figure") {
      state.panelBySlide[s.id] = s.defaultPanel || s.panels[0].id;
    }
  });

  // Elementos principais
  const viewport = document.getElementById("slideViewport");
  const progressFill = document.getElementById("progressFill");
  const slideDots = document.getElementById("slideDots");
  const slideNumPill = document.getElementById("slideNumPill");
  const prevSlideBtn = document.getElementById("prevSlideBtn");
  const nextSlideBtn = document.getElementById("nextSlideBtn");

  const notesBtn = document.getElementById("notesBtn");
  const notesCloseBtn = document.getElementById("notesCloseBtn");
  const notesContent = document.getElementById("notesContent");
  const notesTag = document.getElementById("notesTag");

  const timerWidget = document.getElementById("timerWidget");
  const timerToggleBtn = document.getElementById("timerToggleBtn");
  const timerResetBtn = document.getElementById("timerResetBtn");
  const timerDisplay = document.getElementById("timerDisplay");
  const timerTarget = document.getElementById("timerTarget");

  const glossaryModal = document.getElementById("glossaryModal");
  const qaModal = document.getElementById("qaModal");
  const outlineModal = document.getElementById("outlineModal");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  /* ------------------------------------------------------------------------
     RENDERIZAÇÃO DOS SLIDES
     ------------------------------------------------------------------------ */
  function renderSlide() {
    const slide = slides[state.slideIndex];
    const total = slides.length;

    // Atualiza barra de progresso e controles
    progressFill.style.width = `${((state.slideIndex + 1) / total) * 100}%`;
    slideNumPill.textContent = `${state.slideIndex + 1} / ${total}`;
    prevSlideBtn.disabled = state.slideIndex === 0;
    nextSlideBtn.disabled = state.slideIndex === total - 1;
    timerTarget.textContent = `Meta do slide: ${slide.timeRange}`;

    // Renderiza pontos de navegação inferiores
    renderBottomDots();

    // Monta HTML específico por tipo de slide
    let html = "";
    if (slide.type === "cover") {
      html = renderCoverSlide(slide);
    } else if (slide.type === "context") {
      html = renderContextSlide(slide);
    } else if (slide.type === "figure") {
      html = renderFigureSlide(slide);
    } else if (slide.type === "summary") {
      html = renderSummarySlide(slide);
    }

    viewport.innerHTML = `<div class="slide-container">${html}</div>`;
    viewport.scrollTop = 0;

    // Atualiza notas do apresentador
    updateNotes(slide);

    // Liga eventos internos do slide renderizado
    bindSlideEvents(slide);

    // Sincroniza dimensões exatas da figura para alinhamento perfeito do spotlight
    requestAnimationFrame(syncFigureWrapper);
  }

  let activeCanvasObserver = null;

  function syncFigureWrapper() {
    const area = viewport.querySelector(".figure-canvas-area");
    const wrap = viewport.querySelector(".figure-interactive-wrap");
    const img = wrap ? wrap.querySelector("img.main-fig-img") : null;
    if (!area || !wrap || !img) return;

    const applySize = () => {
      if (!img.naturalWidth || !img.naturalHeight) return;
      const availW = Math.max(120, area.clientWidth - 28);
      const availH = Math.max(120, area.clientHeight - 28);
      const scale = Math.min(availW / img.naturalWidth, availH / img.naturalHeight);
      wrap.style.width = `${Math.floor(img.naturalWidth * scale)}px`;
      wrap.style.height = `${Math.floor(img.naturalHeight * scale)}px`;
    };

    if (img.complete && img.naturalWidth) {
      applySize();
    } else {
      img.addEventListener("load", applySize, { once: true });
    }

    if (activeCanvasObserver) {
      activeCanvasObserver.disconnect();
      activeCanvasObserver = null;
    }
    if (typeof ResizeObserver !== "undefined") {
      activeCanvasObserver = new ResizeObserver(applySize);
      activeCanvasObserver.observe(area);
    }
  }

  function renderHeader(slide) {
    return `
      <div class="slide-header">
        <div class="slide-header-main">
          <div class="slide-kicker">
            <span>${slide.kicker}</span>
            <span class="time-badge">⏱ ${slide.timeRange}</span>
          </div>
          <h1 class="slide-title">${slide.title}</h1>
          <p class="slide-subtitle">${slide.subtitle}</p>
        </div>
      </div>
    `;
  }

  /* SLIDE 1 — CAPA */
  function renderCoverSlide(slide) {
    return `
      <div class="hero-layout">
        <div class="hero-left">
          <div class="journal-tag">
            <span class="nature-em">Nature</span>
            <span>Vol. 620 • 31 Ago 2023 • UCSF &amp; UC Berkeley</span>
          </div>

          <h1 class="hero-title">${meta.articleTitlePt}</h1>
          <p class="hero-original-title">Título original: "${meta.articleTitleEn}"</p>

          <p class="hero-lead">
            Uma Interface Cérebro-Máquina (ICM) multimodal que lê sinais da superfície do córtex da fala
            para devolver <strong>texto rápido</strong>, <strong>voz personalizada</strong> e um
            <strong>avatar facial 3D expressivo</strong> a uma paciente com paralisia severa há 18 anos.
          </p>

          <div class="hero-meta-row">
            <span><strong>Autores:</strong> Metzger, Littlejohn, Silva, Moses, Seaton … &amp; Edward F. Chang</span>
            <span><strong>Duração planejada:</strong> 15 minutos (foco parte a parte nas 5 figuras)</span>
          </div>

          <div class="kpi-grid">
            <div class="kpi-card">
              <span class="kpi-value">78 pal/min</span>
              <span class="kpi-label">Velocidade em Texto</span>
              <span class="kpi-desc">Erro mediano de 25% em 1.024 palavras (&gt;5× mais rápido que antes)</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-value">253</span>
              <span class="kpi-label">Eletrodos ECoG</span>
              <span class="kpi-desc">Grade densa sobre a superfície do córtex (sem perfurar tecido)</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-value">3 Saídas</span>
              <span class="kpi-label">Multimodal</span>
              <span class="kpi-desc">Texto + Síntese de Voz pessoal + Avatar 3D e emoções</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-value">&lt; 2 sem.</span>
              <span class="kpi-label">Treino Rápido</span>
              <span class="kpi-desc">13 dias de coleta (~17,7 h) e estável por meses sem recalibrar</span>
            </div>
          </div>
        </div>

        <div class="hero-right">
          <div class="hero-preview-img-wrap" data-lightbox-src="assets/figures/fig1_a.png" data-lightbox-caption="Visão geral do sistema multimodal (Fig. 1a)">
            <img src="assets/figures/fig1_a.png" alt="Visão geral do sistema multimodal de decodificação de fala" />
          </div>
          <div>
            <div class="explain-block-label" style="margin-bottom: 8px;">Roteiro rápido das 5 figuras (clique para ir direto)</div>
            <div class="roadmap-mini">
              <button class="roadmap-chip" data-jump-slide="2">
                <span class="roadmap-num">F1</span>
                <span><strong>Figura 1:</strong> Implante e sinais básicos</span>
              </button>
              <button class="roadmap-chip" data-jump-slide="3">
                <span class="roadmap-num">F2</span>
                <span><strong>Figura 2:</strong> Texto, erro e estabilidade</span>
              </button>
              <button class="roadmap-chip" data-jump-slide="5">
                <span class="roadmap-num">F3</span>
                <span><strong>Figura 3:</strong> Síntese de voz audível</span>
              </button>
              <button class="roadmap-chip" data-jump-slide="6">
                <span class="roadmap-num">F4</span>
                <span><strong>Figura 4:</strong> Avatar 3D e emoções</span>
              </button>
              <button class="roadmap-chip" data-jump-slide="7" style="grid-column: span 2;">
                <span class="roadmap-num">F5</span>
                <span><strong>Figura 5:</strong> Base neurocientífica — somatotopia após 18 anos</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* SLIDE 2 — CONTEXTO CLÍNICO & NEUROANATOMIA */
  function renderContextSlide(slide) {
    return `
      ${renderHeader(slide)}
      <div class="context-grid">
        <div class="context-cards">
          <div class="info-card accent-left">
            <h3>🩺 1. Quem é a participante (Bravo-3)?</h3>
            <ul>
              <li>Mulher de <strong>47 anos</strong> que sofreu um <strong>AVC no tronco encefálico (ponte)</strong> aos 30 anos (há mais de 18 anos).</li>
              <li>Ficou com <strong>tetraplegia</strong> (não consegue digitar) e <strong>anartria</strong> (incapacidade de articular palavras — inteligibilidade clínica de 0% em frases).</li>
              <li><strong>Cognição preservada:</strong> 29/30 no Mini-Exame do Estado Mental (só perdeu 1 ponto por não conseguir desenhar fisicamente).</li>
              <li><strong>Antes da ICM:</strong> comunicava-se usando um rastreador de cabeça (Tobii Dynavox) selecionando letras a no máximo <strong>14,2 palavras/min</strong>.</li>
            </ul>
          </div>

          <div class="info-card indigo-left">
            <h3>🗣️ 2. O conceito-chave: "Tentativa de Fala Silenciosa"</h3>
            <p>A participante lia uma frase na tela e, após o sinal verde, tentava falar em silêncio — engajando seus músculos da boca o máximo possível, mesmo sem conseguir vocalizar.</p>
            <div class="comparison-pill-row">
              <div class="mini-compare-box">
                <div class="label">Fala Imaginada (não usada)</div>
                <div class="val">Só "pensar" nas palavras</div>
                <div class="sub">Gera atividade motora cortical bem mais fraca e difusa.</div>
              </div>
              <div class="mini-compare-box good">
                <div class="label">Tentativa de Fala Silenciosa ✓</div>
                <div class="val">Tentar mover língua e lábios</div>
                <div class="sub">Ativa fortemente o córtex sensório-motor mesmo com paralisia!</div>
              </div>
            </div>
          </div>

          <div class="info-card amber-left">
            <h3>⚡ 3. O que o implante mede no cérebro?</h3>
            <ul>
              <li><strong>ECoG de alta densidade (253 canais):</strong> grade flexível apoiada na <em>superfície</em> do hemisfério esquerdo (subdural — <strong>não perfura</strong> o tecido neural), eletrodos a cada 3 mm.</li>
              <li><strong>HGA (High-Gamma Activity, 70–150 Hz):</strong> oscilações rápidas que refletem diretamente o disparo dos neurônios locais logo abaixo de cada eletrodo (+ sinais lentos 0,3–17 Hz).</li>
              <li><strong>3 conjuntos de frases testados:</strong> <em>50-phrase-AAC</em> (frases essenciais), <em>529-phrase-AAC</em> (diálogo) e <em>1024-word-General</em> (vocabulário aberto de conversas reais).</li>
            </ul>
          </div>
        </div>

        <div class="anatomy-card">
          <div class="panel-badge-row">
            <span class="panel-pill">Anatomia do Implante • Extended Data Fig. 7a</span>
            <button class="zoom-action-btn" data-lightbox-src="assets/figures/edfig7_a.png" data-lightbox-caption="Anatomia cortical sob a grade de 253 eletrodos (Extended Data Fig. 7a)">🔍 Ampliar</button>
          </div>
          <div class="anatomy-img-box" data-lightbox-src="assets/figures/edfig7_a.png" data-lightbox-caption="Anatomia cortical sob a grade de 253 eletrodos (Extended Data Fig. 7a)">
            <img src="assets/figures/edfig7_a.png" alt="Mapa anatômico dos 253 eletrodos sobre PrCG, PoCG e Lobo Temporal" />
          </div>
          <div class="legend-list">
            <div class="legend-item">
              <span class="swatch" style="background:#5b8ec9;"></span>
              <div><strong>PrCG (Giro Pré-Central):</strong> córtex motor primário — envia os comandos de movimento da fala.</div>
            </div>
            <div class="legend-item">
              <span class="swatch" style="background:#d97b7b;"></span>
              <div><strong>PoCG (Giro Pós-Central):</strong> córtex somatossensorial — também codifica comandos motores!</div>
            </div>
            <div class="legend-item">
              <span class="swatch" style="background:#7c6bb8;"></span>
              <div><strong>SMC (PrCG + PoCG):</strong> Córtex Sensório-Motor — região mais crítica para decodificação.</div>
            </div>
            <div class="legend-item">
              <span class="swatch" style="background:#46a87a;"></span>
              <div><strong>Lobo Temporal:</strong> áreas auditivas/linguagem que complementam o sinal.</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* SLIDES 3 A 9 — EXPLORADOR INTERATIVO DE FIGURAS */
  function renderFigureSlide(slide) {
    const activePanelId = state.panelBySlide[slide.id] || slide.panels[0].id;
    const activeIdx = Math.max(0, slide.panels.findIndex((p) => p.id === activePanelId));
    const activePanel = slide.panels[activeIdx];
    const hasCrop = Boolean(activePanel.img);
    const effectiveMode = hasCrop ? state.viewMode : "spotlight";

    // Hotspots clicáveis apenas para painéis que possuem box
    const boxPanels = slide.panels.filter((p) => p.box);

    // SVG spotlight mask quando um painel específico está ativo no modo spotlight
    let spotlightSvg = "";
    if (effectiveMode === "spotlight" && activePanel.box) {
      const b = activePanel.box;
      const maskId = `mask-${slide.id}`;
      spotlightSvg = `
        <svg class="spotlight-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <mask id="${maskId}">
              <rect x="0" y="0" width="100" height="100" fill="white"></rect>
              <rect x="${b.left}" y="${b.top}" width="${b.width}" height="${b.height}" rx="0.8" fill="black"></rect>
            </mask>
          </defs>
          <rect x="0" y="0" width="100" height="100" fill="rgba(15, 23, 42, 0.44)" mask="url(#${maskId})"></rect>
        </svg>
      `;
    }

    const hotspotsHtml = boxPanels
      .map((p) => {
        const isActive = p.id === activePanel.id;
        return `
          <button
            class="panel-hotspot ${isActive ? "active" : ""}"
            data-select-panel="${p.id}"
            style="left:${p.box.left}%; top:${p.box.top}%; width:${p.box.width}%; height:${p.box.height}%;"
            title="Clique para detalhar a Parte ${p.tabLabel}: ${p.heading}"
            aria-label="Selecionar painel ${p.tabLabel}"
          >
            <span class="hotspot-tag">${p.tabLabel}</span>
          </button>
        `;
      })
      .join("");

    // Conteúdo da área da figura (modo figura inteira vs modo zoom ampliado)
    const stageMediaHtml =
      effectiveMode === "zoom" && hasCrop
        ? `
          <div class="zoomed-panel-wrap" data-lightbox-src="${activePanel.img}" data-lightbox-caption="${activePanel.badge} — ${activePanel.heading}">
            <img src="${activePanel.img}" alt="${activePanel.badge}: ${activePanel.heading}" />
            <div class="zoomed-caption-bar">
              <span>Recorte em alta resolução • <strong>${activePanel.badge}</strong> (clique na imagem para tela cheia)</span>
            </div>
          </div>
        `
        : `
          <div class="figure-interactive-wrap">
            <img class="main-fig-img" src="${slide.fullImg}" alt="${slide.title}" />
            ${spotlightSvg}
            <div class="panel-hotspots-layer">${hotspotsHtml}</div>
          </div>
        `;

    // Abas dos painéis
    const tabsHtml = slide.panels
      .map((p) => {
        const isActive = p.id === activePanel.id;
        return `<button class="panel-tab ${isActive ? "active" : ""}" data-select-panel="${p.id}">${p.id === "overview" ? "Visão Geral" : `Parte ${p.tabLabel}`}</button>`;
      })
      .join("");

    // Tabela 1 opcional no Slide 5
    let table1Html = "";
    if (slide.showTable1 && slide.table1Rows) {
      const rows = slide.table1Rows
        .map(
          (r) => `
            <tr>
              <td>${r.target}</td>
              <td><strong>${r.decoded}</strong></td>
              <td><span class="wer-pill ${r.cls}">${r.wer}</span></td>
            </tr>
          `
        )
        .join("");
      table1Html = `
        <div class="table1-box">
          <div class="table1-title">📋 Exemplos reais da Tabela 1 (1.024 palavras em tempo real — 44,6% perfeitas!)</div>
          <table class="mini-table">
            <thead>
              <tr><th>Frase-alvo</th><th>Decodificada</th><th>WER</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    }

    const lightboxTargetSrc = effectiveMode === "zoom" && hasCrop ? activePanel.img : slide.fullImg;
    const lightboxTargetCap = effectiveMode === "zoom" && hasCrop
      ? `${activePanel.badge} — ${activePanel.heading}`
      : `${slide.title}`;

    return `
      ${renderHeader(slide)}
      <div class="figure-slide-grid">
        <!-- COLUNA ESQUERDA: PALCO DA FIGURA -->
        <section class="figure-stage-card" aria-label="Visualização da figura do artigo">
          <div class="figure-toolbar">
            <div class="view-mode-group" role="tablist" aria-label="Modo de visualização da imagem">
              <button class="view-mode-btn ${effectiveMode === "spotlight" ? "active" : ""}" data-view-mode="spotlight">
                🔦 Destaque na Figura
              </button>
              <button class="view-mode-btn ${effectiveMode === "zoom" ? "active" : ""}" data-view-mode="zoom" ${!hasCrop ? "disabled" : ""} title="${hasCrop ? "Ampliar apenas este painel (Tecla Z)" : "Selecione uma parte (A, B, C...) para dar zoom"}">
                🔎 Zoom no Painel
              </button>
            </div>
            <div class="figure-toolbar-right">
              <span class="hint-badge">Clique nos blocos da imagem ou use 1–9</span>
              <button class="zoom-action-btn" data-lightbox-src="${lightboxTargetSrc}" data-lightbox-caption="${lightboxTargetCap}">
                ⛶ Tela Cheia
              </button>
            </div>
          </div>

          <div class="figure-canvas-area">
            ${stageMediaHtml}
          </div>

          <div class="figure-footer-note">
            <span>${slide.captionShort}</span>
            <span>Tecla <strong>Z</strong> alterna Destaque / Zoom</span>
          </div>
        </section>

        <!-- COLUNA DIREITA: EXPLICAÇÃO DIDÁTICA PARTE A PARTE -->
        <aside class="explain-card" aria-label="Explicação detalhada do painel selecionado">
          <div class="panel-tabs-bar">${tabsHtml}</div>

          <div class="explain-scroll" id="explainScroll">
            <div class="panel-badge-row">
              <span class="panel-pill">${activePanel.badge}</span>
            </div>

            <h2 class="panel-heading">${activePanel.heading}</h2>

            <div class="explain-block">
              <span class="explain-block-label">O que estamos vendo</span>
              <p class="explain-text">${activePanel.what}</p>
            </div>

            <div class="explain-block">
              <span class="explain-block-label">Detalhamento passo a passo</span>
              <ul class="explain-bullets">
                ${activePanel.bullets.map((b) => `<li>${b}</li>`).join("")}
              </ul>
            </div>

            ${
              activePanel.analogy
                ? `<div class="analogy-box"><strong>💡 Analogia para explicar fácil</strong>${activePanel.analogy}</div>`
                : ""
            }

            <div class="takeaway-box">
              <strong>🎯 Ponto-chave para a apresentação</strong>
              ${activePanel.takeaway}
            </div>

            ${table1Html}
          </div>

          <div class="panel-stepper-footer">
            <button class="stepper-btn" id="prevPanelBtn" ${activeIdx === 0 ? "disabled" : ""}>← Parte anterior</button>
            <span class="stepper-counter">Parte ${activeIdx + 1} / ${slide.panels.length}</span>
            <button class="stepper-btn primary" id="nextPanelBtn" ${activeIdx === slide.panels.length - 1 ? "disabled" : ""}>Próxima parte →</button>
          </div>
        </aside>
      </div>
    `;
  }

  /* SLIDE 10 — CONCLUSÕES & LIMITAÇÕES */
  function renderSummarySlide(slide) {
    return `
      ${renderHeader(slide)}
      <div class="summary-grid">
        <section class="summary-col">
          <div class="summary-col-head">
            <span class="col-icon teal">🏆</span>
            <h3>Principais Avanços do Artigo</h3>
          </div>
          <ul class="summary-list">
            <li>
              <strong>1. Velocidade e Vocabulário Sem Precedentes</strong>
              78,3 pal/min em tempo real (&gt;5× mais rápido que o dispositivo anterior), 25,5% de erro em 1.024 palavras e escalável até <strong>39.378 palavras</strong> (27,6% WER) em menos de 2 semanas de treino.
            </li>
            <li>
              <strong>2. Comunicação Multimodal Completa</strong>
              Pela primeira vez na paralisia severa, um único implante gerou texto, <strong>voz inteligível personalizada</strong> (com o timbre pré-AVC da paciente) e um <strong>avatar facial 3D</strong> com leitura labial e emoções (96,9% nas emoções fortes).
            </li>
            <li>
              <strong>3. Descoberta Neurocientífica &amp; Estabilidade</strong>
              A somatotopia articulatória (mão → lábios → língua e laringe) sobreviveu a <strong>18 anos de paralisia</strong>; e o ECoG de superfície ficou estável por meses (96,8% de acerto após 61 dias de pausa!).
            </li>
          </ul>
        </section>

        <section class="summary-col">
          <div class="summary-col-head">
            <span class="col-icon amber">⚠️</span>
            <h3>Limitações &amp; Próximos Passos</h3>
          </div>
          <ul class="summary-list">
            <li>
              <strong>Estudo com apenas 1 participante (n = 1)</strong>
              É uma prova de conceito: precisa ser validado em mais pacientes e em outras causas de paralisia (como pacientes com ELA em estado <em>locked-in</em> total).
            </li>
            <li>
              <strong>Hardware com cabo percutâneo</strong>
              O implante atual ainda usa um pedestal no crânio ligado por cabo ao computador — o futuro clínico exige sistemas <strong>totalmente implantáveis e sem fio</strong>.
            </li>
            <li>
              <strong>Feedback instantâneo em malha fechada</strong>
              Reduzir ainda mais a latência e dar retorno audiovisual contínuo durante a fala deve acelerar o aprendizado neural e melhorar a naturalidade.
            </li>
            <li>
              <strong>Integração no mundo real</strong>
              Conectar a neuroprótese a aplicativos cotidianos (mensagens, videochamadas, trabalho e redes sociais) para ampliar autonomia e qualidade de vida.
            </li>
          </ul>
        </section>

        <section class="summary-col">
          <div class="summary-col-head">
            <span class="col-icon indigo">🧠</span>
            <h3>Bônus Anatômico (Extended Data)</h3>
          </div>
          <p class="explain-text" style="font-size:13px;">
            Nas figuras complementares, os autores confirmam que <strong>os mesmos eletrodos do SMC</strong> (giro pré-central + pós-central) impulsionam texto, voz e avatar (<em>r</em> = 0,87 a 0,93). Ao excluir o SMC (gráfico abaixo), o desempenho colapsa quase ao acaso!
          </p>
          <div class="edfig-preview-card" data-lightbox-src="assets/figures/edfig8.png" data-lightbox-caption="Extended Data Fig. 8 — Efeito de excluir cada região anatômica no texto (a), voz (b) e avatar (c)">
            <img src="assets/figures/edfig8.png" alt="Extended Data Fig. 8: impacto da exclusão de regiões anatômicas" />
            <span>🔍 Clique para ampliar Extended Data Fig. 8</span>
          </div>
          <div class="closing-quote">
            <strong>Mensagem final para a turma:</strong> Esta neuroprótese vai além de "digitar com o pensamento" — ela aponta o caminho para devolver <strong>voz, expressão emocional, identidade e pertencimento social</strong> a pessoas com paralisia grave.
          </div>
        </section>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     NOTAS DO APRESENTADOR (ROTEIRO DE FALA)
     ------------------------------------------------------------------------ */
  function updateNotes(slide) {
    if (slide.type === "figure") {
      const activePanelId = state.panelBySlide[slide.id];
      const activePanel = slide.panels.find((p) => p.id === activePanelId) || slide.panels[0];
      notesTag.textContent = `🎙️ Roteiro • ${activePanel.badge}`;
      notesContent.innerHTML = `
        <div>${activePanel.cue || slide.notes}</div>
        ${slide.notes ? `<span class="notes-panel-cue"><strong>Dica geral do slide:</strong> ${slide.notes}</span>` : ""}
      `;
    } else {
      notesTag.textContent = `🎙️ Roteiro • Slide ${state.slideIndex + 1}`;
      notesContent.textContent = slide.notes;
    }
  }

  /* ------------------------------------------------------------------------
     EVENTOS DINÂMICOS DO SLIDE
     ------------------------------------------------------------------------ */
  function bindSlideEvents(slide) {
    // Botões de pular direto para um slide (capa)
    viewport.querySelectorAll("[data-jump-slide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        goToSlide(Number(btn.getAttribute("data-jump-slide")));
      });
    });

    // Lightbox em qualquer imagem ampliável
    viewport.querySelectorAll("[data-lightbox-src]").forEach((el) => {
      el.addEventListener("click", () => {
        openLightbox(
          el.getAttribute("data-lightbox-src"),
          el.getAttribute("data-lightbox-caption") || "Figura ampliada"
        );
      });
    });

    if (slide.type !== "figure") return;

    // Seleção de painel (abas e hotspots sobre a imagem)
    viewport.querySelectorAll("[data-select-panel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-select-panel");
        state.panelBySlide[slide.id] = pid;
        renderSlide();
      });
    });

    // Alternância Destaque vs Zoom
    viewport.querySelectorAll("[data-view-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        state.viewMode = btn.getAttribute("data-view-mode");
        renderSlide();
      });
    });

    // Botões Próxima parte / Parte anterior
    const prevP = document.getElementById("prevPanelBtn");
    const nextP = document.getElementById("nextPanelBtn");
    const idx = Math.max(0, slide.panels.findIndex((p) => p.id === state.panelBySlide[slide.id]));

    if (prevP) {
      prevP.addEventListener("click", () => {
        if (idx > 0) {
          state.panelBySlide[slide.id] = slide.panels[idx - 1].id;
          renderSlide();
        }
      });
    }
    if (nextP) {
      nextP.addEventListener("click", () => {
        if (idx < slide.panels.length - 1) {
          state.panelBySlide[slide.id] = slide.panels[idx + 1].id;
          renderSlide();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     NAVEGAÇÃO INFERIOR & MODAIS
     ------------------------------------------------------------------------ */
  function renderBottomDots() {
    slideDots.innerHTML = slides
      .map(
        (s, i) => `
          <button class="slide-dot-btn ${i === state.slideIndex ? "active" : ""}" data-dot-idx="${i}" title="${s.title} (${s.timeRange})">
            ${s.shortLabel}
          </button>
        `
      )
      .join("");

    slideDots.querySelectorAll("[data-dot-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        goToSlide(Number(btn.getAttribute("data-dot-idx")));
      });
    });

    // Mantém o botão ativo visível
    const activeBtn = slideDots.querySelector(".slide-dot-btn.active");
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }

  function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    state.slideIndex = index;
    renderSlide();
  }

  function toggleNotes(forceState) {
    state.notesOpen = typeof forceState === "boolean" ? forceState : !state.notesOpen;
    document.body.classList.toggle("notes-open", state.notesOpen);
    notesBtn.classList.toggle("active", state.notesOpen);
  }

  /* CRONÔMETRO DE 15 MINUTOS */
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateTimerUI() {
    timerDisplay.textContent = formatTime(state.elapsedSec);
    timerWidget.classList.toggle("running", state.timerRunning);
    timerWidget.classList.toggle("overtime", state.elapsedSec > meta.totalMinutes * 60);
    timerToggleBtn.textContent = state.timerRunning ? "⏸" : "▶";
  }

  function toggleTimer() {
    if (state.timerRunning) {
      clearInterval(state.timerInterval);
      state.timerRunning = false;
    } else {
      state.timerRunning = true;
      state.timerInterval = setInterval(() => {
        state.elapsedSec += 1;
        updateTimerUI();
      }, 1000);
    }
    updateTimerUI();
  }

  function resetTimer() {
    clearInterval(state.timerInterval);
    state.timerRunning = false;
    state.elapsedSec = 0;
    updateTimerUI();
  }

  /* MODAIS */
  function openModal(modalEl) {
    closeAllModals();
    modalEl.classList.add("open");
  }

  function closeAllModals() {
    [glossaryModal, qaModal, outlineModal].forEach((m) => m.classList.remove("open"));
    lightbox.classList.remove("open");
  }

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("open");
  }

  function populateGlossary(filter = "") {
    const q = filter.trim().toLowerCase();
    const list = document.getElementById("glossaryList");
    const filtered = glossary.filter(
      (g) => g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
    );
    list.innerHTML = filtered
      .map(
        (g) => `
          <div class="glossary-item">
            <div class="glossary-term">${g.term}</div>
            <div class="glossary-def">${g.def}</div>
          </div>
        `
      )
      .join("");
  }

  function populateQA() {
    const list = document.getElementById("qaList");
    list.innerHTML = qa
      .map(
        (item, idx) => `
          <div class="qa-item ${idx === 0 ? "open" : ""}">
            <button class="qa-q">
              <span>${item.q}</span>
              <span class="qa-chevron">▼</span>
            </button>
            <div class="qa-a">${item.a}</div>
          </div>
        `
      )
      .join("");

    list.querySelectorAll(".qa-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.parentElement.classList.toggle("open");
      });
    });
  }

  function populateOutline() {
    const grid = document.getElementById("outlineGrid");
    grid.innerHTML = slides
      .map(
        (s, i) => `
          <button class="outline-card ${i === state.slideIndex ? "active" : ""}" data-outline-idx="${i}">
            <div class="outline-card-top">
              <span>Slide ${i + 1}</span>
              <span>⏱ ${s.timeRange}</span>
            </div>
            <div class="outline-card-title">${s.title}</div>
            <div class="outline-card-sub">${s.subtitle}</div>
          </button>
        `
      )
      .join("");

    grid.querySelectorAll("[data-outline-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        goToSlide(Number(btn.getAttribute("data-outline-idx")));
        closeAllModals();
      });
    });
  }

  /* ------------------------------------------------------------------------
     LISTENERS GLOBAIS & ATALHOS DE TECLADO
     ------------------------------------------------------------------------ */
  prevSlideBtn.addEventListener("click", () => goToSlide(state.slideIndex - 1));
  nextSlideBtn.addEventListener("click", () => goToSlide(state.slideIndex + 1));
  notesBtn.addEventListener("click", () => toggleNotes());
  notesCloseBtn.addEventListener("click", () => toggleNotes(false));

  timerToggleBtn.addEventListener("click", toggleTimer);
  timerResetBtn.addEventListener("click", resetTimer);

  document.getElementById("glossaryBtn").addEventListener("click", () => {
    populateGlossary("");
    document.getElementById("glossarySearch").value = "";
    openModal(glossaryModal);
    setTimeout(() => document.getElementById("glossarySearch").focus(), 40);
  });

  document.getElementById("glossarySearch").addEventListener("input", (e) => {
    populateGlossary(e.target.value);
  });

  document.getElementById("qaBtn").addEventListener("click", () => {
    populateQA();
    openModal(qaModal);
  });

  document.getElementById("outlineBtn").addEventListener("click", () => {
    populateOutline();
    openModal(outlineModal);
  });

  document.getElementById("fullscreenBtn").addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  [glossaryModal, qaModal, outlineModal].forEach((m) => {
    m.addEventListener("click", (e) => {
      if (e.target === m) closeAllModals();
    });
  });

  document.getElementById("lightboxCloseBtn").addEventListener("click", closeAllModals);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeAllModals();
  });

  // Atalhos de teclado
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") {
      if (e.key === "Escape") closeAllModals();
      return;
    }

    if (e.key === "Escape") {
      closeAllModals();
      return;
    }

    // Se algum modal está aberto, ignora atalhos de navegação
    if (
      glossaryModal.classList.contains("open") ||
      qaModal.classList.contains("open") ||
      outlineModal.classList.contains("open") ||
      lightbox.classList.contains("open")
    ) {
      return;
    }

    const slide = slides[state.slideIndex];

    if (e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      goToSlide(state.slideIndex + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      goToSlide(state.slideIndex - 1);
    } else if (e.key === "n" || e.key === "N") {
      toggleNotes();
    } else if (e.key === "g" || e.key === "G") {
      populateGlossary("");
      openModal(glossaryModal);
    } else if (e.key === "q" || e.key === "Q") {
      populateQA();
      openModal(qaModal);
    } else if (e.key === "o" || e.key === "O") {
      populateOutline();
      openModal(outlineModal);
    } else if (e.key === "f" || e.key === "F") {
      document.getElementById("fullscreenBtn").click();
    } else if ((e.key === "z" || e.key === "Z") && slide.type === "figure") {
      const cur = slide.panels.find((p) => p.id === state.panelBySlide[slide.id]);
      if (cur && cur.img) {
        state.viewMode = state.viewMode === "spotlight" ? "zoom" : "spotlight";
        renderSlide();
      }
    } else if (slide.type === "figure" && /^[1-9]$/.test(e.key)) {
      const pIdx = Number(e.key) - 1;
      if (pIdx < slide.panels.length) {
        state.panelBySlide[slide.id] = slide.panels[pIdx].id;
        renderSlide();
      }
    } else if (slide.type === "figure" && (e.key === "ArrowDown" || e.key === "]")) {
      e.preventDefault();
      const idx = slide.panels.findIndex((p) => p.id === state.panelBySlide[slide.id]);
      if (idx < slide.panels.length - 1) {
        state.panelBySlide[slide.id] = slide.panels[idx + 1].id;
        renderSlide();
      }
    } else if (slide.type === "figure" && (e.key === "ArrowUp" || e.key === "[")) {
      e.preventDefault();
      const idx = slide.panels.findIndex((p) => p.id === state.panelBySlide[slide.id]);
      if (idx > 0) {
        state.panelBySlide[slide.id] = slide.panels[idx - 1].id;
        renderSlide();
      }
    }
  });

  window.addEventListener("resize", syncFigureWrapper);

  // Inicialização
  populateGlossary();
  populateQA();
  renderSlide();
  updateTimerUI();
})();
