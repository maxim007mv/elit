import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline, Box, AppBar, Toolbar, Typography, Button } from "@mui/material";
import { motion } from "framer-motion";
import { theme } from "./theme";
import { useStore } from "./store/useStore";
import { Home } from "./pages/Home";
import { Overview } from "./pages/Overview";
import { CategoryAnalytics } from "./pages/CategoryAnalytics";

function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const categories = useStore((state) => Object.values(state.categories));

  const navItems = [
    { label: "Главная", path: "/" },
    { label: "Обзор", path: "/overview" },
    ...categories.map((cat) => ({
      label: cat.name,
      path: `/${cat.id}`,
    })),
  ];

  return (
    <AppBar position="static" elevation={1}>
      <Toolbar sx={{ gap: 1 }}>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
          Панель аналитики маркетплейса
        </Typography>
        {navItems.map((item) => (
          <motion.div
            key={item.path}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <Button
              color={location.pathname === item.path ? "secondary" : "inherit"}
              onClick={() => navigate(item.path)}
              sx={{ textTransform: "none", fontWeight: 500 }}
            >
              {item.label}
            </Button>
          </motion.div>
        ))}
      </Toolbar>
    </AppBar>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -30 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/overview" element={<Overview />} />
          <Route path="/:category" element={<CategoryAnalytics />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
          <Navigation />
          <Box component="main" sx={{ flexGrow: 1, p: 3, bgcolor: "background.default" }}>
            <AnimatedRoutes />
          </Box>
        </Box>
      </BrowserRouter>
    </ThemeProvider>
  );
}
