// ─ Dados do Felipe Murakami ─
// Atualize os campos marcados com [ATUALIZAR] após confirmar no LinkedIn

export const profile = {
  name:     'Felipe',
  surname:  'Murakami',
  initials: 'FM',
  role:     'Analista de Dados',
  location: 'São Paulo, Brasil',
  bio:      'Analista de dados focado em transformar dados brutos em decisões estratégicas. Trabalho com SQL, Python e Power BI para construir dashboards, automatizar relatórios e extrair insights que geram impacto real.',
  email:    'seuemail@email.com',          // [ATUALIZAR]
  linkedin: 'https://linkedin.com/in/felipe-murakami-979749286',
  github:   'https://github.com/felipemurakami', // [ATUALIZAR]
}

export const projects = [
  {
    id: '01',
    title: 'Dashboard de Vendas',
    category: 'POWER BI · SQL',
    description: 'Dashboard interativo para monitoramento de KPIs comerciais. Drill-down por região, categoria e período. Atualização automática via SQL Server.',
    tags: ['Power BI', 'SQL', 'DAX'],
    link: '#', // [ATUALIZAR com link do GitHub/Behance]
  },
  {
    id: '02',
    title: 'Análise de Churn',
    category: 'PYTHON · PANDAS',
    description: 'Análise exploratória completa de base de clientes para identificar padrões de cancelamento. Visualizações com Matplotlib e Seaborn, relatório executivo em PDF.',
    tags: ['Python', 'Pandas', 'Matplotlib'],
    link: '#',
  },
  {
    id: '03',
    title: 'Relatório Financeiro Automatizado',
    category: 'PYTHON · EXCEL · LOOKER',
    description: 'Script Python que coleta dados de múltiplas fontes, consolida em Excel e gera relatório visual automaticamente. Redução de horas de trabalho manual.',
    tags: ['Python', 'Excel', 'Looker Studio'],
    link: '#',
  },
]

export const competencies = [
  { num:'01', name:'Análise Exploratória de Dados' },
  { num:'02', name:'Dashboards & Visualização' },
  { num:'03', name:'SQL & Modelagem de Dados' },
  { num:'04', name:'Automação com Python' },
  { num:'05', name:'Business Intelligence' },
  { num:'06', name:'Data Storytelling' },
]

export const tools = [
  'SQL','Python','Power BI','Tableau','Looker Studio',
  'Excel Avançado','Pandas','Matplotlib','Seaborn','PostgreSQL',
  'MySQL','Git','Jupyter','DAX','Google Sheets',
]

export const education = [
  {
    degree:  'Análise e Desenvolvimento de Sistemas', // [ATUALIZAR]
    school:  'Universidade / Faculdade',              // [ATUALIZAR]
    period:  '2022 — 2025',
    status:  'Em andamento',
  },
]
