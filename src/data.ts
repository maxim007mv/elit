export interface MonthlyData {
  month: string;
  revenue: number;
  orders: number;
  customers: number;
}

export interface Product {
  id: string;
  name: string;
  sales: number;
  revenue: number;
}

export interface CategoryAnalytics {
  id: string;
  name: string;
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  averageOrderValue: number;
  monthlyData: MonthlyData[];
  topProducts: Product[];
  subcategoryDistribution: { name: string; value: number }[];
}

export interface OverallAnalytics {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  averageOrderValue: number;
  monthlyData: MonthlyData[];
  categoryDistribution: { name: string; value: number }[];
  categoryPerformance: { name: string; revenue: number; orders: number }[];
}

export interface AppData {
  overall: OverallAnalytics;
  categories: Record<string, CategoryAnalytics>;
}

export const appData: AppData = {
  overall: {
    totalRevenue: 12500000,
    totalOrders: 45600,
    totalCustomers: 12800,
    averageOrderValue: 274,
    monthlyData: [
      { month: "Янв", revenue: 850000, orders: 3100, customers: 890 },
      { month: "Фев", revenue: 920000, orders: 3400, customers: 950 },
      { month: "Мар", revenue: 1100000, orders: 3900, customers: 1100 },
      { month: "Апр", revenue: 980000, orders: 3600, customers: 1020 },
      { month: "Май", revenue: 1050000, orders: 3800, customers: 1080 },
      { month: "Июн", revenue: 1200000, orders: 4300, customers: 1250 },
      { month: "Июл", revenue: 1150000, orders: 4100, customers: 1180 },
      { month: "Авг", revenue: 1300000, orders: 4700, customers: 1320 },
      { month: "Сен", revenue: 1250000, orders: 4500, customers: 1280 },
      { month: "Окт", revenue: 1400000, orders: 5100, customers: 1450 },
      { month: "Ноя", revenue: 1350000, orders: 4900, customers: 1380 },
      { month: "Дек", revenue: 1500000, orders: 5400, customers: 1520 },
    ],
    categoryDistribution: [
      { name: "Электроника", value: 5200000 },
      { name: "Одежда", value: 4300000 },
      { name: "Книги", value: 3000000 },
    ],
    categoryPerformance: [
      { name: "Электроника", revenue: 5200000, orders: 15200 },
      { name: "Одежда", revenue: 4300000, orders: 19800 },
      { name: "Книги", revenue: 3000000, orders: 10600 },
    ],
  },
  categories: {
    electronics: {
      id: "electronics",
      name: "Электроника",
      totalRevenue: 5200000,
      totalOrders: 15200,
      totalCustomers: 5600,
      averageOrderValue: 342,
      monthlyData: [
        { month: "Янв", revenue: 380000, orders: 1100, customers: 400 },
        { month: "Фев", revenue: 410000, orders: 1200, customers: 430 },
        { month: "Мар", revenue: 480000, orders: 1400, customers: 510 },
        { month: "Апр", revenue: 420000, orders: 1250, customers: 460 },
        { month: "Май", revenue: 450000, orders: 1300, customers: 480 },
        { month: "Июн", revenue: 510000, orders: 1500, customers: 550 },
        { month: "Июл", revenue: 490000, orders: 1450, customers: 530 },
        { month: "Авг", revenue: 550000, orders: 1600, customers: 590 },
        { month: "Сен", revenue: 530000, orders: 1550, customers: 570 },
        { month: "Окт", revenue: 590000, orders: 1700, customers: 630 },
        { month: "Ноя", revenue: 560000, orders: 1650, customers: 600 },
        { month: "Дек", revenue: 630000, orders: 1850, customers: 680 },
      ],
      topProducts: [
        { id: "e1", name: "Смартфон Pro Max", sales: 3200, revenue: 1280000 },
        { id: "e2", name: "Ноутбук Ultra", sales: 1800, revenue: 1080000 },
        { id: "e3", name: "Наушники Wireless", sales: 4500, revenue: 675000 },
        { id: "e4", name: "Планшет Air", sales: 1500, revenue: 600000 },
        { id: "e5", name: "Умные часы", sales: 2200, revenue: 550000 },
      ],
      subcategoryDistribution: [
        { name: "Смартфоны", value: 2100000 },
        { name: "Ноутбуки", value: 1450000 },
        { name: "Аксессуары", value: 950000 },
        { name: "Планшеты", value: 700000 },
      ],
    },
    clothing: {
      id: "clothing",
      name: "Одежда",
      totalRevenue: 4300000,
      totalOrders: 19800,
      totalCustomers: 7200,
      averageOrderValue: 217,
      monthlyData: [
        { month: "Янв", revenue: 280000, orders: 1300, customers: 480 },
        { month: "Фев", revenue: 310000, orders: 1450, customers: 520 },
        { month: "Мар", revenue: 380000, orders: 1750, customers: 640 },
        { month: "Апр", revenue: 340000, orders: 1600, customers: 580 },
        { month: "Май", revenue: 360000, orders: 1650, customers: 600 },
        { month: "Июн", revenue: 420000, orders: 1950, customers: 710 },
        { month: "Июл", revenue: 390000, orders: 1800, customers: 660 },
        { month: "Авг", revenue: 450000, orders: 2100, customers: 760 },
        { month: "Сен", revenue: 430000, orders: 2000, customers: 730 },
        { month: "Окт", revenue: 480000, orders: 2250, customers: 820 },
        { month: "Ноя", revenue: 460000, orders: 2150, customers: 780 },
        { month: "Дек", revenue: 510000, orders: 2400, customers: 870 },
      ],
      topProducts: [
        { id: "c1", name: "Джинсы Classic", sales: 5200, revenue: 780000 },
        { id: "c2", name: "Куртка Winter", sales: 2100, revenue: 630000 },
        { id: "c3", name: "Футболка Basic", sales: 6800, revenue: 408000 },
        { id: "c4", name: "Кроссовки Sport", sales: 2800, revenue: 560000 },
        { id: "c5", name: "Свитер Wool", sales: 1900, revenue: 475000 },
      ],
      subcategoryDistribution: [
        { name: "Верхняя одежда", value: 1200000 },
        { name: "Джинсы", value: 950000 },
        { name: "Обувь", value: 850000 },
        { name: "Футболки", value: 1300000 },
      ],
    },
    books: {
      id: "books",
      name: "Книги",
      totalRevenue: 3000000,
      totalOrders: 10600,
      totalCustomers: 3400,
      averageOrderValue: 283,
      monthlyData: [
        { month: "Янв", revenue: 190000, orders: 700, customers: 230 },
        { month: "Фев", revenue: 200000, orders: 750, customers: 240 },
        { month: "Мар", revenue: 240000, orders: 750, customers: 280 },
        { month: "Апр", revenue: 220000, orders: 800, customers: 260 },
        { month: "Май", revenue: 240000, orders: 850, customers: 270 },
        { month: "Июн", revenue: 270000, orders: 850, customers: 310 },
        { month: "Июл", revenue: 270000, orders: 850, customers: 300 },
        { month: "Авг", revenue: 300000, orders: 1000, customers: 340 },
        { month: "Сен", revenue: 290000, orders: 950, customers: 330 },
        { month: "Окт", revenue: 330000, orders: 1150, customers: 370 },
        { month: "Ноя", revenue: 330000, orders: 1100, customers: 360 },
        { month: "Дек", revenue: 360000, orders: 1250, customers: 400 },
      ],
      topProducts: [
        { id: "b1", name: "Война и мир", sales: 1800, revenue: 270000 },
        { id: "b2", name: "JavaScript для профи", sales: 2400, revenue: 360000 },
        { id: "b3", name: "Дизайн привычных вещей", sales: 1500, revenue: 225000 },
        { id: "b4", name: "Современная архитектура", sales: 1200, revenue: 300000 },
        { id: "b5", name: "Психология денег", sales: 2100, revenue: 315000 },
      ],
      subcategoryDistribution: [
        { name: "Художественная", value: 1200000 },
        { name: "Техническая", value: 800000 },
        { name: "Научная", value: 600000 },
        { name: "Бизнес", value: 400000 },
      ],
    },
  },
};
