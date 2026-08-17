export const benefits = [
  {
    title: 'Leitura Tática em Tempo Real',
    desc: 'Análises imediatas durante a partida com insights acionáveis sobre posicionamento e transições.'
  },
  {
    title: 'Mapas de Calor Coletivos',
    desc: 'Visualize zonas de influência por jogador ou por formação com filtros personalizáveis.'
  },
  {
    title: 'Raio-X de Adversários',
    desc: 'Relatórios sobre hábitos de jogo do adversário para preparar sua estratégia.'
  },
  {
    title: 'Comunidade de Analistas',
    desc: 'Compartilhe táticas e discuta jogadas com outros torcedores analíticos.'
  }
]

export const faq = [
  {
    q: 'É preciso pagar para testar?',
    a: 'Temos um plano gratuito de avaliação com recursos limitados. Os planos pagos liberam todas as funcionalidades e dashboards.'
  },
  {
    q: 'Os dados são em tempo real?',
    a: 'Os dados exibidos nesta demo são mockados. Em produção, a plataforma pode consumir feeds em tempo real.'
  },
  {
    q: 'Posso exportar relatórios?',
    a: 'Sim — nos planos pagos há opção de exportar PDF e CSV dos relatórios táticos.'
  }
]

export const testimonials = [
  {
    name: 'Marcos Silva',
    role: 'Torcedor Analista',
    rating: 5,
    comment: 'Ferramenta impressionante — consegui entender a leitura tática do meu time como nunca.'
  },
  {
    name: 'Ana Pereira',
    role: 'Estudante de Educação Física',
    rating: 4,
    comment: 'Ótima interface para estudar posicionamentos e transições. Visualmente muito boa.'
  },
  {
    name: 'Lucas Freitas',
    role: 'Blogueiro',
    rating: 5,
    comment: 'Usei para preparar análises para meu canal — conteúdo facilitado por dashboards claros.'
  }
]

export const pricing = [
  {
    id: 'torcedor',
    title: 'Plano Torcedor',
    price: 'Grátis',
    perks: ['Acesso ao Dashboard Básico', '1 Relatório por mês', 'Comunidade']
  },
  {
    id: 'analista',
    title: 'Plano Sócio Analista',
    price: 'R$29/mês',
    perks: ['Dashboards Avançados', 'Export de Relatórios', 'Alertas em Tempo Real', 'Suporte Prioritário'],
    featured: true
  }
]

// Chart-related mock data
export const xgSeries = {
  labels: ['0','10','20','30','40','50','60','70','80','90'],
  home: [0.02,0.12,0.28,0.45,0.6,0.75,0.98,1.2,1.45,1.8],
  away: [0.0,0.05,0.1,0.2,0.25,0.4,0.6,0.9,1.1,1.35]
}

export const eventsTimeline = {
  labels: ['0-10','11-20','21-30','31-40','41-50','51-60','61-70','71-80','81-90'],
  home: [2,3,1,4,2,3,5,4,2],
  away: [1,1,2,2,3,1,2,2,1]
}

// heatmap as a 6x10 matrix (rows x cols) values 0..1 representing intensity
export const heatmapMatrix = [
  [0.1,0.2,0.3,0.25,0.4,0.6,0.55,0.4,0.2,0.15],
  [0.05,0.1,0.18,0.2,0.28,0.35,0.3,0.25,0.12,0.08],
  [0.02,0.05,0.12,0.25,0.6,0.75,0.7,0.4,0.22,0.1],
  [0.01,0.03,0.08,0.12,0.22,0.4,0.5,0.6,0.5,0.3],
  [0.0,0.02,0.05,0.1,0.2,0.35,0.4,0.45,0.35,0.2],
  [0.0,0.01,0.03,0.05,0.08,0.15,0.2,0.25,0.2,0.1]
]
