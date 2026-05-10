import ReactECharts from "echarts-for-react";
import { Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";

interface ChartWidgetProps {
  title: string;
  option: Record<string, unknown>;
  height?: number;
}

export const ChartWidget = ({
  title,
  option,
  height = 350,
}: ChartWidgetProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.5 }}
    >
      <Paper elevation={2} sx={{ p: 2, borderRadius: 2, height: "100%" }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
          {title}
        </Typography>
        <ReactECharts
          option={option}
          style={{ height: `${height}px`, width: "100%" }}
        />
      </Paper>
    </motion.div>
  );
};
