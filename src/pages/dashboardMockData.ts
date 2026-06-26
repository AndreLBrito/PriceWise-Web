import { formatCurrency } from '@/utils/formatCurrency';

export const dashboardStats = [
  {
    label: 'Produtos monitorados',
    tone: 'emerald',
    trend: '+12%',
    value: '248',
  },
  {
    label: 'Alertas ativos',
    tone: 'blue',
    trend: '32 hoje',
    value: '76',
  },
  {
    label: 'Menor preço encontrado',
    tone: 'amber',
    trend: '-18%',
    value: formatCurrency(189.9),
  },
  {
    label: 'Notificações disparadas',
    tone: 'slate',
    trend: '24h',
    value: '1.284',
  },
] as const;

export const latestPrices = [
  {
    change: 'Menor preço da semana',
    price: formatCurrency(189.9),
    product: 'Cafeteira elétrica inox',
    store: 'Casa Prime',
  },
  {
    change: 'Queda de 8%',
    price: formatCurrency(349),
    product: 'Headset gamer sem fio',
    store: 'Tech Store',
  },
  {
    change: 'Estável',
    price: formatCurrency(512.4),
    product: 'Smartwatch Sport 2',
    store: 'Mega Shop',
  },
  {
    change: 'Novo preço',
    price: formatCurrency(299.99),
    product: 'Air fryer 5L',
    store: 'Eletro Fácil',
  },
];

export const recentAlerts = [
  {
    description: 'Preço atual abaixo de R$ 200,00 na Casa Prime.',
    time: 'há 12 min',
    title: 'Cafeteira elétrica atingiu o preço alvo',
  },
  {
    description: 'A variação foi detectada em duas lojas monitoradas.',
    time: 'há 48 min',
    title: 'Headset gamer caiu 8%',
  },
  {
    description: 'Produto disponível novamente com preço promocional.',
    time: 'há 2 h',
    title: 'Air fryer voltou ao estoque',
  },
];
