import Box from "@mui/material/Box";
import { Route, Routes } from "react-router-dom";
import "./index.css";
import Header from "./components/Header";
import Nav from "./components/Nav";
import { styled } from "@mui/material/styles";

import { useState, useMemo, useEffect } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Dashboard from "./Pages/Dashboard";
import Contacts from "./Pages/Contacts";
import Invoices from "./Pages/Invoices";
import Manage from "./Pages/Manage";
import Profile from "./Pages/Profile";
import Calendar from "./Pages/Calendar";
import Faq from "./Pages/Faq";

import Pie from "./Pages/Pie";
import Line from "./Pages/Line";
import Bra from "./Pages/Bra";
import Geography from "./Pages/Geography";

const STORAGE_KEY = "preferredThemeMode";

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",

  padding: theme.spacing(0, 1),

  ...theme.mixins.toolbar,
}));

export default function MiniDrawer() {
  // const theme = useTheme();

  const [open, setOpen] = useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  // استرجاع الوضع من localStorage أو Light كإفتراض
  const [mode, setMode] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "dark" || stored === "light" ? stored : "light";
  });

  // تحديث localStorage عند التغيير
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, mode);
  }, [mode]);

  // إنشاء الثيم بناءً على الوضع
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          // @ts-ignore
          mode,
        },
      }),
    [mode]
  );

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: "flex" }}>
        <CssBaseline />
        <Header
          handleDrawerOpen={handleDrawerOpen}
          open={open}
          // @ts-ignore
          mode={mode}
          setMode={setMode}
        />
        <Nav open={open} handleDrawerClose={handleDrawerClose} />
        <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
          <DrawerHeader />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/manage-team" element={<Manage />} />
            <Route path="/contacts-information" element={<Contacts />} />
            <Route path="/invoices-balance" element={<Invoices />} />
            <Route path="/profile-form" element={<Profile />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/faq" element={<Faq />} />

            <Route path="/bar-chart" element={<Bra />} />
            <Route path="/pie-chart" element={<Pie />} />
            <Route path="/line-chart" element={<Line />} />
            <Route path="/geography-chart" element={<Geography />} />
          </Routes>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
