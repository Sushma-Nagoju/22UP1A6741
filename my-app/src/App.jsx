import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";
import { LoggerProvider } from "./context/LoggerContext";
import ShortenerPage from "./pages/ShortenerPage";
import StatsPage from "./pages/StatsPage";
import RedirectPage from "./pages/RedirectPage";

export default function App() {
  return (
    <LoggerProvider>
      <Router>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              AffordMed URL Shortener
            </Typography>
            <Button component={Link} to="/" color="inherit">
              Shorten
            </Button>
            <Button component={Link} to="/stats" color="inherit">
              Stats
            </Button>
          </Toolbar>
        </AppBar>
        <Container sx={{ mt: 4 }}>
          <Routes>
            <Route path="/" element={<ShortenerPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/:shortcode" element={<RedirectPage />} />
          </Routes>
        </Container>
      </Router>
    </LoggerProvider>
  );
}
