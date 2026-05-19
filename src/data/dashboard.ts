export interface StatData {
  id: string;
  title: string;
  value: string;
  change: number;
  icon: 'dollar' | 'users' | 'cart' | 'chart';
  colorClass: string;
  iconBg: string;
}

export const stats: StatData[] = [
  { id: 'revenue',    title: 'Total Revenue',   value: '$48,295',  change: 12.5, icon: 'dollar', colorClass: 'text-blue-600',   iconBg: 'bg-blue-100'   },
  { id: 'users',      title: 'Active Users',    value: '12,847',   change: 8.2,  icon: 'users',  colorClass: 'text-violet-600', iconBg: 'bg-violet-100' },
  { id: 'orders',     title: 'Total Orders',    value: '3,642',    change: -2.4, icon: 'cart',   colorClass: 'text-amber-600',  iconBg: 'bg-amber-100'  },
  { id: 'conversion', title: 'Conversion Rate', value: '3.24%',    change: 0.8,  icon: 'chart',  colorClass: 'text-emerald-600',iconBg: 'bg-emerald-100'},
];

export interface MonthlyRevenue {
  month: string;
  revenue: number;
  target: number;
}

export const monthlyRevenue: MonthlyRevenue[] = [
  { month: 'Jan', revenue: 32000, target: 35000 },
  { month: 'Feb', revenue: 28500, target: 33000 },
  { month: 'Mar', revenue: 36200, target: 37000 },
  { month: 'Apr', revenue: 41000, target: 39000 },
  { month: 'May', revenue: 38700, target: 40000 },
  { month: 'Jun', revenue: 43500, target: 42000 },
  { month: 'Jul', revenue: 39800, target: 43000 },
  { month: 'Aug', revenue: 46200, target: 44000 },
  { month: 'Sep', revenue: 44100, target: 45000 },
  { month: 'Oct', revenue: 49300, target: 46000 },
  { month: 'Nov', revenue: 52800, target: 48000 },
  { month: 'Dec', revenue: 48295, target: 50000 },
];

export interface CategorySales {
  category: string;
  sales: number;
}

export const categorySales: CategorySales[] = [
  { category: 'Electronics', sales: 42000 },
  { category: 'Clothing',    sales: 28000 },
  { category: 'Home',        sales: 19500 },
  { category: 'Sports',      sales: 15200 },
  { category: 'Books',       sales: 8900  },
  { category: 'Beauty',      sales: 11300 },
];

export interface UserGrowth {
  month: string;
  users: number;
  newUsers: number;
}

export const userGrowth: UserGrowth[] = [
  { month: 'Jan', users: 7200,  newUsers: 620 },
  { month: 'Feb', users: 7950,  newUsers: 750 },
  { month: 'Mar', users: 8600,  newUsers: 650 },
  { month: 'Apr', users: 9400,  newUsers: 800 },
  { month: 'May', users: 10100, newUsers: 700 },
  { month: 'Jun', users: 10850, newUsers: 750 },
  { month: 'Jul', users: 11200, newUsers: 350 },
  { month: 'Aug', users: 11700, newUsers: 500 },
  { month: 'Sep', users: 12100, newUsers: 400 },
  { month: 'Oct', users: 12450, newUsers: 350 },
  { month: 'Nov', users: 12700, newUsers: 250 },
  { month: 'Dec', users: 12847, newUsers: 147 },
];

export interface TrafficSource {
  name: string;
  value: number;
  color: string;
}

export const trafficSources: TrafficSource[] = [
  { name: 'Organic Search', value: 38, color: '#6366f1' },
  { name: 'Direct',         value: 24, color: '#8b5cf6' },
  { name: 'Social Media',   value: 18, color: '#a78bfa' },
  { name: 'Email',          value: 12, color: '#c4b5fd' },
  { name: 'Referral',       value: 8,  color: '#ddd6fe' },
];
