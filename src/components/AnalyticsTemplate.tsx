import { Box, Typography, Grid } from "@mui/material";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import { useStore } from "../store/useStore";
import { MonthlyData } from "../data";
import { ChartWidget } from "./ChartWidget";
import { StatCard } from "./StatCard";

interface DashboardData {
  name: string;
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  averageOrderValue: number;
  monthlyData: MonthlyData[];
  distribution: { name: string; value: number }[];
  topProducts?: { name: string; revenue: number }[];
  categoryPerformance?: { name: string; revenue: number; orders: number }[];
}

export const AnalyticsTemplate = () => {
  const { category } = useParams<{ category?: string }>();
  const store = useStore();

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("ru-RU", {
      style: "currency",
      currency: "RUB",
      maximumFractionDigits: 0,
    }).format(val);

  if (category && !store.categories[category]) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <Box sx={{ textAlign: "center", py: 8 }}>
          <Typography variant="h4">Категория не найдена</Typography>
        </Box>
      </motion.div>
    );
  }

  const data: DashboardData = category
    ? {
        name: store.categories[category].name,
        totalRevenue: store.categories[category].totalRevenue,
        totalOrders: store.categories[category].totalOrders,
        totalCustomers: store.categories[category].totalCustomers,
        averageOrderValue: store.categories[category].averageOrderValue,
        monthlyData: store.categories[category].monthlyData,
        distribution: store.categories[category].subcategoryDistribution,
        topProducts: store.categories[category].topProducts,
      }
    : {
        name: "Общая аналитика",
        totalRevenue: store.overall.totalRevenue,
        totalOrders: store.overall.totalOrders,
        totalCustomers: store.overall.totalCustomers,
        averageOrderValue: store.overall.averageOrderValue,
        monthlyData: store.overall.monthlyData,
        distribution: store.overall.categoryDistribution,
        categoryPerformance: store.overall.categoryPerformance,
      };

  const stats = [
    { title: "Выручка", value: formatCurrency(data.totalRevenue) },
    { title: "Заказы", value: data.totalOrders.toLocaleString("ru-RU") },
    { title: "Клиенты", value: data.totalCustomers.toLocaleString("ru-RU") },
    { title: "Средний чек", value: formatCurrency(data.averageOrderValue) },
  ];

  const barOption = {
    title: { text: `Продажи по месяцам — ${data.name}`, left: "center" },
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "category",
      data: data.monthlyData.map((d) => d.month),
      name: "Месяц",
    },
    yAxis: { type: "value", name: "Выручка, ₽" },
    series: [
      {
        data: data.monthlyData.map((d) => d.revenue),
        type: "bar",
        name: "Выручка",
        itemStyle: { color: "#1976d2" },
      },
    ],
    grid: { left: "10%", right: "10%", bottom: "15%", top: "15%" },
  };

  const lineOption = {
    title: { text: `Динамика заказов — ${data.name}`, left: "center" },
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "category",
      data: data.monthlyData.map((d) => d.month),
      name: "Месяц",
    },
    yAxis: { type: "value", name: "Количество" },
    series: [
      {
        data: data.monthlyData.map((d) => d.orders),
        type: "line",
        name: "Заказы",
        smooth: true,
        areaStyle: { opacity: 0.3 },
        itemStyle: { color: "#dc004e" },
      },
    ],
    grid: { left: "10%", right: "10%", bottom: "15%", top: "15%" },
  };

  const pieOption = {
    title: { text: `Распределение — ${data.name}`, left: "center" },
    tooltip: { trigger: "item", formatter: "{b}: {c} ₽ ({d}%)" },
    series: [
      {
        type: "pie",
        radius: ["40%", "70%"],
        data: data.distribution,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)",
          },
        },
        label: { show: true, formatter: "{b}: {d}%" },
      },
    ],
  };

  const extraOption = data.topProducts
    ? {
        title: { text: `Топ товаров — ${data.name}`, left: "center" },
        tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
        xAxis: { type: "value", name: "Выручка, ₽" },
        yAxis: {
          type: "category",
          data: [...data.topProducts].reverse().map((p) => p.name),
          name: "Товар",
        },
        series: [
          {
            data: [...data.topProducts].reverse().map((p) => p.revenue),
            type: "bar",
            name: "Выручка",
            itemStyle: { color: "#4caf50" },
          },
        ],
        grid: { left: "25%", right: "10%", bottom: "10%", top: "15%" },
      }
    : {
        title: { text: "Сравнение категорий", left: "center" },
        tooltip: { trigger: "axis" },
        xAxis: {
          type: "category",
          data: (data.categoryPerformance ?? []).map((c) => c.name),
          name: "Категория",
        },
        yAxis: [
          { type: "value", name: "Выручка, ₽" },
          { type: "value", name: "Заказы" },
        ],
        series: [
          {
            data: (data.categoryPerformance ?? []).map((c) => c.revenue),
            type: "bar",
            name: "Выручка",
            itemStyle: { color: "#1976d2" },
          },
          {
            data: (data.categoryPerformance ?? []).map((c) => c.orders),
            type: "line",
            yAxisIndex: 1,
            name: "Заказы",
            itemStyle: { color: "#ff9800" },
          },
        ],
        legend: { bottom: 0 },
        grid: { left: "10%", right: "10%", bottom: "15%", top: "15%" },
      };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
    >
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
          {data.name}
        </Typography>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((s) => (
            <Grid item xs={12} sm={6} md={3} key={s.title}>
              <StatCard title={s.title} value={s.value} />
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <ChartWidget title="Продажи по месяцам" option={barOption} />
          </Grid>
          <Grid item xs={12} md={6}>
            <ChartWidget title="Динамика заказов" option={lineOption} />
          </Grid>
          <Grid item xs={12} md={6}>
            <ChartWidget title="Распределение" option={pieOption} />
          </Grid>
          <Grid item xs={12} md={6}>
            <ChartWidget title="Дополнительно" option={extraOption} />
          </Grid>
        </Grid>
      </Box>
    </motion.div>
  );
};
