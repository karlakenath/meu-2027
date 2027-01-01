(function () {
  'use strict';

  const STORAGE_KEY = 'meu2027_state_v1';
  const WEEKLY_GOAL_COUNT = 30;
  const WEEKLY_TOTAL_SLOTS = 42;
  const VISION_AUTOPLAY_MS = 1800;

  const DEFAULT_DREAM_IMAGES = {
    dream_portugal: './imagens/portugal.jpg',
    dream_instagram: './imagens/instagram.jpg',
    dream_trafego: './imagens/trafego.jpg',
    dream_corpo: './imagens/corpo.jpg',
    dream_reserva: './imagens/reserva.jpg',
    dream_viagens: './imagens/viagens.jpg',
    dream_deus: './imagens/fe.jpg'
  };

  const HABITS = [
    {
      id: 'corpo',
      emoji: '👟',
      title: 'Corpo (65kg & Energia)',
      desc: 'Treino, caminhada (30 min) ou bater a meta de água',
      examples: [
        '1. Ir à academia ou treinar em casa (25–45 min)',
        '2. Bater a meta de água + proteína',
        '3. Caminhada leve se estiver muito cansada'
      ]
    },
    {
      id: 'audiencia',
      emoji: '📱',
      title: 'Audiência (20k no Instagram)',
      desc: '1 vídeo/take gravado, 1 story com valor ou 1 post',
      examples: [
        '1. Gravar 1 take do dia a dia em Portugal',
        '2. Responder dúvidas nos Stories/DM',
        '3. Publicar ou roteirizar 1 Reel/Carrossel'
      ]
    },
    {
      id: 'trafego',
      emoji: '🎯',
      title: 'Tráfego Pago',
      desc: '20 min de aula, análise de campanha ou rascunho de anúncio',
      examples: [
        '1. Estudar 1 aula curta (Meta Ads)',
        '2. Analisar métricas de uma campanha (CTR, CPC, leads)',
        '3. Escrever 1 ideia de criativo ou público'
      ]
    },
    {
      id: 'caixa',
      emoji: '💰',
      title: 'Caixa (€ 20k)',
      desc: 'Registrar gastos do dia e proteger a Reserva € 20k',
      examples: [
        '1. Anotar gastos/entradas em 2 min',
        '2. Separar o aporte mensal da Reserva € 20k',
        '3. Adiar qualquer compra não essencial por 24h'
      ]
    },
    {
      id: 'portugal',
      emoji: '🇵🇹',
      title: 'Estabilização em Portugal',
      desc: '1 micro-passo na matrícula do Killian, saúde/AIMA, lar ou trabalho',
      examples: [
        '1. Avançar matrícula, material ou rotina escolar do Killian',
        '2. Encaminhar número de utente (saúde) ou acompanhar AIMA/residência',
        '3. Organizar a casa, custos fixos ou rotina',
        '4. Concluir 1 entrega ou ajuste de trabalho'
      ]
    },
    {
      id: 'fe',
      emoji: '🙏',
      title: 'Fé / Devocional',
      desc: '10 min de oração, leitura bíblica ou gratidão',
      examples: [
        '1. Ler 1 capítulo ou devocional curto',
        '2. Fazer uma oração intencional pelo dia',
        '3. Anotar 3 motivos de gratidão'
      ]
    }
  ];

  const RITUAL_ITEMS = [
    { id: 'habitos', label: 'Revisei meus checkboxes da semana (meta 30/42)' },
    { id: 'financeiro', label: 'Atualizei meu resumo financeiro e saldo da reserva em €' },
    { id: 'foco', label: 'Defini 1 foco claro para começar a segunda-feira em paz' }
  ];

  const PRIORITY_ORDER = { alta: 1, media: 2, baixa: 3 };
  const PRIORITY_LABELS = {
    alta: 'P1 · Alta',
    media: 'P2 · Média',
    baixa: 'P3 · Baixa'
  };
  const PRIORITY_CLASSES = {
    alta: 'badge-high',
    media: 'badge-med',
    baixa: 'badge-low'
  };

  const QUARTER_ORDER = { T1: 1, T2: 2, T3: 3, T4: 4 };
  const QUARTER_DEFAULT_MONTH = { T1: 'Jan', T2: 'Abr', T3: 'Jul', T4: 'Out' };
  const DAY_SHORT = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  const MONTH_SHORT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const MONTH_LABELS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const MONTH_FULL = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const MONTHLY_AREAS = [
    {
      id: 'corpo',
      emoji: '👟',
      label: 'Corpo',
      defaultText: 'Fechar 16 treinos no mês e manter água + proteína'
    },
    {
      id: 'audiencia',
      emoji: '📱',
      label: 'Audiência',
      defaultText: 'Publicar 12+ Reels e crescer +1.400 seguidores'
    },
    {
      id: 'trafego',
      emoji: '🎯',
      label: 'Tráfego Pago',
      defaultText: 'Concluir módulo de Meta Ads e analisar 4 campanhas'
    },
    {
      id: 'caixa',
      emoji: '💰',
      label: 'Reserva € 20k',
      defaultText: 'Mapear custos fixos em Portugal e definir aporte fixo mensal'
    },
    {
      id: 'portugal',
      emoji: '🇵🇹',
      label: 'Portugal',
      defaultText: 'Matricular o Killian (2º período), organizar material e rotina'
    },
    {
      id: 'viagens',
      emoji: '🌍',
      label: '5 Países',
      defaultText: 'Portugal concluído (1/5) · Planejar o 2º país econômico'
    },
    {
      id: 'fe',
      emoji: '🙏',
      label: 'Fé',
      defaultText: 'Manter devocional e gratidão em 25+ dias do mês'
    }
  ];

  const DEFAULT_WEEKLY_FOCUS = {
    '2027-01-W1': [
      { id: 'wf_2701_w1_1', text: 'Encaminhar matrícula escolar do Killian (2º período)', done: false },
      { id: 'wf_2701_w1_2', text: 'Mapear custos fixos reais em Portugal e definir aporte mensal (€)', done: false },
      { id: 'wf_2701_w1_3', text: 'Treinar 4x + publicar 3 conteúdos no Instagram', done: false }
    ],
    '2027-01-W2': [
      { id: 'wf_2701_w2_1', text: 'Finalizar pendências/materiais da escola do Killian', done: false },
      { id: 'wf_2701_w2_2', text: 'Estudar fundamentos de Tráfego Pago (estrutura, Pixel/API e públicos)', done: false },
      { id: 'wf_2701_w2_3', text: 'Manter devocional diário (10 min) + fechar 3–4 posts', done: false }
    ],
    '2027-01-W3': [
      { id: 'wf_2701_w3_1', text: 'Organizar rotina da casa e fluxo de trabalho remoto', done: false },
      { id: 'wf_2701_w3_2', text: 'Revisar orçamento do mês (cortar gastos sem retorno)', done: false },
      { id: 'wf_2701_w3_3', text: 'Subir/analisar 1 campanha teste no Meta Ads + treinar 4x', done: false }
    ],
    '2027-01-W4': [
      { id: 'wf_2701_w4_1', text: 'Avançar no número de utente (saúde) / acompanhar AIMA', done: false },
      { id: 'wf_2701_w4_2', text: 'Esboçar plano econômico do 2º país (viagens: 1/5 concluído)', done: false },
      { id: 'wf_2701_w4_3', text: 'Revisar Janeiro (rumo aos 4k no Insta e aporte do mês)', done: false }
    ]
  };

  const CHECK_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  const CHECK_ICON_SM = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  const TRASH_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';
  const EDIT_ICON = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>';
  const CHEVRON_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

  // ---------------------------------------------------------------------------
  // Utilities (Local Dates, Mon–Sun Weeks, Euro Parsing/Formatting, Safety)
  // ---------------------------------------------------------------------------
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function toDateKey(date) {
    const d = date instanceof Date ? date : new Date(date);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function toMonthKey(date) {
    const d = date instanceof Date ? date : new Date(date);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1);
  }

  function shiftMonthKey(monthKey, delta) {
    const parts = String(monthKey || '').split('-').map(Number);
    const now = new Date();
    const year = parts.length === 2 && !Number.isNaN(parts[0]) ? parts[0] : now.getFullYear();
    const month = parts.length === 2 && !Number.isNaN(parts[1]) ? parts[1] - 1 : now.getMonth();
    const d = new Date(year, month + delta, 1);
    return toMonthKey(d);
  }

  function formatMonthKeyLabel(monthKey) {
    const parts = String(monthKey || '').split('-').map(Number);
    const now = new Date();
    const year = parts.length === 2 && !Number.isNaN(parts[0]) ? parts[0] : now.getFullYear();
    const monthIdx = parts.length === 2 && !Number.isNaN(parts[1]) ? clamp(parts[1] - 1, 0, 11) : now.getMonth();
    return MONTH_FULL[monthIdx] + ' ' + year;
  }

  function getFocusWeekKey(dateKey) {
    const d = parseDateKey(dateKey);
    const day = d.getDate();
    const weekNum = day <= 7 ? 1 : (day <= 14 ? 2 : (day <= 21 ? 3 : 4));
    return toMonthKey(d) + '-W' + weekNum;
  }

  function parseFocusWeekKey(focusWeekKey) {
    const match = /^(\d{4})-(\d{2})-W([1-4])$/.exec(String(focusWeekKey || ''));
    if (match) {
      return {
        year: Number(match[1]),
        month: Number(match[2]),
        weekNum: Number(match[3])
      };
    }
    const now = new Date();
    const day = now.getDate();
    return {
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      weekNum: day <= 7 ? 1 : (day <= 14 ? 2 : (day <= 21 ? 3 : 4))
    };
  }

  function shiftFocusWeekKey(focusWeekKey, delta) {
    const parsed = parseFocusWeekKey(focusWeekKey);
    let { year, month, weekNum } = parsed;
    weekNum += delta;
    while (weekNum > 4) {
      weekNum -= 4;
      month += 1;
      if (month > 12) {
        month = 1;
        year += 1;
      }
    }
    while (weekNum < 1) {
      weekNum += 4;
      month -= 1;
      if (month < 1) {
        month = 12;
        year -= 1;
      }
    }
    return year + '-' + pad2(month) + '-W' + weekNum;
  }

  function formatFocusWeekLabel(focusWeekKey) {
    const { year, month, weekNum } = parseFocusWeekKey(focusWeekKey);
    const lastDay = new Date(year, month, 0).getDate();
    const ranges = [
      ['01', '07'],
      ['08', '14'],
      ['15', '21'],
      ['22', pad2(lastDay)]
    ];
    const [startStr, endStr] = ranges[weekNum - 1] || ranges[0];
    const monthShort = MONTH_LABELS[clamp(month - 1, 0, 11)] || 'Jan';
    return 'Semana ' + weekNum + ' (' + startStr + ' a ' + endStr + '/' + monthShort + ')';
  }

  function parseDateKey(dateKey) {
    const parts = String(dateKey || '').split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) {
      const now = new Date();
      return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    }
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function addDays(dateKey, delta) {
    const d = parseDateKey(dateKey);
    d.setDate(d.getDate() + delta);
    return toDateKey(d);
  }

  // Monday = start of week; Sunday (getDay() === 0) maps back 6 days to Monday.
  function getWeekStartKey(dateKey) {
    const d = parseDateKey(dateKey);
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return toDateKey(d);
  }

  function getWeekDates(dateKey) {
    const startKey = getWeekStartKey(dateKey);
    const days = [];
    for (let i = 0; i < 7; i += 1) {
      days.push(addDays(startKey, i));
    }
    return days;
  }

  function formatDayMonth(dateKey) {
    const d = parseDateKey(dateKey);
    return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1);
  }

  function formatWeekRange(weekStartKey) {
    const endKey = addDays(weekStartKey, 6);
    return formatDayMonth(weekStartKey) + ' a ' + formatDayMonth(endKey);
  }

  function formatReadableDate(dateKey) {
    const d = parseDateKey(dateKey);
    const weekday = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'][d.getDay()];
    return weekday + ', ' + d.getDate() + ' de ' + MONTH_SHORT[d.getMonth()];
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function parseEuroInput(raw) {
    if (typeof raw === 'number') {
      return Number.isFinite(raw) ? raw : NaN;
    }
    let s = String(raw || '').trim();
    if (!s) return NaN;
    s = s.replace(/[€\s]/g, '').replace(/[−–]/g, '-');
    if (s.includes(',') && s.includes('.')) {
      if (s.lastIndexOf(',') > s.lastIndexOf('.')) {
        s = s.replace(/\./g, '').replace(',', '.');
      } else {
        s = s.replace(/,/g, '');
      }
    } else if (s.includes(',')) {
      s = s.replace(',', '.');
    } else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) {
      s = s.replace(/\./g, '');
    }
    const n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  }

  function formatEuro(amount, withSign) {
    const num = Number.isFinite(amount) ? amount : 0;
    const abs = Math.abs(num);
    const formatted = abs.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    if (num < 0) return '−€ ' + formatted;
    if (withSign && num > 0) return '+€ ' + formatted;
    return '€ ' + formatted;
  }

  function formatPlainNumber(n) {
    if (n === null || n === undefined || !Number.isFinite(Number(n))) return '—';
    return Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 2 });
  }

  function genId(prefix) {
    return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function clamp(num, min, max) {
    return Math.min(max, Math.max(min, num));
  }

  function sortQuarters(quarters) {
    const unique = Array.from(new Set(Array.isArray(quarters) ? quarters : [])).filter((q) => QUARTER_ORDER[q]);
    return unique.sort((a, b) => QUARTER_ORDER[a] - QUARTER_ORDER[b]);
  }

  // ---------------------------------------------------------------------------
  // Default State (7 Pre-populated Goals)
  // ---------------------------------------------------------------------------
  function createDefaultFaithGoal() {
    return {
      id: 'goal_fe',
      title: 'Mais perto de Deus',
      habitLink: 'Hábito diário: 10 min de oração, leitura ou gratidão constroem intimidade e paz reais com Deus.',
      priority: 'alta',
      quarters: ['T1', 'T2', 'T3', 'T4'],
      progress: 0,
      metric: null,
      substeps: [
        { id: 'sp_fe_1', quarter: 'T1', targetMonth: 'Jan', text: 'Passo 1: Definir horário fixo (ex.: ao acordar) e plano simples de leitura bíblica/devocional', done: false },
        { id: 'sp_fe_2', quarter: 'T1', targetMonth: 'Fev', text: 'Passo 2: Manter 10 min diários de oração, leitura e 3 motivos de gratidão por 30 dias', done: false },
        { id: 'sp_fe_3', quarter: 'T2', targetMonth: 'Abr', text: 'Passo 3: Registrar respostas de oração e aprendizados espirituais no caderno ou na Revisão', done: false },
        { id: 'sp_fe_4', quarter: 'T3', targetMonth: 'Jul', text: 'Passo 4: Integrar fé e paz nas decisões práticas da rotina em Portugal', done: false },
        { id: 'sp_fe_5', quarter: 'T4', targetMonth: 'Nov', text: 'Passo 5: Fechar o ano com a caminhada espiritual firme e constante', done: false }
      ]
    };
  }

  function createDefaultGoals() {
    return [
      createDefaultFaithGoal(),
      {
        id: 'goal_portugal',
        title: 'Estabilização em Portugal',
        habitLink: 'Hábito diário: 1 micro-passo por dia na matrícula do Killian, saúde/AIMA, lar e trabalho (NIF e NISS já feitos).',
        priority: 'alta',
        quarters: ['T1', 'T2', 'T3', 'T4'],
        progress: 0,
        metric: null,
        substeps: [
          { id: 'sp_pt_1', quarter: 'T1', targetMonth: 'Jan', text: 'Matricular o Killian agora no meio do ano letivo (2º período), organizar material e rotina de adaptação', done: false },
          { id: 'sp_pt_2', quarter: 'T1', targetMonth: 'Fev', text: 'Encaminhar número de utente (saúde) e acompanhar residência/AIMA; ajustar rotina escolar', done: false },
          { id: 'sp_pt_3', quarter: 'T1', targetMonth: 'Mar', text: 'Casa organizada, custos fixos sob controle e rotina remota redonda', done: false },
          { id: 'sp_pt_4', quarter: 'T2', targetMonth: 'Abr–Jun', text: 'Acompanhar processo de legalização e revisar estrutura de trabalho/renda', done: false },
          { id: 'sp_pt_5', quarter: 'T3', targetMonth: 'Jul–Set', text: 'Preparar virada do novo ano letivo do Killian (setembro) e avaliar ajustes de moradia', done: false },
          { id: 'sp_pt_6', quarter: 'T4', targetMonth: 'Out–Dez', text: 'Vida estabilizada, documentação em dia e revisão de 2027', done: false }
        ]
      },
      {
        id: 'goal_instagram',
        title: 'Instagram: 3.180 → 20.000 seguidores',
        habitLink: 'Hábito diário: 1 take, story com valor ou post por dia mantém alcance constante até os 20k.',
        priority: 'alta',
        quarters: ['T1', 'T2', 'T3', 'T4'],
        progress: 16,
        metric: {
          current: 3180,
          target: 20000,
          unit: 'seguidores',
          note: 'Meta mensal: +1.400'
        },
        substeps: [
          { id: 'sp_ig_1', quarter: 'T1', targetMonth: 'Mar', text: 'Passo 1: Definir 3 pilares de conteúdo (vida em Portugal, rotina e bastidores) e chegar a 7.400 seguidores', done: false },
          { id: 'sp_ig_2', quarter: 'T2', targetMonth: 'Jun', text: 'Passo 2: Publicar 4+ Reels/semana analisando ganchos e salvamentos até 11.600 seguidores', done: false },
          { id: 'sp_ig_3', quarter: 'T3', targetMonth: 'Set', text: 'Passo 3: Fortalecer Stories/DM e fechar primeiras parcerias chegando a 15.800 seguidores', done: false },
          { id: 'sp_ig_4', quarter: 'T4', targetMonth: 'Dez', text: 'Passo 4: Escalar formatos campeões e consolidar 20.000 seguidores engajados', done: false }
        ]
      },
      {
        id: 'goal_trafego',
        title: 'Dominar Tráfego Pago (nível avançado)',
        habitLink: 'Hábito diário: 20 min de aula, análise de métricas ou criativo constroem domínio técnico e independência de renda.',
        priority: 'alta',
        quarters: ['T1', 'T2', 'T3', 'T4'],
        progress: 0,
        metric: null,
        substeps: [
          { id: 'sp_tr_1', quarter: 'T1', targetMonth: 'Mar', text: 'Passo 1: Dominar fundamentos, estrutura de conta, Pixel/API e primeiras campanhas no Meta Ads', done: false },
          { id: 'sp_tr_2', quarter: 'T2', targetMonth: 'Jun', text: 'Passo 2: Rodar testes práticos de criativos e públicos acompanhando CTR, CPC e custo por lead', done: false },
          { id: 'sp_tr_3', quarter: 'T3', targetMonth: 'Set', text: 'Passo 3: Otimizar campanhas e escalar resultados com orçamento controlado', done: false },
          { id: 'sp_tr_4', quarter: 'T4', targetMonth: 'Dez', text: 'Passo 4: Gerar ROI consistente em projetos próprios ou carteira de clientes', done: false }
        ]
      },
      {
        id: 'goal_reserva',
        title: 'Reserva € 20k',
        habitLink: 'Hábito diário: registrar gastos em 2 min e evitar compras por impulso protege seu aporte mensal até os € 20k.',
        priority: 'alta',
        quarters: ['T1', 'T2', 'T3', 'T4'],
        progress: 40,
        metric: {
          current: 8000,
          target: 20000,
          unit: '€',
          prefix: true,
          note: 'Base atual: € 8.000 · Meta: € 20.000'
        },
        substeps: [
          { id: 'sp_rs_1', quarter: 'T1', targetMonth: 'Jan', text: 'Mapear custos fixos reais em Portugal (base € 8k) e definir aporte mensal fixo', done: false },
          { id: 'sp_rs_2', quarter: 'T1', targetMonth: 'Fev–Mar', text: 'Acompanhar reserva (~€ 9k–10k) e cortar gastos sem retorno', done: false },
          { id: 'sp_rs_3', quarter: 'T2', targetMonth: 'Abr–Jun', text: 'Escalar renda/comissões (~€ 12k–14k)', done: false },
          { id: 'sp_rs_4', quarter: 'T3', targetMonth: 'Jul–Set', text: 'Manter ritmo firme (~€ 15k–17k)', done: false },
          { id: 'sp_rs_5', quarter: 'T4', targetMonth: 'Out–Dez', text: 'Bater € 20k guardados', done: false }
        ]
      },
      {
        id: 'goal_corpo',
        title: 'Corpo: 4 treinos/semana e meta de peso (65 kg)',
        habitLink: 'Hábito diário: treino, caminhada de 30 min ou bater água + proteína mantêm a consistência até os 65 kg.',
        priority: 'media',
        quarters: ['T1', 'T2', 'T3', 'T4'],
        progress: 0,
        metric: {
          current: null,
          target: 65,
          unit: 'kg',
          mode: 'weight',
          note: 'Meta: 65 kg · 4 treinos/semana'
        },
        substeps: [
          { id: 'sp_cp_1', quarter: 'T1', targetMonth: 'Mar', text: 'Passo 1: Encaixar 4 treinos/semana na agenda e bater a meta diária de água + proteína', done: false },
          { id: 'sp_cp_2', quarter: 'T2', targetMonth: 'Jun', text: 'Passo 2: Acompanhar peso e medidas quinzenalmente ajustando alimentação sem extremismos', done: false },
          { id: 'sp_cp_3', quarter: 'T3', targetMonth: 'Set', text: 'Passo 3: Aumentar progressão de cargas/intensidade mantendo 4 treinos fixos', done: false },
          { id: 'sp_cp_4', quarter: 'T4', targetMonth: 'Dez', text: 'Passo 4: Atingir e sustentar os 65 kg com energia, disposição e rotina leve', done: false }
        ]
      },
      {
        id: 'goal_viagens',
        title: 'Conhecer 5 Países',
        habitLink: 'Hábito diário: cuidar do Caixa (€) e planejar com antecedência viabiliza os 4 países restantes.',
        priority: 'baixa',
        quarters: ['T1', 'T2', 'T3', 'T4'],
        progress: 20,
        metric: {
          current: 1,
          target: 5,
          unit: 'países',
          note: 'Portugal concluído (1/5) · Faltam 4'
        },
        substeps: [
          { id: 'sp_vg_1', quarter: 'T1', targetMonth: 'Jan', text: 'Portugal 🇵🇹 (1º país concluído — 1/5)', done: true },
          { id: 'sp_vg_2', quarter: 'T1', targetMonth: 'Fev–Mar', text: 'Planejar e fazer o 2º país (viagem econômica)', done: false },
          { id: 'sp_vg_3', quarter: 'T2', targetMonth: 'Abr–Jun', text: 'Planejar e fazer o 3º país', done: false },
          { id: 'sp_vg_4', quarter: 'T3', targetMonth: 'Jul–Set', text: 'Planejar e fazer o 4º país', done: false },
          { id: 'sp_vg_5', quarter: 'T4', targetMonth: 'Out–Dez', text: 'Fechar o 5º país (5/5)', done: false }
        ]
      }
    ];
  }

  function isSafeImageSrc(src) {
    const s = String(src || '').trim();
    if (!s || s === 'none') return false;
    return /^(data:image\/(png|jpe?g|webp|gif);base64,|https?:\/\/|\.\/)/i.test(s);
  }

  function resolveDreamImage(dream) {
    if (!dream) return '';
    if (dream.image === 'none') return '';
    if (isSafeImageSrc(dream.image)) return dream.image.trim();
    return DEFAULT_DREAM_IMAGES[dream.id] || '';
  }

  function compressImageToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Falha ao ler imagem.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Formato de imagem inválido.'));
        img.onload = () => {
          const maxWidth = 720;
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const width = Math.max(1, Math.round(img.width * scale));
          const height = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  function createDefaultDreams() {
    return [
      {
        id: 'dream_portugal',
        title: 'Estabilização em Portugal 🇵🇹',
        phrase: 'Docs, lar, escola do Killian e rotina',
        theme: 'grad-1',
        image: ''
      },
      {
        id: 'dream_instagram',
        title: '20k no Instagram 🚀',
        phrase: 'Audiência forte + parcerias',
        theme: 'grad-2',
        image: ''
      },
      {
        id: 'dream_trafego',
        title: 'Dominar Tráfego Pago 📈',
        phrase: 'Nível avançado e liberdade',
        theme: 'grad-3',
        image: ''
      },
      {
        id: 'dream_corpo',
        title: 'Corpo & 65kg 👟',
        phrase: 'Treino constante e energia',
        theme: 'grad-4',
        image: ''
      },
      {
        id: 'dream_reserva',
        title: 'Reserva € 20k 💰',
        phrase: 'Segurança financeira e liberdade',
        theme: 'grad-5',
        image: ''
      },
      {
        id: 'dream_viagens',
        title: 'Conhecer 5 Países 🌍',
        phrase: 'Portugal ✓ + 4 novos destinos',
        theme: 'grad-3',
        image: ''
      },
      {
        id: 'dream_deus',
        title: 'Mais perto de Deus 🙏',
        phrase: 'Devocionais, orações e paz diária',
        theme: 'grad-6',
        image: ''
      }
    ];
  }

  function createDefaultState() {
    return {
      version: 2,
      settings: {
        theme: 'light',
        themeVersion: 2
      },
      migrations: {
        faithV1: true,
        dreamEmojisV1: true,
        clarityV1: true,
        milestonesV1: true,
        goalsV2: true,
        dreams7V1: true
      },
      dreams: createDefaultDreams(),
      dailyLogs: {},
      weeklyFocus: {},
      monthlyGoals: {},
      expenses: [],
      ideas: [],
      goals: createDefaultGoals(),
      reviews: [],
      ritualLogs: {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch (err) {
      return createDefaultState();
    }
  }

  function normalizeState(data) {
    const base = createDefaultState();
    if (!data || typeof data !== 'object') return base;

    const hasNewThemeVersion = Boolean(data.settings && data.settings.themeVersion === 2);
    const resolvedTheme = hasNewThemeVersion
      ? (data.settings.theme === 'dark' ? 'dark' : 'light')
      : 'light';

    let goals = Array.isArray(data.goals) && data.goals.length ? data.goals.slice() : base.goals;
    let dreams = Array.isArray(data.dreams) && data.dreams.length ? data.dreams.slice() : base.dreams;

    const alreadyMigratedFaith = Boolean(data.migrations && data.migrations.faithV1);
    if (!alreadyMigratedFaith) {
      if (!goals.some((g) => g.id === 'goal_fe')) {
        goals.unshift(createDefaultFaithGoal());
      }
      if (!dreams.some((d) => d.id === 'dream_deus')) {
        const hasAnyCustomImage = dreams.some((d) => d.image);
        if (!hasAnyCustomImage && dreams.length === 5 && dreams.some((d) => d.id === 'dream_corpo_reserva')) {
          dreams = createDefaultDreams();
        } else {
          dreams.push(createDefaultDreams()[5]);
        }
      }
    }

    const alreadyMigratedEmojis = Boolean(data.migrations && data.migrations.dreamEmojisV1);
    if (!alreadyMigratedEmojis) {
      const defaultsById = {};
      createDefaultDreams().forEach((d) => {
        defaultsById[d.id] = d;
      });
      dreams = dreams.map((d) => {
        const def = defaultsById[d.id];
        if (!def) return d;
        const plainDefTitle = def.title.replace(/\s*[\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1FAFF}\u2600-\u27BF]+$/gu, '').trim();
        if (d.title === plainDefTitle) {
          return { ...d, title: def.title };
        }
        return d;
      });
    }

    const alreadyMigratedClarity = Boolean(data.migrations && data.migrations.clarityV1);
    if (!alreadyMigratedClarity) {
      dreams = dreams.map((d) => {
        if (d.id === 'dream_portugal' && (!d.phrase || d.phrase === 'Lar seguro + escola do meu filho')) {
          return { ...d, phrase: 'Docs, lar, escola do Killian e rotina' };
        }
        return d;
      });

      const defaultGoalsById = {};
      createDefaultGoals().forEach((g) => {
        defaultGoalsById[g.id] = g;
      });

      goals = goals.map((g) => {
        const def = defaultGoalsById[g.id];
        if (!def) return g;
        const nextGoal = { ...g };
        if (!nextGoal.habitLink && def.habitLink) {
          nextGoal.habitLink = def.habitLink;
        }
        if (g.id === 'goal_portugal' && g.title === 'Estabilização legal em Portugal + escola do meu filho') {
          nextGoal.title = def.title;
        }
        const existingSubs = Array.isArray(g.substeps) ? g.substeps : [];
        const doneById = {};
        existingSubs.forEach((s) => {
          if (s && s.id) doneById[s.id] = Boolean(s.done);
        });
        const customSubs = existingSubs.filter((s) => s && !/^sp_[a-z]+_\d+$/.test(String(s.id || '')));
        if (existingSubs.length === 0 || existingSubs.some((s) => s && /^sp_[a-z]+_\d+$/.test(String(s.id || '')))) {
          const updatedDefaults = def.substeps.map((s) => ({
            ...s,
            done: Boolean(doneById[s.id])
          }));
          nextGoal.substeps = updatedDefaults.concat(customSubs);
        }
        return nextGoal;
      });
    }

    const alreadyMigratedMilestones = Boolean(data.migrations && data.migrations.milestonesV1);
    if (!alreadyMigratedMilestones) {
      const defaultMonthBySubId = {};
      createDefaultGoals().forEach((g) => {
        (g.substeps || []).forEach((s) => {
          if (s && s.id && s.targetMonth) defaultMonthBySubId[s.id] = s.targetMonth;
        });
      });
      goals = goals.map((g) => {
        const subs = Array.isArray(g.substeps) ? g.substeps : [];
        return {
          ...g,
          substeps: subs.map((s) => {
            if (!s || s.targetMonth) return s;
            const inferred = defaultMonthBySubId[s.id] || QUARTER_DEFAULT_MONTH[s.quarter] || 'Jan';
            return { ...s, targetMonth: inferred };
          })
        };
      });
    }

    const alreadyMigratedGoalsV2 = Boolean(data.migrations && data.migrations.goalsV2);
    if (!alreadyMigratedGoalsV2) {
      const defaultsV2ById = {};
      createDefaultGoals().forEach((g) => {
        defaultsV2ById[g.id] = g;
      });

      goals = goals
        .filter((g) => {
          if (g.id !== 'goal_receita') return true;
          const hasProgress = Number(g.progress) > 0;
          const hasDoneSub = Array.isArray(g.substeps) && g.substeps.some((s) => s && s.done);
          return hasProgress || hasDoneSub;
        })
        .map((g) => {
          if (g.id !== 'goal_portugal' && g.id !== 'goal_reserva' && g.id !== 'goal_viagens') {
            return g;
          }
          const def = defaultsV2ById[g.id];
          if (!def) return g;
          const existingSubs = Array.isArray(g.substeps) ? g.substeps : [];
          const customSubs = existingSubs.filter((s) => s && !/^sp_[a-z]+_\d+$/.test(String(s.id || '')));
          const nextGoal = {
            ...g,
            title: def.title,
            habitLink: def.habitLink,
            quarters: def.quarters.slice(),
            substeps: def.substeps.map((s) => ({ ...s })).concat(customSubs)
          };
          if (g.id === 'goal_viagens') {
            const curCountries = g.metric && Number.isFinite(Number(g.metric.current)) ? Number(g.metric.current) : 0;
            nextGoal.metric = {
              ...def.metric,
              current: Math.max(1, curCountries)
            };
            nextGoal.progress = Math.max(20, clamp(Number(g.progress) || 0, 0, 100));
          } else if (g.id === 'goal_reserva' && g.metric) {
            nextGoal.metric = {
              ...def.metric,
              current: Number.isFinite(Number(g.metric.current)) ? Number(g.metric.current) : def.metric.current
            };
          }
          return nextGoal;
        });
    }

    const alreadyMigratedDreams7 = Boolean(data.migrations && data.migrations.dreams7V1);
    if (!alreadyMigratedDreams7) {
      const defDreams = createDefaultDreams();
      const defReserva = defDreams.find((d) => d.id === 'dream_reserva');
      const defViagens = defDreams.find((d) => d.id === 'dream_viagens');
      const combinedIdx = dreams.findIndex((d) => d.id === 'dream_reserva_viagens');
      if (combinedIdx >= 0 && defReserva && defViagens) {
        dreams.splice(combinedIdx, 1, { ...defReserva }, { ...defViagens });
      } else {
        if (defReserva && !dreams.some((d) => d.id === 'dream_reserva')) {
          dreams.push({ ...defReserva });
        }
        if (defViagens && !dreams.some((d) => d.id === 'dream_viagens')) {
          dreams.push({ ...defViagens });
        }
      }
    }

    return {
      version: 2,
      settings: {
        theme: resolvedTheme,
        themeVersion: 2
      },
      migrations: {
        faithV1: true,
        dreamEmojisV1: true,
        clarityV1: true,
        milestonesV1: true,
        goalsV2: true,
        dreams7V1: true
      },
      dreams,
      dailyLogs: data.dailyLogs && typeof data.dailyLogs === 'object' ? data.dailyLogs : {},
      weeklyFocus: data.weeklyFocus && typeof data.weeklyFocus === 'object' ? data.weeklyFocus : {},
      monthlyGoals: data.monthlyGoals && typeof data.monthlyGoals === 'object' ? data.monthlyGoals : {},
      expenses: Array.isArray(data.expenses) ? data.expenses : [],
      ideas: Array.isArray(data.ideas) ? data.ideas : [],
      goals,
      reviews: Array.isArray(data.reviews) ? data.reviews : [],
      ritualLogs: data.ritualLogs && typeof data.ritualLogs === 'object' ? data.ritualLogs : {}
    };
  }

  function isValidBackup(data) {
    if (!data || typeof data !== 'object') return false;
    const hasCore =
      Array.isArray(data.goals) &&
      data.dailyLogs && typeof data.dailyLogs === 'object' &&
      Array.isArray(data.ideas) &&
      Array.isArray(data.reviews);
    return Boolean(hasCore);
  }

  let state = loadState();
  let ui = {
    activeTab: 'hoje',
    selectedDate: toDateKey(new Date()),
    selectedFocusWeekKey: getFocusWeekKey(toDateKey(new Date())),
    selectedMonthKey: toMonthKey(new Date()),
    ideaFilter: 'todas',
    quarterFilter: 'todos',
    editingWeeklyFocus: false,
    editingMonthlyAreaId: null,
    expandedHabits: new Set(),
    expandedGoals: new Set(),
    editingMetricGoalId: null,
    editingReviewWeekKey: null,
    editingDreamImage: '',
    editingDreamTheme: 'grad-1',
    visionIndex: 0,
    visionTimer: null,
    visionResumeTimer: null,
    visionAnimTimer: null,
    visionPaused: false,
    privacyMode: false,
    resetArmed: false,
    resetTimer: null
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      showToast('Não foi possível salvar no navegador.');
    }
  }

  // ---------------------------------------------------------------------------
  // Toast & Theme
  // ---------------------------------------------------------------------------
  let toastTimeout = null;
  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2400);
  }

  function applyTheme() {
    const theme = state.settings.theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#141218' : '#FFFBF5');
    }
    const toggleBtn = document.getElementById('btn-toggle-theme');
    if (toggleBtn) {
      toggleBtn.textContent = theme === 'dark' ? 'Mudar para claro' : 'Mudar para escuro';
    }
    const sub = toggleBtn ? toggleBtn.parentElement.querySelector('.setting-sub') : null;
    if (sub) {
      sub.textContent = theme === 'dark' ? 'Modo escuro suave ativo' : 'Tema claro aconchegante ativo';
    }
  }

  // ---------------------------------------------------------------------------
  // Daily Logs & Metrics Helpers
  // ---------------------------------------------------------------------------
  function getDayLog(dateKey) {
    const log = state.dailyLogs[dateKey];
    return log && typeof log === 'object' ? log : {};
  }

  function countDayChecks(dateKey) {
    const log = getDayLog(dateKey);
    return HABITS.reduce((sum, h) => sum + (log[h.id] ? 1 : 0), 0);
  }

  function countWeekChecks(dateKey) {
    return getWeekDates(dateKey).reduce((sum, key) => sum + countDayChecks(key), 0);
  }

  function countWeekWorkouts(dateKey) {
    return getWeekDates(dateKey).reduce((sum, key) => sum + (getDayLog(key).corpo ? 1 : 0), 0);
  }

  function countWeekFaith(dateKey) {
    return getWeekDates(dateKey).reduce((sum, key) => sum + (getDayLog(key).fe ? 1 : 0), 0);
  }

  function getPositiveGreeting() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'Bom dia! Um passo de cada vez ✨';
    if (hour >= 12 && hour < 18) return 'Boa tarde! Um passo de cada vez ✨';
    return 'Boa noite! Um passo de cada vez ✨';
  }

  function getCurrentReserve() {
    const reserveGoal = state.goals.find((g) => g.id === 'goal_reserva');
    if (reserveGoal && reserveGoal.metric && Number.isFinite(Number(reserveGoal.metric.current))) {
      return Number(reserveGoal.metric.current);
    }
    const latestWithReserve = state.reviews
      .filter((r) => r.reserve !== null && r.reserve !== undefined && Number.isFinite(Number(r.reserve)))
      .slice()
      .sort((a, b) => String(b.weekStartKey).localeCompare(String(a.weekStartKey)))[0];
    return latestWithReserve ? Number(latestWithReserve.reserve) : null;
  }

  // ---------------------------------------------------------------------------
  // Render: Header & Navigation
  // ---------------------------------------------------------------------------
  function renderHeader() {
    const subtitle = document.getElementById('header-subtitle');
    const todayKey = toDateKey(new Date());
    if (ui.activeTab === 'hoje') {
      subtitle.textContent = getPositiveGreeting();
    } else if (ui.activeTab === 'metas') {
      subtitle.textContent = 'Mapa de sonhos e metas por trimestre';
    } else {
      const activeWeek = ui.editingReviewWeekKey || getWeekStartKey(todayKey);
      subtitle.textContent = 'Semana de ' + formatWeekRange(activeWeek);
    }
  }

  function scrollPageToTop() {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const mainEl = document.querySelector('.app-main');
    if (mainEl) mainEl.scrollTop = 0;
  }

  function switchTab(tabName) {
    ui.activeTab = tabName;
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      const isTarget = panel.id === 'panel-' + tabName;
      panel.classList.toggle('is-active', isTarget);
      panel.hidden = !isTarget;
    });
    scrollPageToTop();
    renderHeader();
    if (tabName === 'hoje') {
      renderHoje();
      startVisionAutoplay();
    } else {
      stopVisionAutoplay();
      if (tabName === 'metas') renderMetas();
      if (tabName === 'revisao') renderRevisao();
    }
  }

  // ---------------------------------------------------------------------------
  // Render: Tab 1 — Hoje + Carrossel 3D da Capa de Sonhos
  // ---------------------------------------------------------------------------
  function isAnyModalOpen() {
    return Array.from(document.querySelectorAll('.modal-overlay')).some(
      (m) => !m.hidden && m.classList.contains('is-open')
    );
  }

  function updateVisionDotsState() {
    const dotsWrap = document.getElementById('vision-dots');
    if (!dotsWrap) return;
    const isPausedNow = ui.visionPaused || ui.activeTab !== 'hoje' || document.hidden || isAnyModalOpen();
    dotsWrap.classList.toggle('is-paused', isPausedNow);

    dotsWrap.querySelectorAll('.vision-dot').forEach((dot, idx) => {
      const active = idx === ui.visionIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) {
        const oldFill = dot.querySelector('.vision-dot-fill');
        if (oldFill) oldFill.remove();
        const fill = document.createElement('span');
        fill.className = 'vision-dot-fill';
        fill.setAttribute('aria-hidden', 'true');
        dot.appendChild(fill);
      }
    });
  }

  function applyVision3DPositions() {
    const board = document.getElementById('vision-board');
    if (!board) return;
    const cards = Array.from(board.querySelectorAll('.dream-card'));
    const n = cards.length;
    if (!n) return;

    board.classList.add('is-animating');
    clearTimeout(ui.visionAnimTimer);
    ui.visionAnimTimer = setTimeout(() => {
      board.classList.remove('is-animating');
    }, 550);

    const prevIdx = (ui.visionIndex - 1 + n) % n;
    const nextIdx = (ui.visionIndex + 1) % n;

    cards.forEach((card, idx) => {
      card.classList.remove('is-active', 'is-prev', 'is-next', 'is-hidden-left', 'is-hidden-right');
      if (idx === ui.visionIndex) {
        card.classList.add('is-active');
        card.setAttribute('aria-current', 'true');
        const img = card.querySelector('.dream-bg-img');
        if (img && img.loading === 'lazy') img.loading = 'eager';
      } else {
        card.removeAttribute('aria-current');
        if (idx === prevIdx) {
          card.classList.add('is-prev');
        } else if (idx === nextIdx) {
          card.classList.add('is-next');
        } else {
          const forwardDist = (idx - ui.visionIndex + n) % n;
          card.classList.add(forwardDist <= n / 2 ? 'is-hidden-right' : 'is-hidden-left');
        }
      }
    });
  }

  function goToVisionSlide(index) {
    const dreams = Array.isArray(state.dreams) && state.dreams.length ? state.dreams : createDefaultDreams();
    if (!dreams.length) return;
    ui.visionIndex = ((index % dreams.length) + dreams.length) % dreams.length;
    applyVision3DPositions();
    updateVisionDotsState();
  }

  function stopVisionAutoplay() {
    clearInterval(ui.visionTimer);
    ui.visionTimer = null;
    clearTimeout(ui.visionResumeTimer);
    ui.visionResumeTimer = null;
    const dotsWrap = document.getElementById('vision-dots');
    if (dotsWrap) dotsWrap.classList.add('is-paused');
  }

  function startVisionAutoplay() {
    stopVisionAutoplay();
    if (ui.activeTab !== 'hoje' || ui.visionPaused || document.hidden || isAnyModalOpen()) return;
    updateVisionDotsState();
    ui.visionTimer = setInterval(() => {
      if (ui.activeTab !== 'hoje' || ui.visionPaused || document.hidden || isAnyModalOpen()) return;
      const dreams = Array.isArray(state.dreams) && state.dreams.length ? state.dreams : createDefaultDreams();
      if (dreams.length <= 1) return;
      goToVisionSlide(ui.visionIndex + 1);
    }, VISION_AUTOPLAY_MS);
  }

  function pauseVisionForInteraction() {
    ui.visionPaused = true;
    stopVisionAutoplay();
  }

  function resumeVisionAfterDelay(delayMs) {
    clearTimeout(ui.visionResumeTimer);
    ui.visionResumeTimer = setTimeout(() => {
      ui.visionPaused = false;
      startVisionAutoplay();
    }, delayMs || 3200);
  }

  function renderVisionBoard() {
    const board = document.getElementById('vision-board');
    const dotsEl = document.getElementById('vision-dots');
    if (!board) return;
    const dreams = Array.isArray(state.dreams) && state.dreams.length ? state.dreams : createDefaultDreams();
    if (ui.visionIndex >= dreams.length) ui.visionIndex = 0;

    board.innerHTML = dreams
      .map((dream, idx) => {
        const theme = /^grad-[1-6]$/.test(dream.theme) ? dream.theme : 'grad-1';
        const imgSrc = resolveDreamImage(dream);
        const isInitialVisible = idx === ui.visionIndex;
        const imgAttrs = isInitialVisible
          ? 'decoding="async" loading="eager" fetchpriority="high"'
          : 'decoding="async" loading="lazy" fetchpriority="low"';
        return `
          <div class="dream-card dream-${theme}" role="button" tabindex="0" data-dream-idx="${idx}" data-dream-id="${escapeHtml(dream.id)}" aria-label="${escapeHtml(dream.title)}">
            ${imgSrc ? `<img class="dream-bg-img" src="${escapeHtml(imgSrc)}" alt="" ${imgAttrs} onerror="this.style.display='none'">` : ''}
            <span class="dream-scrim" aria-hidden="true"></span>
            <button type="button" class="dream-edit-chip" data-edit-dream="${escapeHtml(dream.id)}" aria-label="Editar sonho: ${escapeHtml(dream.title)}">${EDIT_ICON}</button>
            <span class="dream-card-content">
              <span class="dream-title">${escapeHtml(dream.title || 'Meu sonho')}</span>
              ${dream.phrase ? `<span class="dream-phrase">${escapeHtml(dream.phrase)}</span>` : ''}
            </span>
          </div>
        `;
      })
      .join('');

    if (dotsEl) {
      dotsEl.innerHTML = dreams
        .map((dream, idx) => `
          <button
            type="button"
            class="vision-dot${idx === ui.visionIndex ? ' is-active' : ''}"
            role="tab"
            aria-selected="${idx === ui.visionIndex ? 'true' : 'false'}"
            aria-label="Ir para sonho ${idx + 1}: ${escapeHtml(dream.title)}"
            data-vision-dot="${idx}"
          ><span class="vision-dot-fill" aria-hidden="true"></span></button>
        `)
        .join('');
    }

    applyVision3DPositions();
    updateVisionDotsState();
  }

  function updateWeeklyProgressUI() {
    const weekScore = countWeekChecks(ui.selectedDate);
    const dayScore = countDayChecks(ui.selectedDate);
    const weekPct = Math.round((weekScore / WEEKLY_TOTAL_SLOTS) * 100);

    document.getElementById('week-score-current').textContent = String(weekScore);
    document.getElementById('week-score-total').textContent = String(WEEKLY_TOTAL_SLOTS);
    document.getElementById('day-score-value').textContent = dayScore + '/' + HABITS.length;
    document.getElementById('day-score-badge').classList.toggle('is-full', dayScore === HABITS.length);

    const barTrack = document.getElementById('week-progress-bar');
    barTrack.setAttribute('aria-valuemax', String(WEEKLY_TOTAL_SLOTS));
    barTrack.setAttribute('aria-valuenow', String(weekScore));
    document.getElementById('week-bar-fill').style.width = clamp(weekPct, 0, 100) + '%';
    document.getElementById('week-percent-label').textContent = weekPct + '%';

    const statusEl = document.getElementById('week-goal-status');
    if (weekScore >= WEEKLY_GOAL_COUNT) {
      statusEl.textContent = 'Meta semanal batida (' + weekScore + '/' + WEEKLY_GOAL_COUNT + ')! 🎉✨ Você está construindo o seu futuro 🚀';
      statusEl.classList.add('is-goal-hit');
    } else {
      const remaining = WEEKLY_GOAL_COUNT - weekScore;
      statusEl.textContent = 'Faltam ' + remaining + ' para a meta semanal! ✨ Você está construindo o seu futuro 🚀';
      statusEl.classList.remove('is-goal-hit');
    }
  }

  function getWeeklyFocus(focusWeekKey) {
    if (state.weeklyFocus && Array.isArray(state.weeklyFocus[focusWeekKey])) {
      return state.weeklyFocus[focusWeekKey].slice(0, 3);
    }
    if (Array.isArray(DEFAULT_WEEKLY_FOCUS[focusWeekKey])) {
      return DEFAULT_WEEKLY_FOCUS[focusWeekKey].map((item) => ({ ...item }));
    }
    return [];
  }

  function getMonthlyGoals(monthKey) {
    const saved = state.monthlyGoals && typeof state.monthlyGoals[monthKey] === 'object'
      ? state.monthlyGoals[monthKey]
      : {};
    return MONTHLY_AREAS.map((area) => {
      const entry = saved[area.id];
      return {
        id: area.id,
        emoji: area.emoji,
        label: area.label,
        text: entry && typeof entry.text === 'string' && entry.text.trim()
          ? entry.text.trim()
          : area.defaultText,
        done: Boolean(entry && entry.done)
      };
    });
  }

  function renderWeeklyFocus() {
    const box = document.getElementById('weekly-focus-box');
    if (!box) return;
    const focusWeekKey = ui.selectedFocusWeekKey || getFocusWeekKey(ui.selectedDate);
    const weekLabel = formatFocusWeekLabel(focusWeekKey);
    const items = getWeeklyFocus(focusWeekKey);

    if (ui.editingWeeklyFocus) {
      const v0 = items[0] ? items[0].text : '';
      const v1 = items[1] ? items[1].text : '';
      const v2 = items[2] ? items[2].text : '';
      box.innerHTML = `
        <div class="weekly-focus-head">
          <div>
            <span class="weekly-focus-title">🎯 Prioridade desta semana</span>
            <span class="weekly-focus-week-label">${escapeHtml(weekLabel)}</span>
          </div>
          <button type="button" class="text-btn weekly-focus-action" data-cancel-weekly-focus>Cancelar</button>
        </div>
        <form class="weekly-focus-form" data-weekly-focus-form>
          <input type="text" class="weekly-focus-input" name="item0" maxlength="100" value="${escapeHtml(v0)}" placeholder="Micro-alvo 1 (ex.: Matrícula do Killian)">
          <input type="text" class="weekly-focus-input" name="item1" maxlength="100" value="${escapeHtml(v1)}" placeholder="Micro-alvo 2 (ex.: Gravar 3 Reels)">
          <input type="text" class="weekly-focus-input" name="item2" maxlength="100" value="${escapeHtml(v2)}" placeholder="Micro-alvo 3 (ex.: Treinar 4x)">
          <button type="submit" class="weekly-focus-save-btn">Salvar prioridades</button>
        </form>
      `;
      return;
    }

    const doneCount = items.filter((i) => i.done).length;
    box.innerHTML = `
      <div class="weekly-focus-head">
        <div>
          <span class="weekly-focus-title">🎯 Prioridade desta semana${items.length ? ` <span class="weekly-focus-count">(${doneCount}/${items.length})</span>` : ''}</span>
          <span class="weekly-focus-week-label">${escapeHtml(weekLabel)}</span>
        </div>
        <div class="weekly-focus-controls">
          <button type="button" class="monthly-nav-btn" data-shift-focus-week="-1" aria-label="Semana anterior">‹</button>
          <button type="button" class="monthly-nav-btn" data-shift-focus-week="1" aria-label="Próxima semana">›</button>
          <button type="button" class="text-btn weekly-focus-action" data-edit-weekly-focus>${items.length ? 'Editar' : '+ Definir'}</button>
        </div>
      </div>
      ${items.length
        ? `<div class="weekly-focus-list">
            ${items.map((item) => `
              <button type="button" class="weekly-focus-item${item.done ? ' is-checked' : ''}" data-toggle-weekly-focus="${escapeHtml(item.id)}" aria-pressed="${item.done ? 'true' : 'false'}">
                <span class="check-box" aria-hidden="true">${CHECK_ICON_SM}</span>
                <span class="weekly-focus-text">${escapeHtml(item.text)}</span>
              </button>
            `).join('')}
          </div>`
        : `<button type="button" class="weekly-focus-empty" data-edit-weekly-focus>Defina 1 a 3 micro-alvos (ex.: Matrícula do Killian, Gravar 3 Reels, Treinar 4x)</button>`
      }
    `;
  }

  function buildMonthlySummaryText(monthKey) {
    const parts = String(monthKey || '').split('-').map(Number);
    const now = new Date();
    const year = parts.length === 2 && !Number.isNaN(parts[0]) ? parts[0] : now.getFullYear();
    const month = parts.length === 2 && !Number.isNaN(parts[1]) ? clamp(parts[1], 1, 12) : (now.getMonth() + 1);
    const monthName = MONTH_FULL[month - 1] + '/' + year;
    const totalDaysInMonth = new Date(year, month, 0).getDate();
    const isCurrentMonth = year === now.getFullYear() && month === (now.getMonth() + 1);
    const elapsedDays = isCurrentMonth ? Math.max(1, now.getDate()) : totalDaysInMonth;

    // 1. Checklist Diário stats for the month
    const habitCounts = {};
    HABITS.forEach((h) => {
      habitCounts[h.id] = 0;
    });
    let totalChecks = 0;
    for (let day = 1; day <= elapsedDays; day += 1) {
      const dateKey = year + '-' + pad2(month) + '-' + pad2(day);
      const log = getDayLog(dateKey);
      HABITS.forEach((h) => {
        if (log[h.id]) {
          habitCounts[h.id] += 1;
          totalChecks += 1;
        }
      });
    }
    const maxPossibleChecks = elapsedDays * HABITS.length;
    const habitRate = maxPossibleChecks > 0 ? Math.round((totalChecks / maxPossibleChecks) * 100) : 0;

    const sortedHabits = HABITS.map((h) => ({
      title: h.title,
      count: habitCounts[h.id] || 0
    })).sort((a, b) => b.count - a.count);

    const bestHabit = sortedHabits[0];
    const lowestHabit = sortedHabits[sortedHabits.length - 1];
    const habitConsistencyLine = totalChecks > 0
      ? '• Mais constância: ' + bestHabit.title + ' (' + bestHabit.count + '/' + elapsedDays + 'd) | Menos constância: ' + lowestHabit.title + ' (' + lowestHabit.count + '/' + elapsedDays + 'd)'
      : '• Nenhum hábito marcado ainda neste mês.';

    // 2. Prioridades semanais (W1..W4)
    const weeklyDone = [];
    const weeklyPending = [];
    for (let w = 1; w <= 4; w += 1) {
      const wkKey = year + '-' + pad2(month) + '-W' + w;
      const items = getWeeklyFocus(wkKey);
      items.forEach((item) => {
        const entry = 'S' + w + ': ' + item.text;
        if (item.done) weeklyDone.push(entry);
        else weeklyPending.push(entry);
      });
    }
    const weeklyTotal = weeklyDone.length + weeklyPending.length;

    // 3. Marcos mensais (7 metas)
    const monthlyItems = getMonthlyGoals(year + '-' + pad2(month));
    const monthlyDone = monthlyItems.filter((m) => m.done);
    const monthlyPending = monthlyItems.filter((m) => !m.done);

    const lines = [
      '📌 Resumo Mensal — ' + monthName + ' (Meu 2027)',
      '',
      '✅ Checklist Diário (' + elapsedDays + (elapsedDays === 1 ? ' dia' : ' dias') + '): ' + totalChecks + '/' + maxPossibleChecks + ' (' + habitRate + '%)',
      habitConsistencyLine,
      '',
      '🎯 Prioridades Semanais (' + weeklyDone.length + '/' + weeklyTotal + ' concluídas):'
    ];

    if (weeklyDone.length) {
      weeklyDone.forEach((txt) => lines.push('  ✓ ' + txt));
    }
    if (weeklyPending.length) {
      weeklyPending.forEach((txt) => lines.push('  ○ ' + txt));
    }
    if (!weeklyTotal) {
      lines.push('  • Nenhuma prioridade definida.');
    }

    lines.push('');
    lines.push('🗓️ Marcos Mensais (' + monthlyDone.length + '/' + monthlyItems.length + ' concluídos):');
    monthlyDone.forEach((m) => lines.push('  ✓ ' + m.label + ': ' + m.text));
    monthlyPending.forEach((m) => lines.push('  ○ ' + m.label + ': ' + m.text));

    lines.push('');
    lines.push('📝 O que mudou / travou neste mês:');
    lines.push('- ');

    return lines.join('\n');
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopyText(text));
    }
    return fallbackCopyText(text);
  }

  function fallbackCopyText(text) {
    return new Promise((resolve, reject) => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        if (ok) resolve();
        else reject(new Error('copy_failed'));
      } catch (err) {
        reject(err);
      }
    });
  }

  function updateSelectedDayDotsUI() {
    const pill = document.querySelector('#week-strip [data-select-date="' + ui.selectedDate + '"]');
    if (!pill) return;
    const dotsWrap = pill.querySelector('.day-pill-dots');
    if (!dotsWrap) return;
    const log = getDayLog(ui.selectedDate);
    dotsWrap.innerHTML = HABITS.map((h) => `<span class="day-dot${log[h.id] ? ' is-done' : ''}"></span>`).join('');
  }

  function renderHoje(options) {
    const board = document.getElementById('vision-board');
    if ((options && options.rebuildVision) || !board || !board.children.length) {
      renderVisionBoard();
    }
    const todayKey = toDateKey(new Date());
    const weekDates = getWeekDates(ui.selectedDate);

    // Week Strip
    const weekStrip = document.getElementById('week-strip');
    weekStrip.innerHTML = weekDates
      .map((dateKey, idx) => {
        const d = parseDateKey(dateKey);
        const log = getDayLog(dateKey);
        const isSelected = dateKey === ui.selectedDate;
        const isToday = dateKey === todayKey;
        const dots = HABITS.map((h) => `<span class="day-dot${log[h.id] ? ' is-done' : ''}"></span>`).join('');
        return `
          <button type="button" class="day-pill${isSelected ? ' is-selected' : ''}${isToday ? ' is-today' : ''}" data-select-date="${dateKey}" aria-label="${formatReadableDate(dateKey)}">
            <span class="day-pill-name">${DAY_SHORT[idx]}</span>
            <span class="day-pill-num">${d.getDate()}</span>
            <span class="day-pill-dots" aria-hidden="true">${dots}</span>
          </button>
        `;
      })
      .join('');

    const dayLabel = document.getElementById('selected-day-label');
    const goTodayBtn = document.getElementById('btn-go-today');
    if (ui.selectedDate === todayKey) {
      dayLabel.textContent = 'Hoje · ' + formatDayMonth(todayKey);
      goTodayBtn.classList.add('hidden');
    } else {
      dayLabel.textContent = formatReadableDate(ui.selectedDate);
      goTodayBtn.classList.remove('hidden');
    }

    // Weekly Progress Card & Weekly Focus
    updateWeeklyProgressUI();
    renderWeeklyFocus();

    // 6 Daily Checkboxes (2-column colorful grid with quick "?" examples)
    const dayLog = getDayLog(ui.selectedDate);
    const habitsList = document.getElementById('habits-list');
    habitsList.innerHTML = HABITS.map((habit) => {
      const checked = Boolean(dayLog[habit.id]);
      const helpOpen = ui.expandedHabits.has(habit.id);
      const examples = Array.isArray(habit.examples) ? habit.examples : [];
      return `
        <div class="habit-item habit-tone-${habit.id}${checked ? ' is-checked' : ''}${helpOpen ? ' is-help-open' : ''}" data-habit-card="${habit.id}">
          <div class="habit-item-main">
            <button type="button" class="habit-toggle" data-habit-id="${habit.id}" aria-pressed="${checked ? 'true' : 'false'}">
              <span class="check-box" aria-hidden="true">${CHECK_ICON}</span>
              <span class="habit-content">
                <span class="habit-title">${escapeHtml(habit.title)} ${habit.emoji}</span>
                <span class="habit-desc">${escapeHtml(habit.desc)}</span>
              </span>
            </button>
            <button
              type="button"
              class="habit-help-btn${helpOpen ? ' is-active' : ''}"
              data-habit-help="${habit.id}"
              aria-expanded="${helpOpen ? 'true' : 'false'}"
              aria-controls="habit-examples-${habit.id}"
              aria-label="Ver exemplos rápidos de ${escapeHtml(habit.title)}"
              title="Exemplos rápidos"
            >?</button>
          </div>
          <div id="habit-examples-${habit.id}" class="habit-examples"${helpOpen ? '' : ' hidden'}>
            <div class="habit-examples-label">Ideias para hoje:</div>
            <ul class="habit-examples-list">
              ${examples.map((ex) => `<li class="habit-example-item">${escapeHtml(ex)}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
    }).join('');

    // Ideas Filter Chips & List
    document.querySelectorAll('[data-idea-filter]').forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.ideaFilter === ui.ideaFilter);
    });

    const filteredIdeas = state.ideas
      .filter((item) => ui.ideaFilter === 'todas' || item.type === ui.ideaFilter)
      .slice()
      .sort((a, b) => {
        if (Boolean(a.done) !== Boolean(b.done)) return a.done ? 1 : -1;
        return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
      });

    const ideasList = document.getElementById('ideas-list');
    if (filteredIdeas.length === 0) {
      ideasList.innerHTML = '<div class="empty-state">Nenhuma ideia salva ainda. Toque em "Ideia rápida".</div>';
    } else {
      ideasList.innerHTML = filteredIdeas
        .map((idea) => {
          const isReels = idea.type === 'reels';
          return `
            <div class="row-card">
              <button type="button" class="idea-toggle-btn${idea.done ? ' is-done' : ''}" data-toggle-idea="${escapeHtml(idea.id)}" aria-label="Marcar ideia como usada">
                ${idea.done ? CHECK_ICON_SM : ''}
              </button>
              <div class="row-card-main">
                <p class="row-title${idea.done ? ' is-done' : ''}">${escapeHtml(idea.text)}</p>
                <div class="row-meta">
                  <span class="badge ${isReels ? 'badge-blue' : 'badge-amber'}">${isReels ? 'Take / Reels' : 'Criativo'}</span>
                  <span>${escapeHtml(formatDayMonth(idea.date || toDateKey(new Date())))}</span>
                </div>
              </div>
              <button type="button" class="icon-btn-sm is-danger" data-delete-idea="${escapeHtml(idea.id)}" aria-label="Excluir ideia">
                ${TRASH_ICON}
              </button>
            </div>
          `;
        })
        .join('');
    }
  }

  // ---------------------------------------------------------------------------
  // Render: Tab 2 — Metas 2027
  // ---------------------------------------------------------------------------
  function formatMetricSummary(metric) {
    if (!metric) return '';
    const hasCurrent = metric.current !== null && metric.current !== undefined && Number.isFinite(Number(metric.current));
    const hasTarget = metric.target !== null && metric.target !== undefined && Number.isFinite(Number(metric.target));
    const unit = metric.unit || '';

    if (metric.mode === 'weight') {
      const curText = hasCurrent ? formatPlainNumber(metric.current) + ' ' + unit : 'Definir peso atual';
      return curText + ' → Meta ' + formatPlainNumber(metric.target) + ' ' + unit;
    }

    if (metric.prefix && unit === '€') {
      const curEuro = hasCurrent ? formatEuro(Number(metric.current)).replace(',00', '') : '€ 0';
      const tgtEuro = hasTarget ? formatEuro(Number(metric.target)).replace(',00', '') : '€ 0';
      return curEuro + ' / ' + tgtEuro;
    }

    if (hasCurrent && hasTarget) {
      return formatPlainNumber(metric.current) + ' / ' + formatPlainNumber(metric.target) + (unit ? ' ' + unit : '');
    }
    if (hasTarget) {
      return 'Meta: ' + formatPlainNumber(metric.target) + (unit ? ' ' + unit : '');
    }
    if (hasCurrent) {
      return formatPlainNumber(metric.current) + (unit ? ' ' + unit : '');
    }
    return '';
  }

  function sortGoals(goals) {
    return goals.slice().sort((a, b) => {
      const pa = PRIORITY_ORDER[a.priority] || 9;
      const pb = PRIORITY_ORDER[b.priority] || 9;
      if (pa !== pb) return pa - pb;
      const qa = sortQuarters(a.quarters)[0] || 'T4';
      const qb = sortQuarters(b.quarters)[0] || 'T4';
      return (QUARTER_ORDER[qa] || 9) - (QUARTER_ORDER[qb] || 9);
    });
  }

  function renderMonthlyGoals() {
    const card = document.getElementById('monthly-goals-card');
    if (!card) return;
    const monthKey = ui.selectedMonthKey || toMonthKey(new Date());
    const items = getMonthlyGoals(monthKey);
    const doneCount = items.filter((i) => i.done).length;

    card.innerHTML = `
      <div class="monthly-goals-head">
        <div>
          <p class="eyebrow">Meta do mês</p>
          <h2 class="monthly-goals-title">${escapeHtml(formatMonthKeyLabel(monthKey))}</h2>
        </div>
        <div class="monthly-goals-controls">
          <span class="badge badge-accent">${doneCount}/${items.length}</span>
          <button type="button" class="monthly-nav-btn" data-shift-month="-1" aria-label="Mês anterior">‹</button>
          <button type="button" class="monthly-nav-btn" data-shift-month="1" aria-label="Próximo mês">›</button>
        </div>
      </div>
      <div class="monthly-goals-list">
        ${items.map((item) => {
          const isEditing = ui.editingMonthlyAreaId === item.id;
          if (isEditing) {
            return `
              <form class="monthly-goal-edit-form" data-monthly-form="${escapeHtml(item.id)}">
                <span class="monthly-area-tag">${item.emoji} ${escapeHtml(item.label)}</span>
                <div class="monthly-edit-row">
                  <input type="text" class="monthly-goal-input" name="text" maxlength="110" value="${escapeHtml(item.text)}" placeholder="Objetivo do mês para ${escapeHtml(item.label)}" required>
                  <button type="submit" class="inline-metric-save">Salvar</button>
                  <button type="button" class="inline-metric-cancel" data-cancel-monthly>✕</button>
                </div>
              </form>
            `;
          }
          return `
            <div class="monthly-goal-row${item.done ? ' is-checked' : ''}">
              <button type="button" class="monthly-goal-toggle" data-toggle-monthly="${escapeHtml(item.id)}" aria-pressed="${item.done ? 'true' : 'false'}">
                <span class="check-box" aria-hidden="true">${CHECK_ICON_SM}</span>
                <span class="monthly-goal-main">
                  <span class="monthly-area-tag">${item.emoji} ${escapeHtml(item.label)}</span>
                  <span class="monthly-goal-text">${escapeHtml(item.text)}</span>
                </span>
              </button>
              <button type="button" class="icon-btn-sm" data-edit-monthly="${escapeHtml(item.id)}" aria-label="Editar meta do mês de ${escapeHtml(item.label)}">
                ${EDIT_ICON}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderMetas() {
    // Monthly Milestones
    renderMonthlyGoals();

    // Overall Summary
    const totalGoals = state.goals.length;
    const avgProgress = totalGoals
      ? Math.round(state.goals.reduce((s, g) => s + clamp(Number(g.progress) || 0, 0, 100), 0) / totalGoals)
      : 0;
    let totalSubs = 0;
    let doneSubs = 0;
    state.goals.forEach((g) => {
      const subs = Array.isArray(g.substeps) ? g.substeps : [];
      totalSubs += subs.length;
      doneSubs += subs.filter((s) => s.done).length;
    });

    document.getElementById('goals-overall-percent').textContent = avgProgress + '%';
    document.getElementById('goals-overall-bar').style.width = avgProgress + '%';
    document.getElementById('goals-count').textContent = String(totalGoals);
    document.getElementById('goals-substeps-done').textContent = doneSubs + '/' + totalSubs;

    // Quarter Filter Chips
    document.querySelectorAll('[data-quarter]').forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.quarter === ui.quarterFilter);
    });

    const sorted = sortGoals(state.goals);
    const filtered = sorted.filter((g) => {
      if (ui.quarterFilter === 'todos') return true;
      const inGoal = Array.isArray(g.quarters) && g.quarters.includes(ui.quarterFilter);
      const inSub = Array.isArray(g.substeps) && g.substeps.some((s) => s.quarter === ui.quarterFilter);
      return inGoal || inSub;
    });

    const todayKey = toDateKey(new Date());
    const weeklyWorkouts = countWeekWorkouts(todayKey);
    const weeklyFaith = countWeekFaith(todayKey);

    const listEl = document.getElementById('goals-list');
    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="empty-state">Nenhuma meta para este trimestre.</div>';
      return;
    }

    listEl.innerHTML = filtered
      .map((goal) => {
        const pct = clamp(Math.round(Number(goal.progress) || 0), 0, 100);
        const quarters = sortQuarters(goal.quarters);
        const subs = Array.isArray(goal.substeps) ? goal.substeps : [];
        const subsDone = subs.filter((s) => s.done).length;
        const isExpanded = ui.expandedGoals.has(goal.id);
        const isCorpo = goal.id === 'goal_corpo' || /corpo|treino|65\s*kg/i.test(goal.title);
        const isFe = goal.id === 'goal_fe' || /perto de deus|devocional/i.test(goal.title);
        const isEditingMetric = ui.editingMetricGoalId === goal.id;
        const defaultSubQuarter = ui.quarterFilter !== 'todos' ? ui.quarterFilter : (quarters[0] || 'T1');

        const metricBlock = goal.metric
          ? (isEditingMetric
              ? `
                <form class="inline-metric-form" data-metric-form="${escapeHtml(goal.id)}">
                  <input type="text" inputmode="decimal" name="current" value="${goal.metric.current != null ? escapeHtml(String(goal.metric.current).replace('.', ',')) : ''}" placeholder="Atual" aria-label="Valor atual">
                  <input type="text" inputmode="decimal" name="target" value="${goal.metric.target != null ? escapeHtml(String(goal.metric.target).replace('.', ',')) : ''}" placeholder="Alvo" aria-label="Valor alvo">
                  <button type="submit" class="inline-metric-save">Salvar</button>
                  <button type="button" class="inline-metric-cancel" data-cancel-metric>Cancelar</button>
                </form>
              `
              : `
                <div class="goal-metric-row">
                  <div>
                    <div class="goal-metric-value">${escapeHtml(formatMetricSummary(goal.metric))}</div>
                    ${goal.metric.note ? `<div class="goal-metric-note">${escapeHtml(goal.metric.note)}</div>` : ''}
                  </div>
                  <button type="button" class="goal-metric-edit-btn" data-edit-metric="${escapeHtml(goal.id)}">Atualizar</button>
                </div>
              `)
          : '';

        const substepsHtml = subs
          .map((sub) => {
            const targetMonth = sub.targetMonth || QUARTER_DEFAULT_MONTH[sub.quarter] || 'Jan';
            return `
            <div class="substep-row${sub.done ? ' is-checked' : ''}">
              <button type="button" class="substep-toggle" data-toggle-sub="${escapeHtml(goal.id)}" data-sub-id="${escapeHtml(sub.id)}" aria-pressed="${sub.done ? 'true' : 'false'}">
                <span class="check-box" aria-hidden="true">${CHECK_ICON_SM}</span>
                <span class="badge badge-quarter">${escapeHtml(sub.quarter || 'T1')}</span>
                <span class="substep-main">
                  <span class="substep-text">${escapeHtml(sub.text)}</span>
                  <span class="substep-target-month">Alvo: ${escapeHtml(targetMonth)}</span>
                </span>
              </button>
              <button type="button" class="icon-btn-sm is-danger" data-delete-sub="${escapeHtml(goal.id)}" data-sub-id="${escapeHtml(sub.id)}" aria-label="Remover sub-etapa">
                ${TRASH_ICON}
              </button>
            </div>
          `;
          })
          .join('');

        return `
          <article class="goal-card${isExpanded ? ' is-expanded' : ''}" data-goal-card="${escapeHtml(goal.id)}">
            <div class="goal-card-top">
              <div class="goal-badges-row">
                <div class="goal-badges-left">
                  <span class="badge ${PRIORITY_CLASSES[goal.priority] || 'badge-low'}">${escapeHtml(PRIORITY_LABELS[goal.priority] || 'P3 · Baixa')}</span>
                  ${quarters.map((q) => `<span class="badge badge-quarter">${escapeHtml(q)}</span>`).join('')}
                </div>
                <button type="button" class="icon-btn-sm" data-edit-goal="${escapeHtml(goal.id)}" aria-label="Editar meta">
                  ${EDIT_ICON}
                </button>
              </div>

              <h3 class="goal-title">${escapeHtml(goal.title)}</h3>
              ${goal.habitLink ? `<p class="goal-habit-link">${escapeHtml(goal.habitLink)}</p>` : ''}

              ${isCorpo ? `<span class="goal-live-sync">${weeklyWorkouts}/4 treinos nesta semana (sincronizado com Hoje)</span>` : ''}
              ${isFe ? `<span class="goal-live-sync goal-live-sync-faith">${weeklyFaith}/7 devocionais nesta semana (sincronizado com Hoje)</span>` : ''}

              ${metricBlock}

              <div class="goal-slider-wrap">
                <div class="goal-slider-head">
                  <span>Progresso (arraste para editar)</span>
                  <span class="goal-slider-pct" data-goal-pct="${escapeHtml(goal.id)}">${pct}%</span>
                </div>
                <input
                  type="range"
                  class="goal-range"
                  min="0"
                  max="100"
                  step="1"
                  value="${pct}"
                  style="--pct: ${pct}%;"
                  data-goal-slider="${escapeHtml(goal.id)}"
                  aria-label="Progresso de ${escapeHtml(goal.title)}"
                >
              </div>
            </div>

            <button type="button" class="goal-expand-btn" data-toggle-expand="${escapeHtml(goal.id)}" aria-expanded="${isExpanded ? 'true' : 'false'}">
              <span>Sub-etapas (${subsDone}/${subs.length})</span>
              ${CHEVRON_ICON}
            </button>

            ${isExpanded ? `
              <div class="goal-substeps-panel">
                <div class="substeps-list">
                  ${substepsHtml || '<div class="empty-state">Sem sub-etapas ainda.</div>'}
                </div>
                <form class="add-substep-form" data-add-sub-form="${escapeHtml(goal.id)}">
                  <select name="quarter" aria-label="Trimestre da sub-etapa">
                    <option value="T1"${defaultSubQuarter === 'T1' ? ' selected' : ''}>T1</option>
                    <option value="T2"${defaultSubQuarter === 'T2' ? ' selected' : ''}>T2</option>
                    <option value="T3"${defaultSubQuarter === 'T3' ? ' selected' : ''}>T3</option>
                    <option value="T4"${defaultSubQuarter === 'T4' ? ' selected' : ''}>T4</option>
                  </select>
                  <select name="targetMonth" aria-label="Mês alvo da sub-etapa">
                    ${MONTH_LABELS.map((m) => `<option value="${m}"${m === (QUARTER_DEFAULT_MONTH[defaultSubQuarter] || 'Jan') ? ' selected' : ''}>${m}</option>`).join('')}
                  </select>
                  <input type="text" name="text" placeholder="Nova sub-etapa..." required>
                  <button type="submit" class="add-substep-btn">Adicionar</button>
                </form>
                <div class="goal-card-footer-actions">
                  <button type="button" class="text-btn" data-edit-goal="${escapeHtml(goal.id)}">Editar detalhes da meta</button>
                </div>
              </div>
            ` : ''}
          </article>
        `;
      })
      .join('');
  }

  // ---------------------------------------------------------------------------
  // Render: Tab 3 — Revisão
  // ---------------------------------------------------------------------------
  function updateBalancePreview() {
    const incVal = parseEuroInput(document.getElementById('rev-income').value);
    const expVal = parseEuroInput(document.getElementById('rev-expense').value);
    const income = Number.isFinite(incVal) ? incVal : 0;
    const expense = Number.isFinite(expVal) ? expVal : 0;
    const balance = income - expense;

    const preview = document.getElementById('rev-balance-display');
    const valEl = document.getElementById('rev-balance-value');
    valEl.textContent = formatEuro(balance, balance !== 0);
    preview.classList.remove('is-positive', 'is-negative', 'is-neutral');
    if (balance > 0) preview.classList.add('is-positive');
    else if (balance < 0) preview.classList.add('is-negative');
    else preview.classList.add('is-neutral');
  }

  function fillReviewFormForWeek(weekStartKey) {
    const existing = state.reviews.find((r) => r.weekStartKey === weekStartKey);
    const currentReserve = getCurrentReserve();
    document.getElementById('rev-stuck').value = existing ? (existing.stuck || '') : '';
    document.getElementById('rev-content').value = existing ? (existing.content || '') : '';
    document.getElementById('rev-ads').value = existing ? (existing.ads || '') : '';
    document.getElementById('rev-faith').value = existing ? (existing.faith || '') : '';
    document.getElementById('rev-income').value = existing && existing.income != null ? String(existing.income).replace('.', ',') : '';
    document.getElementById('rev-expense').value = existing && existing.expense != null ? String(existing.expense).replace('.', ',') : '';
    const reserveVal = existing && existing.reserve != null ? existing.reserve : currentReserve;
    document.getElementById('rev-reserve').value = reserveVal != null ? String(reserveVal).replace('.', ',') : '';
    document.getElementById('rev-finance-note').value = existing ? (existing.financeNote || '') : '';
    updateBalancePreview();
  }

  function renderRevisao() {
    const todayKey = toDateKey(new Date());
    const activeWeekKey = ui.editingReviewWeekKey || getWeekStartKey(todayKey);
    const existing = state.reviews.find((r) => r.weekStartKey === activeWeekKey);

    document.getElementById('review-week-range').textContent = 'Semana de ' + formatWeekRange(activeWeekKey);
    const savedBadge = document.getElementById('review-saved-badge');
    savedBadge.classList.toggle('hidden', !existing);
    savedBadge.textContent = ui.editingReviewWeekKey ? 'Editando' : 'Salva';

    const weekHabits = countWeekChecks(activeWeekKey);
    const currentReserve = getCurrentReserve();
    document.getElementById('review-habits-pill').textContent = weekHabits + '/' + WEEKLY_TOTAL_SLOTS + ' hábitos';
    document.getElementById('review-reserve-pill').textContent =
      currentReserve != null
        ? 'Reserva: ' + formatEuro(currentReserve).replace(',00', '')
        : 'Reserva: definir';

    const cancelEditBtn = document.getElementById('btn-cancel-edit-review');
    cancelEditBtn.classList.toggle('hidden', !ui.editingReviewWeekKey);
    document.getElementById('btn-save-review').textContent = existing
      ? 'Atualizar revisão desta semana'
      : 'Salvar revisão da semana';

    // Sunday Ritual Mini-Checklist
    const ritualState = state.ritualLogs[activeWeekKey] && typeof state.ritualLogs[activeWeekKey] === 'object'
      ? state.ritualLogs[activeWeekKey]
      : {};
    document.getElementById('ritual-list').innerHTML = RITUAL_ITEMS.map((item) => {
      const done = Boolean(ritualState[item.id]);
      return `
        <button type="button" class="ritual-item${done ? ' is-checked' : ''}" data-ritual-id="${item.id}" aria-pressed="${done ? 'true' : 'false'}">
          <span class="check-box" aria-hidden="true">${CHECK_ICON_SM}</span>
          <span>${escapeHtml(item.label)}</span>
        </button>
      `;
    }).join('');

    // Populate form if user didn't actively type yet or switched week
    if (!document.getElementById('review-form').contains(document.activeElement)) {
      fillReviewFormForWeek(activeWeekKey);
    }

    // History List
    const history = state.reviews
      .slice()
      .sort((a, b) => String(b.weekStartKey).localeCompare(String(a.weekStartKey)));

    document.getElementById('review-history-count').textContent =
      history.length === 1 ? '1 salva' : history.length + ' salvas';

    const historyEl = document.getElementById('reviews-history');
    if (history.length === 0) {
      historyEl.innerHTML = '<div class="empty-state">Suas revisões de domingo aparecerão aqui.</div>';
      return;
    }

    historyEl.innerHTML = history
      .map((rev) => {
        const balance = (Number(rev.income) || 0) - (Number(rev.expense) || 0);
        const balClass = balance > 0 ? 'badge-accent' : (balance < 0 ? 'badge-rose' : 'badge-muted');
        const score = Number.isFinite(Number(rev.habitsScore)) ? rev.habitsScore : countWeekChecks(rev.weekStartKey);
        return `
          <article class="history-card">
            <div class="history-head">
              <div>
                <h3 class="history-week">Semana ${escapeHtml(formatWeekRange(rev.weekStartKey))}</h3>
                <div class="history-badges">
                  <span class="badge badge-muted">${score}/${WEEKLY_TOTAL_SLOTS} hábitos</span>
                  <span class="badge ${balClass}">${escapeHtml(formatEuro(balance, balance !== 0))}</span>
                </div>
              </div>
              <div class="history-actions">
                <button type="button" class="icon-btn-sm" data-edit-review="${escapeHtml(rev.weekStartKey)}" aria-label="Editar revisão">
                  ${EDIT_ICON}
                </button>
                <button type="button" class="icon-btn-sm is-danger" data-delete-review="${escapeHtml(rev.weekStartKey)}" aria-label="Excluir revisão">
                  ${TRASH_ICON}
                </button>
              </div>
            </div>
            <div class="history-qa">
              <div class="qa-item">
                <span class="qa-q">Onde travei</span>
                <p class="qa-a">${escapeHtml(rev.stuck || '—')}</p>
              </div>
              <div class="qa-item">
                <span class="qa-q">Conteúdo com mais resultado</span>
                <p class="qa-a">${escapeHtml(rev.content || '—')}</p>
              </div>
              <div class="qa-item">
                <span class="qa-q">Tráfego Pago</span>
                <p class="qa-a">${escapeHtml(rev.ads || '—')}</p>
              </div>
              <div class="qa-item">
                <span class="qa-q">Conexão com Deus e paz</span>
                <p class="qa-a">${escapeHtml(rev.faith || '—')}</p>
              </div>
              <div class="qa-item">
                <span class="qa-q">Resumo financeiro (€)</span>
                <p class="qa-a">Entrou: ${escapeHtml(formatEuro(Number(rev.income) || 0))} · Saiu: ${escapeHtml(formatEuro(Number(rev.expense) || 0))}${rev.reserve != null && Number.isFinite(Number(rev.reserve)) ? ' · Reserva: ' + escapeHtml(formatEuro(Number(rev.reserve)).replace(',00', '')) : ''}${rev.financeNote ? ' — ' + escapeHtml(rev.financeNote) : ''}</p>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // ---------------------------------------------------------------------------
  // Modals (Bottom Sheets)
  // ---------------------------------------------------------------------------
  function closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach((m) => {
      m.hidden = true;
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
    if (ui.activeTab === 'hoje') {
      ui.visionPaused = false;
      startVisionAutoplay();
    }
  }

  function openModal(id) {
    closeAllModals();
    const el = document.getElementById(id);
    if (!el) return;
    stopVisionAutoplay();
    el.hidden = false;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    if (!isAnyModalOpen()) {
      document.body.style.overflow = '';
      if (ui.activeTab === 'hoje') {
        ui.visionPaused = false;
        startVisionAutoplay();
      }
    }
  }

  function openGoalModal(goalId) {
    const titleEl = document.getElementById('modal-goal-title');
    const idInput = document.getElementById('goal-edit-id');
    const nameInput = document.getElementById('goal-title-input');
    const prioInput = document.getElementById('goal-priority-input');
    const progInput = document.getElementById('goal-progress-input');
    const curInput = document.getElementById('goal-metric-current');
    const tgtInput = document.getElementById('goal-metric-target');
    const unitInput = document.getElementById('goal-metric-unit');
    const noteInput = document.getElementById('goal-metric-note');
    const delBtn = document.getElementById('btn-delete-goal');

    const goal = goalId ? state.goals.find((g) => g.id === goalId) : null;
    if (goal) {
      titleEl.textContent = 'Editar meta';
      idInput.value = goal.id;
      nameInput.value = goal.title;
      prioInput.value = goal.priority || 'media';
      progInput.value = String(clamp(Math.round(Number(goal.progress) || 0), 0, 100));
      curInput.value = goal.metric && goal.metric.current != null ? String(goal.metric.current).replace('.', ',') : '';
      tgtInput.value = goal.metric && goal.metric.target != null ? String(goal.metric.target).replace('.', ',') : '';
      unitInput.value = goal.metric && goal.metric.unit ? goal.metric.unit : '';
      noteInput.value = goal.metric && goal.metric.note ? goal.metric.note : '';
      const qSet = new Set(goal.quarters || ['T1']);
      document.querySelectorAll('#goal-quarters-toggles .q-toggle').forEach((btn) => {
        btn.classList.toggle('is-active', qSet.has(btn.dataset.q));
      });
      delBtn.classList.remove('hidden');
    } else {
      titleEl.textContent = 'Nova meta';
      idInput.value = '';
      nameInput.value = '';
      prioInput.value = 'media';
      progInput.value = '0';
      curInput.value = '';
      tgtInput.value = '';
      unitInput.value = '';
      noteInput.value = '';
      document.querySelectorAll('#goal-quarters-toggles .q-toggle').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.q === (ui.quarterFilter !== 'todos' ? ui.quarterFilter : 'T1'));
      });
      delBtn.classList.add('hidden');
    }

    openModal('modal-goal');
  }

  function updateDreamPreview() {
    const preview = document.getElementById('dream-preview');
    const titleEl = document.getElementById('dream-preview-title');
    const phraseEl = document.getElementById('dream-preview-phrase');
    const clearBtn = document.getElementById('btn-clear-dream-image');
    const theme = /^grad-[1-6]$/.test(ui.editingDreamTheme) ? ui.editingDreamTheme : 'grad-1';

    preview.className = 'dream-preview dream-' + theme;
    const oldImg = preview.querySelector('.dream-bg-img');
    if (oldImg) oldImg.remove();

    const safeImg = isSafeImageSrc(ui.editingDreamImage) ? ui.editingDreamImage.trim() : '';
    if (safeImg) {
      const img = document.createElement('img');
      img.className = 'dream-bg-img';
      img.src = safeImg;
      img.alt = '';
      img.onerror = () => {
        img.style.display = 'none';
      };
      preview.insertBefore(img, preview.firstChild);
    }

    titleEl.textContent = document.getElementById('dream-title-input').value.trim() || 'Título do sonho';
    phraseEl.textContent = document.getElementById('dream-phrase-input').value.trim() || 'Frase inspiradora';
    clearBtn.classList.toggle('hidden', !safeImg);

    document.querySelectorAll('#dream-theme-picker .theme-swatch').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.dreamTheme === theme);
    });
  }

  function openDreamModal(dreamId) {
    const dream = state.dreams.find((d) => d.id === dreamId);
    if (!dream) return;
    document.getElementById('dream-edit-id').value = dream.id;
    document.getElementById('dream-title-input').value = dream.title || '';
    document.getElementById('dream-phrase-input').value = dream.phrase || '';
    ui.editingDreamTheme = /^grad-[1-6]$/.test(dream.theme) ? dream.theme : 'grad-1';
    ui.editingDreamImage = resolveDreamImage(dream);
    const isExternalUrl = /^https?:\/\/|^\.\//i.test(ui.editingDreamImage);
    document.getElementById('dream-image-url').value = isExternalUrl ? ui.editingDreamImage : '';
    document.getElementById('dream-image-file').value = '';
    updateDreamPreview();
    openModal('modal-dream');
  }

  function renderBackupSummary() {
    const daysWithChecks = Object.keys(state.dailyLogs).filter((k) => countDayChecks(k) > 0).length;
    document.getElementById('storage-summary').innerHTML = `
      <div class="storage-stat"><strong>${daysWithChecks}</strong><span>dias registrados</span></div>
      <div class="storage-stat"><strong>${state.goals.length}</strong><span>metas salvas</span></div>
      <div class="storage-stat"><strong>${state.ideas.length}</strong><span>ideias salvas</span></div>
      <div class="storage-stat"><strong>${state.reviews.length}</strong><span>revisões semanais</span></div>
    `;
  }

  function exportBackup() {
    const payload = JSON.stringify(state, null, 2);
    const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'meu2027-backup-' + toDateKey(new Date()) + '.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Backup JSON exportado!');
  }

  function importBackupFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!isValidBackup(parsed)) {
          showToast('Arquivo JSON inválido para o Meu 2027.');
          return;
        }
        const ok = window.confirm('Importar este backup vai substituir todos os dados atuais neste aparelho. Deseja continuar?');
        if (!ok) return;
        state = normalizeState(parsed);
        saveState();
        applyTheme();
        renderAll({ rebuildVision: true });
        renderBackupSummary();
        closeModal('modal-backup');
        showToast('Backup importado com sucesso!');
      } catch (err) {
        showToast('Erro ao ler o arquivo JSON.');
      }
    };
    reader.onerror = () => showToast('Não foi possível abrir o arquivo.');
    reader.readAsText(file, 'utf-8');
  }

  function renderAll(options) {
    renderHeader();
    renderHoje(options);
    renderMetas();
    renderRevisao();
  }

  // ---------------------------------------------------------------------------
  // Event Wiring
  // ---------------------------------------------------------------------------
  function bindEvents() {
    // Bottom Navigation
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Header Privacy Mode button (in-memory only, never locked in localStorage)
    document.getElementById('btn-toggle-privacy').addEventListener('click', () => {
      ui.privacyMode = !ui.privacyMode;
      document.documentElement.classList.toggle('privacy-mode', ui.privacyMode);
      document.body.classList.toggle('privacy-mode', ui.privacyMode);
      const btn = document.getElementById('btn-toggle-privacy');
      btn.classList.toggle('is-active', ui.privacyMode);
      btn.setAttribute('aria-pressed', ui.privacyMode ? 'true' : 'false');
      btn.setAttribute('aria-label', ui.privacyMode ? 'Desativar modo privacidade' : 'Ativar modo privacidade');
      document.getElementById('icon-eye-open').classList.toggle('hidden', ui.privacyMode);
      document.getElementById('icon-eye-off').classList.toggle('hidden', !ui.privacyMode);
      showToast(ui.privacyMode ? 'Modo privacidade ativado' : 'Modo privacidade desativado');
    });

    // Header Backup button
    document.getElementById('btn-open-backup').addEventListener('click', () => {
      ui.resetArmed = false;
      clearTimeout(ui.resetTimer);
      document.getElementById('btn-reset-data').textContent = 'Restaurar dados iniciais';
      renderBackupSummary();
      openModal('modal-backup');
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeModal(btn.dataset.closeModal);
      });
    });
    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(overlay.id);
      });
    });

    // ESC closes modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const anyOpen = Array.from(document.querySelectorAll('.modal-overlay')).some(
          (m) => !m.hidden || m.classList.contains('is-open')
        );
        if (anyOpen) closeAllModals();
      }
    });

    // Week strip date select
    document.getElementById('week-strip').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-select-date]');
      if (!btn) return;
      ui.selectedDate = btn.dataset.selectDate;
      ui.selectedFocusWeekKey = getFocusWeekKey(ui.selectedDate);
      ui.editingWeeklyFocus = false;
      renderHeader();
      renderHoje();
    });

    document.getElementById('btn-go-today').addEventListener('click', () => {
      ui.selectedDate = toDateKey(new Date());
      ui.selectedFocusWeekKey = getFocusWeekKey(ui.selectedDate);
      ui.editingWeeklyFocus = false;
      renderHeader();
      renderHoje();
    });

    // Weekly Focus (Prioridade desta semana — surgical updates, never rebuilds carousel)
    const weeklyFocusBox = document.getElementById('weekly-focus-box');
    weeklyFocusBox.addEventListener('click', (e) => {
      const shiftBtn = e.target.closest('[data-shift-focus-week]');
      if (shiftBtn) {
        const delta = Number(shiftBtn.dataset.shiftFocusWeek) || 0;
        const curKey = ui.selectedFocusWeekKey || getFocusWeekKey(ui.selectedDate);
        ui.selectedFocusWeekKey = shiftFocusWeekKey(curKey, delta);
        ui.editingWeeklyFocus = false;
        renderWeeklyFocus();
        return;
      }
      if (e.target.closest('[data-edit-weekly-focus]')) {
        ui.editingWeeklyFocus = true;
        renderWeeklyFocus();
        const firstInput = weeklyFocusBox.querySelector('input[name="item0"]');
        if (firstInput) firstInput.focus();
        return;
      }
      if (e.target.closest('[data-cancel-weekly-focus]')) {
        ui.editingWeeklyFocus = false;
        renderWeeklyFocus();
        return;
      }
      const toggleBtn = e.target.closest('[data-toggle-weekly-focus]');
      if (toggleBtn) {
        const focusWeekKey = ui.selectedFocusWeekKey || getFocusWeekKey(ui.selectedDate);
        const items = getWeeklyFocus(focusWeekKey);
        const item = items.find((i) => i.id === toggleBtn.dataset.toggleWeeklyFocus);
        if (item) {
          item.done = !item.done;
          state.weeklyFocus[focusWeekKey] = items;
          saveState();
          toggleBtn.classList.toggle('is-checked', item.done);
          toggleBtn.setAttribute('aria-pressed', item.done ? 'true' : 'false');
          const countEl = weeklyFocusBox.querySelector('.weekly-focus-count');
          if (countEl) {
            const doneCount = items.filter((i) => i.done).length;
            countEl.textContent = '(' + doneCount + '/' + items.length + ')';
          }
        }
      }
    });

    weeklyFocusBox.addEventListener('submit', (e) => {
      const form = e.target.closest('[data-weekly-focus-form]');
      if (!form) return;
      e.preventDefault();
      const focusWeekKey = ui.selectedFocusWeekKey || getFocusWeekKey(ui.selectedDate);
      const prev = getWeeklyFocus(focusWeekKey);
      const rawTexts = ['item0', 'item1', 'item2']
        .map((name) => form.querySelector('[name="' + name + '"]').value.trim())
        .filter(Boolean);
      state.weeklyFocus[focusWeekKey] = rawTexts.map((text, idx) => {
        const match = prev[idx] && prev[idx].text === text ? prev[idx] : null;
        return {
          id: match ? match.id : genId('wf'),
          text,
          done: match ? Boolean(match.done) : false
        };
      });
      ui.editingWeeklyFocus = false;
      saveState();
      renderWeeklyFocus();
      showToast('Prioridades da semana salvas!');
    });

    // Monthly Goals (Meta do Mês)
    const monthlyCard = document.getElementById('monthly-goals-card');
    monthlyCard.addEventListener('click', (e) => {
      const shiftBtn = e.target.closest('[data-shift-month]');
      if (shiftBtn) {
        const delta = Number(shiftBtn.dataset.shiftMonth) || 0;
        ui.selectedMonthKey = shiftMonthKey(ui.selectedMonthKey, delta);
        ui.editingMonthlyAreaId = null;
        renderMonthlyGoals();
        return;
      }
      const toggleBtn = e.target.closest('[data-toggle-monthly]');
      if (toggleBtn) {
        const areaId = toggleBtn.dataset.toggleMonthly;
        const monthKey = ui.selectedMonthKey || toMonthKey(new Date());
        if (!state.monthlyGoals[monthKey]) state.monthlyGoals[monthKey] = {};
        const areaDef = MONTHLY_AREAS.find((a) => a.id === areaId);
        const cur = state.monthlyGoals[monthKey][areaId] || {
          text: areaDef ? areaDef.defaultText : '',
          done: false
        };
        const nextDone = !cur.done;
        state.monthlyGoals[monthKey][areaId] = {
          text: cur.text || (areaDef ? areaDef.defaultText : ''),
          done: nextDone
        };
        saveState();
        const row = toggleBtn.closest('.monthly-goal-row');
        if (row) row.classList.toggle('is-checked', nextDone);
        toggleBtn.setAttribute('aria-pressed', nextDone ? 'true' : 'false');
        const badge = monthlyCard.querySelector('.monthly-goals-controls .badge');
        if (badge) {
          const allItems = getMonthlyGoals(monthKey);
          const doneCount = allItems.filter((i) => i.done).length;
          badge.textContent = doneCount + '/' + allItems.length;
        }
        return;
      }
      const editBtn = e.target.closest('[data-edit-monthly]');
      if (editBtn) {
        ui.editingMonthlyAreaId = editBtn.dataset.editMonthly;
        renderMonthlyGoals();
        const input = monthlyCard.querySelector('.monthly-goal-input');
        if (input) input.focus();
        return;
      }
      if (e.target.closest('[data-cancel-monthly]')) {
        ui.editingMonthlyAreaId = null;
        renderMonthlyGoals();
      }
    });

    monthlyCard.addEventListener('submit', (e) => {
      const form = e.target.closest('[data-monthly-form]');
      if (!form) return;
      e.preventDefault();
      const areaId = form.dataset.monthlyForm;
      const text = form.querySelector('[name="text"]').value.trim();
      if (!text) return;
      const monthKey = ui.selectedMonthKey || toMonthKey(new Date());
      if (!state.monthlyGoals[monthKey]) state.monthlyGoals[monthKey] = {};
      const prev = state.monthlyGoals[monthKey][areaId];
      state.monthlyGoals[monthKey][areaId] = {
        text,
        done: Boolean(prev && prev.done)
      };
      ui.editingMonthlyAreaId = null;
      saveState();
      renderMonthlyGoals();
      showToast('Meta do mês atualizada!');
    });

    // Daily habits toggle & "?" quick examples (surgical DOM update — does not rebuild carousel or lists)
    document.getElementById('habits-list').addEventListener('click', (e) => {
      const helpBtn = e.target.closest('[data-habit-help]');
      if (helpBtn) {
        e.stopPropagation();
        const habitId = helpBtn.dataset.habitHelp;
        const card = helpBtn.closest('[data-habit-card]');
        const panel = document.getElementById('habit-examples-' + habitId);
        const nextOpen = !ui.expandedHabits.has(habitId);
        if (nextOpen) ui.expandedHabits.add(habitId);
        else ui.expandedHabits.delete(habitId);
        helpBtn.classList.toggle('is-active', nextOpen);
        helpBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        if (card) card.classList.toggle('is-help-open', nextOpen);
        if (panel) panel.hidden = !nextOpen;
        return;
      }

      const btn = e.target.closest('[data-habit-id]');
      if (!btn) return;
      const habitId = btn.dataset.habitId;
      if (!state.dailyLogs[ui.selectedDate]) {
        state.dailyLogs[ui.selectedDate] = {};
      }
      const nextChecked = !state.dailyLogs[ui.selectedDate][habitId];
      state.dailyLogs[ui.selectedDate][habitId] = nextChecked;
      saveState();

      const card = btn.closest('[data-habit-card]');
      if (card) card.classList.toggle('is-checked', nextChecked);
      btn.setAttribute('aria-pressed', nextChecked ? 'true' : 'false');
      updateWeeklyProgressUI();
      updateSelectedDayDotsUI();
    });

    // Vision Board 3D — swipe, clique no card lateral ou editar, dots e pausa de autoplay
    const visionBoard = document.getElementById('vision-board');
    let touchStartX = null;
    let touchStartY = null;
    let didSwipe = false;

    visionBoard.addEventListener('touchstart', (e) => {
      pauseVisionForInteraction();
      if (e.touches && e.touches.length) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        didSwipe = false;
      }
    }, { passive: true });

    visionBoard.addEventListener('touchend', (e) => {
      if (touchStartX !== null && e.changedTouches && e.changedTouches.length) {
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
          didSwipe = true;
          goToVisionSlide(ui.visionIndex + (dx < 0 ? 1 : -1));
        }
      }
      touchStartX = null;
      touchStartY = null;
      resumeVisionAfterDelay(3500);
    }, { passive: true });

    visionBoard.addEventListener('mouseenter', pauseVisionForInteraction);
    visionBoard.addEventListener('mouseleave', () => resumeVisionAfterDelay(2000));

    visionBoard.addEventListener('click', (e) => {
      if (didSwipe) {
        didSwipe = false;
        return;
      }
      const editBtn = e.target.closest('[data-edit-dream]');
      if (editBtn) {
        e.stopPropagation();
        pauseVisionForInteraction();
        openDreamModal(editBtn.dataset.editDream);
        return;
      }
      const card = e.target.closest('.dream-card');
      if (!card) return;
      const idx = Number(card.dataset.dreamIdx);
      if (idx !== ui.visionIndex) {
        pauseVisionForInteraction();
        goToVisionSlide(idx);
        resumeVisionAfterDelay(3500);
      } else {
        pauseVisionForInteraction();
        openDreamModal(card.dataset.dreamId);
      }
    });

    document.getElementById('vision-dots').addEventListener('click', (e) => {
      const dot = e.target.closest('[data-vision-dot]');
      if (!dot) return;
      const idx = Number(dot.dataset.visionDot);
      if (Number.isFinite(idx)) {
        pauseVisionForInteraction();
        goToVisionSlide(idx);
        resumeVisionAfterDelay(3500);
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopVisionAutoplay();
        saveState();
      } else if (ui.activeTab === 'hoje' && !isAnyModalOpen()) {
        startVisionAutoplay();
      }
    });

    window.addEventListener('pagehide', () => {
      saveState();
    });

    document.getElementById('dream-title-input').addEventListener('input', updateDreamPreview);
    document.getElementById('dream-phrase-input').addEventListener('input', updateDreamPreview);

    document.getElementById('dream-image-url').addEventListener('input', (e) => {
      const val = e.target.value.trim();
      ui.editingDreamImage = val;
      updateDreamPreview();
    });

    document.getElementById('dream-image-file').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      compressImageToDataUrl(file)
        .then((dataUrl) => {
          ui.editingDreamImage = dataUrl;
          document.getElementById('dream-image-url').value = '';
          updateDreamPreview();
          showToast('Imagem carregada!');
        })
        .catch(() => {
          showToast('Não foi possível carregar esta imagem.');
        });
      e.target.value = '';
    });

    document.getElementById('btn-clear-dream-image').addEventListener('click', () => {
      ui.editingDreamImage = 'none';
      document.getElementById('dream-image-url').value = '';
      document.getElementById('dream-image-file').value = '';
      updateDreamPreview();
    });

    document.getElementById('dream-theme-picker').addEventListener('click', (e) => {
      const swatch = e.target.closest('[data-dream-theme]');
      if (!swatch) return;
      ui.editingDreamTheme = swatch.dataset.dreamTheme;
      updateDreamPreview();
    });

    document.getElementById('form-dream').addEventListener('submit', (e) => {
      e.preventDefault();
      const dreamId = document.getElementById('dream-edit-id').value;
      const title = document.getElementById('dream-title-input').value.trim();
      if (!title) {
        showToast('Digite um título curto para o sonho.');
        return;
      }
      const phrase = document.getElementById('dream-phrase-input').value.trim();
      const imgUrlRaw = document.getElementById('dream-image-url').value.trim();
      const finalImage = imgUrlRaw
        ? (isSafeImageSrc(imgUrlRaw) ? imgUrlRaw : '')
        : (ui.editingDreamImage === 'none'
            ? 'none'
            : (isSafeImageSrc(ui.editingDreamImage) ? ui.editingDreamImage : ''));

      if (imgUrlRaw && !finalImage) {
        showToast('Use um link válido começando com https:// ou http://.');
        return;
      }

      const dream = state.dreams.find((d) => d.id === dreamId);
      if (dream) {
        dream.title = title;
        dream.phrase = phrase;
        dream.theme = /^grad-[1-6]$/.test(ui.editingDreamTheme) ? ui.editingDreamTheme : 'grad-1';
        dream.image = finalImage;
      }
      saveState();
      closeModal('modal-dream');
      renderVisionBoard();
      showToast('Sonho atualizado!');
    });

    // Quick Action: Idea
    document.getElementById('btn-open-idea').addEventListener('click', () => {
      document.getElementById('form-idea').reset();
      document.getElementById('idea-type').value = 'reels';
      document.querySelectorAll('[data-idea-type]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.ideaType === 'reels');
      });
      openModal('modal-idea');
      setTimeout(() => document.getElementById('idea-text').focus(), 120);
    });

    document.querySelectorAll('[data-idea-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.ideaType;
        document.getElementById('idea-type').value = type;
        document.querySelectorAll('[data-idea-type]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
      });
    });

    document.getElementById('form-idea').addEventListener('submit', (e) => {
      e.preventDefault();
      const text = document.getElementById('idea-text').value.trim();
      if (!text) {
        showToast('Escreva sua ideia antes de salvar.');
        return;
      }
      const type = document.getElementById('idea-type').value === 'criativo' ? 'criativo' : 'reels';
      state.ideas.push({
        id: genId('idea'),
        type,
        text,
        done: false,
        date: ui.selectedDate,
        createdAt: new Date().toISOString()
      });
      saveState();
      closeModal('modal-idea');
      renderHoje();
      showToast('Ideia salva!');
    });

    // Ideas Filter & List Actions
    document.getElementById('idea-filter-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-idea-filter]');
      if (!chip) return;
      ui.ideaFilter = chip.dataset.ideaFilter;
      renderHoje();
    });

    document.getElementById('ideas-list').addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('[data-toggle-idea]');
      if (toggleBtn) {
        const idea = state.ideas.find((x) => x.id === toggleBtn.dataset.toggleIdea);
        if (idea) {
          idea.done = !idea.done;
          saveState();
          renderHoje();
        }
        return;
      }
      const delBtn = e.target.closest('[data-delete-idea]');
      if (delBtn) {
        state.ideas = state.ideas.filter((x) => x.id !== delBtn.dataset.deleteIdea);
        saveState();
        renderHoje();
        showToast('Ideia removida.');
      }
    });

    // Tab 2: Quarter filters
    document.getElementById('quarter-filter-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-quarter]');
      if (!chip) return;
      ui.quarterFilter = chip.dataset.quarter;
      renderMetas();
    });

    // New Goal button
    document.getElementById('btn-new-goal').addEventListener('click', () => openGoalModal(null));

    // Goal Modal quarter toggles
    document.getElementById('goal-quarters-toggles').addEventListener('click', (e) => {
      const btn = e.target.closest('.q-toggle');
      if (!btn) return;
      btn.classList.toggle('is-active');
    });

    // Save Goal Modal
    document.getElementById('form-goal').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('goal-title-input').value.trim();
      if (!title) {
        showToast('Digite o título da meta.');
        return;
      }
      const editId = document.getElementById('goal-edit-id').value;
      const priority = document.getElementById('goal-priority-input').value;
      const progress = clamp(Math.round(Number(document.getElementById('goal-progress-input').value) || 0), 0, 100);
      const selectedQuarters = Array.from(document.querySelectorAll('#goal-quarters-toggles .q-toggle.is-active'))
        .map((b) => b.dataset.q);
      const quarters = selectedQuarters.length ? sortQuarters(selectedQuarters) : ['T1'];

      const curRaw = document.getElementById('goal-metric-current').value.trim();
      const tgtRaw = document.getElementById('goal-metric-target').value.trim();
      const unit = document.getElementById('goal-metric-unit').value.trim();
      const note = document.getElementById('goal-metric-note').value.trim();

      const curParsed = curRaw ? parseEuroInput(curRaw) : null;
      const tgtParsed = tgtRaw ? parseEuroInput(tgtRaw) : null;
      const hasMetric = curParsed !== null || tgtParsed !== null || unit || note;

      if (editId) {
        const existing = state.goals.find((g) => g.id === editId);
        if (existing) {
          existing.title = title;
          existing.priority = priority;
          existing.quarters = quarters;
          existing.progress = progress;
          existing.metric = hasMetric
            ? {
                ...(existing.metric || {}),
                current: Number.isFinite(curParsed) ? curParsed : null,
                target: Number.isFinite(tgtParsed) ? tgtParsed : null,
                unit,
                note
              }
            : null;
        }
        showToast('Meta atualizada!');
      } else {
        const newId = genId('goal');
        state.goals.push({
          id: newId,
          title,
          priority,
          quarters,
          progress,
          metric: hasMetric
            ? {
                current: Number.isFinite(curParsed) ? curParsed : null,
                target: Number.isFinite(tgtParsed) ? tgtParsed : null,
                unit,
                note
              }
            : null,
          substeps: []
        });
        ui.expandedGoals.add(newId);
        showToast('Nova meta criada!');
      }

      saveState();
      closeModal('modal-goal');
      renderMetas();
    });

    // Delete Goal
    document.getElementById('btn-delete-goal').addEventListener('click', () => {
      const editId = document.getElementById('goal-edit-id').value;
      if (!editId) return;
      if (!window.confirm('Excluir esta meta e suas sub-etapas?')) return;
      state.goals = state.goals.filter((g) => g.id !== editId);
      ui.expandedGoals.delete(editId);
      saveState();
      closeModal('modal-goal');
      renderMetas();
      showToast('Meta excluída.');
    });

    // Goals List delegated interactions
    const goalsList = document.getElementById('goals-list');
    goalsList.addEventListener('input', (e) => {
      const slider = e.target.closest('[data-goal-slider]');
      if (!slider) return;
      const goalId = slider.dataset.goalSlider;
      const pct = clamp(Math.round(Number(slider.value) || 0), 0, 100);
      slider.style.setProperty('--pct', pct + '%');
      const pctLabel = goalsList.querySelector('[data-goal-pct="' + goalId + '"]');
      if (pctLabel) pctLabel.textContent = pct + '%';
      const goal = state.goals.find((g) => g.id === goalId);
      if (goal) {
        goal.progress = pct;
        const avg = Math.round(state.goals.reduce((s, g) => s + clamp(Number(g.progress) || 0, 0, 100), 0) / state.goals.length);
        document.getElementById('goals-overall-percent').textContent = avg + '%';
        document.getElementById('goals-overall-bar').style.width = avg + '%';
      }
    });

    goalsList.addEventListener('change', (e) => {
      const slider = e.target.closest('[data-goal-slider]');
      if (!slider) return;
      saveState();
    });

    goalsList.addEventListener('click', (e) => {
      const expandBtn = e.target.closest('[data-toggle-expand]');
      if (expandBtn) {
        const id = expandBtn.dataset.toggleExpand;
        if (ui.expandedGoals.has(id)) ui.expandedGoals.delete(id);
        else ui.expandedGoals.add(id);
        renderMetas();
        return;
      }

      const editGoalBtn = e.target.closest('[data-edit-goal]');
      if (editGoalBtn) {
        openGoalModal(editGoalBtn.dataset.editGoal);
        return;
      }

      const editMetricBtn = e.target.closest('[data-edit-metric]');
      if (editMetricBtn) {
        ui.editingMetricGoalId = editMetricBtn.dataset.editMetric;
        renderMetas();
        return;
      }

      if (e.target.closest('[data-cancel-metric]')) {
        ui.editingMetricGoalId = null;
        renderMetas();
        return;
      }

      const toggleSub = e.target.closest('[data-toggle-sub]');
      if (toggleSub) {
        const goal = state.goals.find((g) => g.id === toggleSub.dataset.toggleSub);
        if (goal && Array.isArray(goal.substeps)) {
          const sub = goal.substeps.find((s) => s.id === toggleSub.dataset.subId);
          if (sub) {
            sub.done = !sub.done;
            saveState();
            const row = toggleSub.closest('.substep-row');
            if (row) row.classList.toggle('is-checked', sub.done);
            toggleSub.setAttribute('aria-pressed', sub.done ? 'true' : 'false');
            const card = toggleSub.closest('[data-goal-card]');
            if (card) {
              const expandLabel = card.querySelector('.goal-expand-btn span');
              if (expandLabel) {
                const doneInGoal = goal.substeps.filter((s) => s.done).length;
                expandLabel.textContent = 'Sub-etapas (' + doneInGoal + '/' + goal.substeps.length + ')';
              }
            }
            let totalSubs = 0;
            let doneSubs = 0;
            state.goals.forEach((g) => {
              const subs = Array.isArray(g.substeps) ? g.substeps : [];
              totalSubs += subs.length;
              doneSubs += subs.filter((s) => s.done).length;
            });
            const summaryEl = document.getElementById('goals-substeps-done');
            if (summaryEl) summaryEl.textContent = doneSubs + '/' + totalSubs;
          }
        }
        return;
      }

      const delSub = e.target.closest('[data-delete-sub]');
      if (delSub) {
        const goal = state.goals.find((g) => g.id === delSub.dataset.deleteSub);
        if (goal && Array.isArray(goal.substeps)) {
          goal.substeps = goal.substeps.filter((s) => s.id !== delSub.dataset.subId);
          saveState();
          renderMetas();
        }
      }
    });

    goalsList.addEventListener('submit', (e) => {
      const metricForm = e.target.closest('[data-metric-form]');
      if (metricForm) {
        e.preventDefault();
        const goal = state.goals.find((g) => g.id === metricForm.dataset.metricForm);
        if (goal && goal.metric) {
          const curRaw = metricForm.querySelector('[name="current"]').value.trim();
          const tgtRaw = metricForm.querySelector('[name="target"]').value.trim();
          const curVal = curRaw ? parseEuroInput(curRaw) : null;
          const tgtVal = tgtRaw ? parseEuroInput(tgtRaw) : null;
          if (curRaw && !Number.isFinite(curVal)) {
            showToast('Valor atual inválido.');
            return;
          }
          if (tgtRaw && !Number.isFinite(tgtVal)) {
            showToast('Valor alvo inválido.');
            return;
          }
          goal.metric.current = curVal;
          goal.metric.target = tgtVal;
          if (goal.metric.mode !== 'weight' && Number.isFinite(curVal) && Number.isFinite(tgtVal) && tgtVal > 0) {
            goal.progress = clamp(Math.round((curVal / tgtVal) * 100), 0, 100);
          }
          ui.editingMetricGoalId = null;
          saveState();
          renderMetas();
          showToast('Métrica atualizada!');
        }
        return;
      }

      const addSubForm = e.target.closest('[data-add-sub-form]');
      if (addSubForm) {
        e.preventDefault();
        const goal = state.goals.find((g) => g.id === addSubForm.dataset.addSubForm);
        const textInput = addSubForm.querySelector('[name="text"]');
        const qSelect = addSubForm.querySelector('[name="quarter"]');
        const mSelect = addSubForm.querySelector('[name="targetMonth"]');
        const text = textInput.value.trim();
        if (!goal || !text) return;
        if (!Array.isArray(goal.substeps)) goal.substeps = [];
        const quarterVal = qSelect.value || 'T1';
        goal.substeps.push({
          id: genId('sub'),
          quarter: quarterVal,
          targetMonth: (mSelect && mSelect.value) || QUARTER_DEFAULT_MONTH[quarterVal] || 'Jan',
          text,
          done: false
        });
        saveState();
        renderMetas();
        showToast('Sub-etapa adicionada!');
      }
    });

    // Tab 3: Revisão
    const copySummaryBtn = document.getElementById('btn-copy-monthly-summary');
    if (copySummaryBtn) {
      copySummaryBtn.addEventListener('click', () => {
        const summary = buildMonthlySummaryText(toMonthKey(new Date()));
        copyTextToClipboard(summary)
          .then(() => showToast('Resumo copiado! ✓'))
          .catch(() => showToast('Não foi possível copiar o resumo.'));
      });
    }

    document.getElementById('ritual-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ritual-id]');
      if (!btn) return;
      const activeWeekKey = ui.editingReviewWeekKey || getWeekStartKey(toDateKey(new Date()));
      if (!state.ritualLogs[activeWeekKey]) state.ritualLogs[activeWeekKey] = {};
      const id = btn.dataset.ritualId;
      const nextDone = !state.ritualLogs[activeWeekKey][id];
      state.ritualLogs[activeWeekKey][id] = nextDone;
      saveState();
      btn.classList.toggle('is-checked', nextDone);
      btn.setAttribute('aria-pressed', nextDone ? 'true' : 'false');
    });

    document.getElementById('rev-income').addEventListener('input', updateBalancePreview);
    document.getElementById('rev-expense').addEventListener('input', updateBalancePreview);

    document.getElementById('btn-cancel-edit-review').addEventListener('click', () => {
      ui.editingReviewWeekKey = null;
      const currentWeekKey = getWeekStartKey(toDateKey(new Date()));
      fillReviewFormForWeek(currentWeekKey);
      renderHeader();
      renderRevisao();
    });

    document.getElementById('review-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const activeWeekKey = ui.editingReviewWeekKey || getWeekStartKey(toDateKey(new Date()));
      const stuck = document.getElementById('rev-stuck').value.trim();
      const content = document.getElementById('rev-content').value.trim();
      const ads = document.getElementById('rev-ads').value.trim();
      const faith = document.getElementById('rev-faith').value.trim();
      const incRaw = document.getElementById('rev-income').value.trim();
      const expRaw = document.getElementById('rev-expense').value.trim();
      const resRaw = document.getElementById('rev-reserve').value.trim();
      const financeNote = document.getElementById('rev-finance-note').value.trim();

      const income = incRaw ? parseEuroInput(incRaw) : 0;
      const expense = expRaw ? parseEuroInput(expRaw) : 0;
      const reserve = resRaw ? parseEuroInput(resRaw) : null;
      if (incRaw && !Number.isFinite(income)) {
        showToast('Valor de quanto entrou inválido.');
        return;
      }
      if (expRaw && !Number.isFinite(expense)) {
        showToast('Valor de quanto saiu inválido.');
        return;
      }
      if (resRaw && !Number.isFinite(reserve)) {
        showToast('Saldo atual da reserva inválido.');
        return;
      }

      const payload = {
        weekStartKey: activeWeekKey,
        stuck,
        content,
        ads,
        faith,
        income: Math.round((income || 0) * 100) / 100,
        expense: Math.round((expense || 0) * 100) / 100,
        reserve: reserve !== null ? Math.round(reserve * 100) / 100 : null,
        financeNote,
        habitsScore: countWeekChecks(activeWeekKey),
        updatedAt: new Date().toISOString()
      };

      const existingIdx = state.reviews.findIndex((r) => r.weekStartKey === activeWeekKey);
      if (existingIdx >= 0) {
        state.reviews[existingIdx] = payload;
      } else {
        state.reviews.push(payload);
      }

      // Sync reserve goal when updating current or latest week
      const currentWeekKey = getWeekStartKey(toDateKey(new Date()));
      const latestWeekKey = state.reviews
        .map((r) => r.weekStartKey)
        .sort()
        .pop();
      if (payload.reserve !== null && (activeWeekKey === currentWeekKey || activeWeekKey === latestWeekKey)) {
        const reserveGoal = state.goals.find((g) => g.id === 'goal_reserva');
        if (reserveGoal && reserveGoal.metric) {
          reserveGoal.metric.current = payload.reserve;
          const target = Number(reserveGoal.metric.target);
          if (Number.isFinite(target) && target > 0) {
            reserveGoal.progress = clamp(Math.round((payload.reserve / target) * 100), 0, 100);
          }
        }
      }

      ui.editingReviewWeekKey = null;
      saveState();
      if (document.activeElement) document.activeElement.blur();
      fillReviewFormForWeek(getWeekStartKey(toDateKey(new Date())));
      renderHeader();
      renderRevisao();
      showToast('Revisão da semana salva!');
    });

    document.getElementById('reviews-history').addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-edit-review]');
      if (editBtn) {
        ui.editingReviewWeekKey = editBtn.dataset.editReview;
        fillReviewFormForWeek(ui.editingReviewWeekKey);
        renderHeader();
        renderRevisao();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const delBtn = e.target.closest('[data-delete-review]');
      if (delBtn) {
        if (!window.confirm('Excluir esta revisão do histórico?')) return;
        const wk = delBtn.dataset.deleteReview;
        state.reviews = state.reviews.filter((r) => r.weekStartKey !== wk);
        if (ui.editingReviewWeekKey === wk) ui.editingReviewWeekKey = null;
        saveState();
        renderRevisao();
        showToast('Revisão removida.');
      }
    });

    // Backup & Settings
    document.getElementById('btn-export-json').addEventListener('click', exportBackup);

    document.getElementById('input-import-json').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      importBackupFile(file);
      e.target.value = '';
    });

    document.getElementById('btn-toggle-theme').addEventListener('click', () => {
      state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
      state.settings.themeVersion = 2;
      saveState();
      applyTheme();
    });

    document.getElementById('btn-reset-data').addEventListener('click', (e) => {
      const btn = e.currentTarget;
      if (!ui.resetArmed) {
        ui.resetArmed = true;
        btn.textContent = 'Toque novamente para confirmar';
        clearTimeout(ui.resetTimer);
        ui.resetTimer = setTimeout(() => {
          ui.resetArmed = false;
          btn.textContent = 'Restaurar dados iniciais';
        }, 4000);
        return;
      }
      clearTimeout(ui.resetTimer);
      ui.resetArmed = false;
      state = createDefaultState();
      ui.expandedGoals.clear();
      ui.editingMetricGoalId = null;
      ui.editingReviewWeekKey = null;
      saveState();
      applyTheme();
      renderAll({ rebuildVision: true });
      renderBackupSummary();
      btn.textContent = 'Restaurar dados iniciais';
      closeModal('modal-backup');
      showToast('Dados iniciais restaurados.');
    });
  }

  // ---------------------------------------------------------------------------
  // Init & Service Worker (only on http/https so file:// works cleanly)
  // ---------------------------------------------------------------------------
  function init() {
    saveState();
    applyTheme();
    closeAllModals();
    bindEvents();
    renderAll();
    startVisionAutoplay();

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      let swReloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (swReloaded) return;
        swReloaded = true;
        window.location.reload();
      });
      navigator.serviceWorker
        .register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => {
          if (reg && typeof reg.update === 'function') reg.update().catch(() => {});
        })
        .catch(() => {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
