import React, { useState, useEffect } from "react";
import { useLogger } from "../context/LoggerContext.jsx";
import { getUrlsFromStorage, saveUrlToStorage, generateShortcode, isUrlValid } from "../utils/storage.js";
import { Button, TextField, Typography, Paper, Box, Alert } from "@mui/material";

const ShortenerPage = () => {
  const logger = useLogger();

  const [longUrl, setLongUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [validity, setValidity] = useState(30); // default 30 mins
  const [urls, setUrls] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setUrls(getUrlsFromStorage());
  }, []);

  const handleShorten = () => {
    setError("");

    // Validation
    if (!isUrlValid(longUrl)) {
      setError("Invalid URL");
      logger("ERROR", { message: "Invalid URL", url: longUrl });
      return;
    }

    if (urls.length >= 5) {
      setError("Maximum 5 URLs allowed");
      logger("ERROR", { message: "Queue full", url: longUrl });
      return;
    }

    const finalCode = customCode ? customCode : generateShortcode();
    const existing = urls.find(u => u.shortcode === finalCode);
    if (existing) {
      setError("Shortcode already exists");
      logger("ERROR", { message: "Shortcode exists", shortcode: finalCode });
      return;
    }

    const expiryTime = new Date(Date.now() + validity * 60000).toISOString();

    const newEntry = {
      original: longUrl,
      shortcode: finalCode,
      createdAt: new Date().toISOString(),
      expiry: expiryTime
    };

    saveUrlToStorage(newEntry);
    setUrls(prev => [...prev, newEntry]);
    logger("SHORTEN_URL", { url: longUrl, shortcode: finalCode, status: "SUCCESS" });

    // Reset form
    setLongUrl("");
    setCustomCode("");
    setValidity(30);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>AffordMed URL Shortener</Typography>

      <Box sx={{ display: "flex", flexDirection: "column", maxWidth: 500 }}>
        <TextField label="Original URL" value={longUrl} onChange={e => setLongUrl(e.target.value)} sx={{ mb: 2 }} />
        <TextField label="Custom Shortcode (optional)" value={customCode} onChange={e => setCustomCode(e.target.value)} sx={{ mb: 2 }} />
        <TextField label="Validity (minutes)" type="number" value={validity} onChange={e => setValidity(Number(e.target.value))} sx={{ mb: 2 }} />
        <Button variant="contained" onClick={handleShorten}>Shorten</Button>
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      </Box>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6">Recently Created URLs:</Typography>
        {urls.map((u, i) => (
          <Paper key={i} sx={{ p: 2, my: 1 }}>
            <Typography>Original: {u.original}</Typography>
            <Typography>Short: <a href={`/${u.shortcode}`} target="_blank">{window.location.origin}/{u.shortcode}</a></Typography>
            <Typography>Expiry: {new Date(u.expiry).toLocaleString()}</Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default ShortenerPage;
