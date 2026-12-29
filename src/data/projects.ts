export type ProjectCategory = 'back-end' | 'front-end' | 'mobile'

export interface ProjectLink {
  label: string
  href: string
  external?: boolean
}

export interface Project {
  slug: string
  title: string
  subtitle: string
  description: string
  tech: string[]
  categories: ProjectCategory[]
  link?: ProjectLink
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'integracoes-erp',
    title: 'Integrações com ERP',
    subtitle: 'V360, 2024 a 2026',
    description:
      'Pedidos e notas precisavam circular entre a plataforma e o ERP de cada cliente. Trabalhei nas APIs, nos jobs assíncronos e no diagnóstico de erros.',
    tech: ['Ruby on Rails', 'Sidekiq', 'Redis', 'REST', 'SOAP', 'SAP', 'Oracle', 'TOTVS RM'],
    categories: ['back-end'],
    link: { label: 'Ler o caso', href: '/projetos/integracoes-erp' },
  },
  {
    slug: 'inventoryhub',
    title: 'InventoryHub',
    subtitle: 'Projeto pessoal',
    description:
      'Gestão de estoque com cadastro de produtos, controle de saldo e histórico de movimentações, em ambiente com contêineres.',
    tech: ['Java', 'Spring Boot', 'Docker'],
    categories: ['back-end'],
    link: { label: 'Ver no GitHub', href: '#' },
    featured: true,
  },
  {
    slug: 'tetrisar',
    title: 'TetrisAR',
    subtitle: 'Projeto pessoal',
    description: 'O clássico Tetris jogado em realidade aumentada.',
    tech: ['Unity', 'C#'],
    categories: ['mobile'],
    featured: true,
  },
  {
    slug: 'motinha',
    title: 'Motinha',
    subtitle: 'Projeto pessoal, em desenvolvimento',
    description:
      'Reúne em um só app o que o motociclista anota espalhado: garagem, abastecimentos, lembretes de serviço, rotas e mapa de oficinas.',
    tech: ['Flutter'],
    categories: ['mobile'],
    featured: true,
  },
  {
    slug: 'nr-control',
    title: 'NR Control',
    subtitle: 'Freelancer',
    description:
      'Participei da interface e do back-end: formulários com validação, rotas da API, autenticação, banco de dados e testes.',
    tech: ['React', 'TypeScript', 'TanStack Query', 'Node.js', 'Express', 'MySQL'],
    categories: ['front-end', 'back-end'],
  },
  {
    slug: 'app-medicina',
    title: 'App da área de medicina',
    subtitle: 'Cria Incubator',
    description:
      'Análise de ficha médica, lista de medicamentos, recomendação de medicamentos e controle de paciente, com uma IA que também ajuda nos diagnósticos. Desenvolvimento em Flutter e apoio na publicação do aplicativo.',
    tech: ['Flutter'],
    categories: ['mobile'],
  },
  {
    slug: 'tea-v2',
    title: 'TEA V2',
    subtitle: 'TCC na UnB, conclusão em 2027',
    description: 'Manutenção e evolução de um app de apoio à seletividade alimentar no autismo.',
    tech: ['Engenharia de software', 'manutenção'],
    categories: ['mobile'],
  },
]

export const featuredProjects = projects.filter((project) => project.featured)
