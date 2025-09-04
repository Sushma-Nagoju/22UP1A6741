import React, { useEffect, useState } from "react";
import {
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
} from "@mui/material";
import { loadAll, saveAll } from "../utils/storage";
import { useLogger } from "../context/LoggerContext";

export default function StatsPage() {
  const [items, setItems] = useState([]);
  const logger = useLogger();

  useEffect(() => {
    setItems(loadAll());
  }, []);

  function removeItem(code) {
    const all = loadAll();
    const next = all.filter((x) => x.code !== code);
    saveAll(next);
    setItems(next);
    logger.log("stats.remove", { code });
  }

  return (
    <div>
      <Typography variant="h5">Statistics</Typography>
      <Grid container spacing={2} sx={{ mt: 2 }}>
        {items.map((it) => {
          const expired = new Date(it.expiresAt) <= new Date();
          return (
            <Grid item xs={12} md={6} key={it.code}>
              <Card>
                <CardContent>
                  <Typography>{it.longUrl}</Typography>
                  <Typography>
                    Short: <a href={`/${it.code}`}>{window.location.origin}/{it.code}</a>
                  </Typography>
                  <Typography>
                    Expiry: {new Date(it.expiresAt).toLocaleString()}
                  </Typography>
                  <Chip
                    label={expired ? "Expired" : "Active"}
                    color={expired ? "default" : "primary"}
                    sx={{ mr: 1 }}
                  />
                  <Button size="small" onClick={() => removeItem(it.code)}>
                    Delete
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </div>
  );
}
