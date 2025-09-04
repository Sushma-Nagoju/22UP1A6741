import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useLogger } from "../context/LoggerContext.jsx";
import { getUrlsFromStorage } from "../utils/storage.js";
import { Box, Typography, Button } from "@mui/material";

const RedirectPage = () => {
  const logger = useLogger();
  const { shortcode } = useParams();
  const [message, setMessage] = useState("");

  useEffect(() => {
    const urls = getUrlsFromStorage();
    const entry = urls.find(u => u.shortcode === shortcode);

    if (!entry) {
      setMessage("Shortcode not found.");
      logger("REDIRECT", { shortcode, status: "NOT_FOUND" });
      return;
    }

    const now = new Date();
    if (new Date(entry.expiry) < now) {
      setMessage("This link has expired.");
      logger("REDIRECT", { shortcode, status: "EXPIRED" });
      return;
    }

    logger("REDIRECT", { shortcode, status: "SUCCESS" });
    window.location.href = entry.original;
  }, [shortcode, logger]);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5">{message}</Typography>
      {message && <Button component={Link} to="/" variant="contained" sx={{ mt: 2 }}>Go Back</Button>}
    </Box>
  );
};

export default RedirectPage;
