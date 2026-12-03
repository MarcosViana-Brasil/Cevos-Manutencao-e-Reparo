export type PageId = 'home' | 'sobre' | 'servicos' | 'orcamento' | 'contato';

export type ServiceSegment = 'todos' | 'residencial' | 'empresarial' | 'emergencia';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image?: string;
  iconName: 'zap' | 'cable' | 'lightbulb' | 'droplet' | 'wrench' | 'siren';
  segments: Array<'residencial' | 'empresarial' | 'emergencia'>;
  estimatedTime: string;
  basePriceMin: number;
  basePriceMax: number;
  unitLabel: string;
  includedItems: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  serviceType: string;
}

export const IMAGES = {
  heroTechnician: '/src/assets/images/hero_technician_panel_1796328088762.jpg',
  wiringRepair: '/src/assets/images/service_wiring_repair_1796328088808.jpg',
  plumbingHydraulic: '/src/assets/images/service_plumbing_hydraulic_1796328089735.jpg',
  lightingInstall: '/src/assets/images/service_lighting_install_1796328089973.jpg',
  emergencyVan: '/src/assets/images/service_emergency_van_1796328090080.jpg',
  teamSpecialists: '/src/assets/images/team_certified_specialists_1796328089986.jpg',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'eletrica-instalacao',
    title: 'Instalação e Quadros Elétricos',
    shortDesc: 'Disjuntores, quadros de distribuição e tomadas para casa e empresa.',
    fullDesc:
      'Montagem, balanceamento de carga e substituição de quadros elétricos com proteção DR e DPS seguindo rigorosamente a norma NBR 5410.',
    image: IMAGES.heroTechnician,
    iconName: 'zap',
    segments: ['residencial', 'empresarial'],
    estimatedTime: '1h a 3h',
    basePriceMin: 190,
    basePriceMax: 340,
    unitLabel: 'ponto ou circuito',
    includedItems: [
      'Troca de disjuntores e instalação de DR/DPS',
      'Balanceamento de fases para escritórios e lojas',
      'Instalação de tomadas 220V e circuitos dedicados',
      'Teste termográfico e de aterramento',
    ],
  },
  {
    id: 'fiacao-cabeamento',
    title: 'Fiação, Tomadas e Reparos',
    shortDesc: 'Correção de curtos, troca de fiação antiga e pontos de energia.',
    fullDesc:
      'Diagnóstico rápido de sobrecargas, aquecimento em tomadas e substituição de cabos ressecados para eliminar riscos de curto-circuito no dia a dia.',
    image: IMAGES.wiringRepair,
    iconName: 'cable',
    segments: ['residencial', 'empresarial', 'emergencia'],
    estimatedTime: '1h a 2h',
    basePriceMin: 160,
    basePriceMax: 290,
    unitLabel: 'atendimento técnico',
    includedItems: [
      'Localização e correção de fuga de corrente',
      'Substituição de fiação antiga sem quebra excessiva',
      'Reparo de chuveiros, interruptores e tomadas',
      'Organização de caixas de passagem e racks',
    ],
  },
  {
    id: 'iluminacao-led',
    title: 'Soluções de Iluminação',
    shortDesc: 'Luminárias LED, lustres, refletores e sensores de presença.',
    fullDesc:
      'Instalação limpa de pendentes, trilhos, spots em gesso e iluminação corporativa de alta eficiência para reduzir o consumo de energia.',
    image: IMAGES.lightingInstall,
    iconName: 'lightbulb',
    segments: ['residencial', 'empresarial'],
    estimatedTime: '45min a 2h',
    basePriceMin: 140,
    basePriceMax: 260,
    unitLabel: 'conjunto instalado',
    includedItems: [
      'Instalação de lustres, pendentes e painéis LED',
      'Sensores de presença para halls e garagens',
      'Iluminação de emergência para áreas comerciais',
      'Substituição de reatores por drivers LED econômicos',
    ],
  },
  {
    id: 'hidraulica-vazamentos',
    title: 'Hidráulica e Vazamentos',
    shortDesc: 'Torneiras, registros, sifões, descargas e caça-vazamentos.',
    fullDesc:
      'Reparos hidráulicos imediatos sem sujeira para conter vazamentos, normalizar a pressão da água e evitar desperdícios na conta mensal.',
    image: IMAGES.plumbingHydraulic,
    iconName: 'droplet',
    segments: ['residencial', 'empresarial', 'emergencia'],
    estimatedTime: '1h a 2h30',
    basePriceMin: 170,
    basePriceMax: 310,
    unitLabel: 'reparo hidráulico',
    includedItems: [
      'Troca de torneiras, misturadores e válvulas Hydra',
      'Reparo de vazamentos em sifões, pias e registros',
      'Desentupimento de ralos, pias e tubulações leves',
      'Vedação e substituição de boias de caixa d’água',
    ],
  },
  {
    id: 'pequenos-reparos',
    title: 'Manutenção Geral e Reparos',
    shortDesc: 'Fixação de TVs, portas, fechaduras, drywall e ajustes cotidianos.',
    fullDesc:
      'Atendimento multifuncional para resolver pequenas pendências de manutenção em apartamentos, escritórios e pontos comerciais em uma única visita.',
    iconName: 'wrench',
    segments: ['residencial', 'empresarial'],
    estimatedTime: '1h a 3h',
    basePriceMin: 150,
    basePriceMax: 280,
    unitLabel: 'visita técnica multi-itens',
    includedItems: [
      'Instalação de suportes de TV, cortinas e prateleiras',
      'Regulagem de dobradiças, fechaduras e portas',
      'Pequenos reparos em drywall, rejunte e vedação',
      'Checklist preventivo mensal para empresas e lojas',
    ],
  },
  {
    id: 'emergencia-24h',
    title: 'Atendimento Emergencial 24h',
    shortDesc: 'Equipe móvel rápida para quedas de energia e panes urgentes.',
    fullDesc:
      'Unidades equipadas com peças de reposição para atendimento prioritário em ocorrências críticas residenciais, condominiais e comerciais.',
    image: IMAGES.emergencyVan,
    iconName: 'siren',
    segments: ['residencial', 'empresarial', 'emergencia'],
    estimatedTime: 'Chegada em até 60 min',
    basePriceMin: 240,
    basePriceMax: 420,
    unitLabel: 'chamado emergencial',
    includedItems: [
      'Atendimento imediato para falta de energia ou curto',
      'Contenção urgente de vazamentos sob pressão',
      'Restabelecimento de quadros comerciais críticos',
      'Laudo técnico simplificado após o reparo',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '1',
    title: 'Solicitação Rápida',
    description:
      'Informe o reparo pelo formulário ou orçamento online e receba a estimativa em minutos.',
  },
  {
    step: '2',
    title: 'Visita e Diagnóstico',
    description:
      'Um técnico uniformizado avalia o problema no local e confirma o valor antes de iniciar.',
  },
  {
    step: '3',
    title: 'Execução Garantida',
    description:
      'Serviço limpo, ágil e com garantia documentada de 90 dias para sua tranquilidade.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Mariana Albuquerque',
    role: 'Síndica Profissional',
    location: 'Condomínio Jardins · São Paulo',
    quote:
      'Tivemos queda de fase na bomba de recalque às 21h. A equipe da Cevos chegou em 45 minutos, substituiu a contatora e entregou tudo testado sem sujeira.',
    serviceType: 'Emergência Predial',
  },
  {
    id: 't2',
    name: 'Ricardo Mendes',
    role: 'Gerente de Operações',
    location: 'Rede Café Paulista · Pinheiros',
    quote:
      'Antes perdíamos dias esperando prestadores diferentes. Hoje centralizamos elétrica, iluminação e hidráulica das 4 lojas na Cevos com preço fechado.',
    serviceType: 'Manutenção Empresarial',
  },
  {
    id: 't3',
    name: 'Camila Ferreira',
    role: 'Cliente Residencial',
    location: 'Moema · São Paulo',
    quote:
      'Instalaram três pendentes, trocaram um registro com vazamento e organizaram o quadro do apartamento na mesma manhã. Pontualidade impecável.',
    serviceType: 'Reparos Residenciais',
  },
  {
    id: 't4',
    name: 'Eduardo Vasconcelos',
    role: 'Diretor Administrativo',
    location: 'Clínica Vitae · Vila Mariana',
    quote:
      'A inspeção preventiva identificou dois disjuntores aquecendo antes de causarem parada no atendimento dos consultórios. Serviço técnico muito sério.',
    serviceType: 'Elétrica Corporativa',
  },
];

export const COMPANY_METRICS = [
  { value: '15+', label: 'Anos de Experiência' },
  { value: '20.000+', label: 'Chamados Concluídos' },
  { value: '4,9/5 ★', label: 'Avaliação dos Clientes' },
];
