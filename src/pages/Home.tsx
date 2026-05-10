import { Box, Typography, Button, Grid } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

export const Home = () => {
  const navigate = useNavigate();
  const categories = useStore((state) => Object.values(state.categories));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <Box sx={{ maxWidth: 900, mx: "auto", textAlign: "center", py: 8 }}>
        <Typography variant="h2" sx={{ fontWeight: 700, mb: 3 }}>
          Добро пожаловать в аналитику маркетплейса
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 6 }}>
          Отслеживайте продажи, анализируйте категории и принимайте решения на основе данных
        </Typography>
        <Box sx={{ display: "flex", gap: 2, justifyContent: "center", mb: 6 }}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate("/overview")}
            >
              Общая аналитика
            </Button>
          </motion.div>
        </Box>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 500 }}>
          Категории
        </Typography>
        <Grid container spacing={3} justifyContent="center">
          {categories.map((cat) => (
            <Grid item key={cat.id}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate(`/${cat.id}`)}
                  sx={{ minWidth: 160, py: 1.5 }}
                >
                  {cat.name}
                </Button>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>
    </motion.div>
  );
};
