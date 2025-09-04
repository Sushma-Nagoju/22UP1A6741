import React, { createContext, useContext, useMemo } from "react";

const LoggerContext = createContext({ log: () => {} });

export function LoggerProvider({ children }) {
  const logger = useMemo(() => {
    const provided = typeof window !== "undefined" && window.affordMedLogger;
    if (provided && typeof provided === "function") {
      return {
        log: (event, meta = {}) => {
          try {
            provided({ event, ...meta });
          } catch (e) {
            safeStoreLog({ event, meta, error: String(e) });
          }
        },
      };
    }

    function safeStoreLog(obj) {
      try {
        const key = "affordmed_logs";
        const existing = JSON.parse(localStorage.getItem(key) || "[]");
        existing.push({ ts: new Date().toISOString(), ...obj });
        localStorage.setItem(key, JSON.stringify(existing));
      } catch (e) {}
    }

    return { log: (event, meta = {}) => safeStoreLog({ event, meta }) };
  }, []);

  return (
    <LoggerContext.Provider value={logger}>{children}</LoggerContext.Provider>
  );
}

export function useLogger() {
  return useContext(LoggerContext);
}
