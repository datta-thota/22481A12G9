import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, CircularProgress, Paper, Button } from "@mui/material";
import { motion } from "framer-motion";

const RedirectPage = () => {
  const { shortcode } = useParams();
  const [status, setStatus] = useState("loading"); // "loading" | "error" | "success"
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const urls = JSON.parse(localStorage.getItem("urls") || "[]");
    const entry = urls.find((u) => u.shortcode === shortcode);

    if (!entry) {
      setErrorMsg("❌ Shortcode not found.");
      setStatus("error");
      return;
    }

    const now = new Date();
    if (new Date(entry.expiry) < now) {
      setErrorMsg("⏳ This link has expired.");
      setStatus("error");
      return;
    }

    // Track click
    entry.clicks++;
    entry.clickLog.push({
      timestamp: now.toISOString(),
      referrer: document.referrer,
      geo: "India", // Mocked location
    });

    localStorage.setItem("urls", JSON.stringify(urls));

    setTimeout(() => {
      setStatus("success");
      window.location.href = entry.original;
    }, 1500); // small delay for better UX
  }, [shortcode]);

  return (
    <Box
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bgcolor="#0d0d0d"
      px={2}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ width: "100%", maxWidth: "500px" }}
      >
        <Paper
          elevation={8}
          sx={{
            p: 5,
            textAlign: "center",
            borderRadius: 4,
            background: "rgba(25,25,25,0.85)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "white",
          }}
        >
          {status === "loading" && (
            <>
              <CircularProgress sx={{ color: "#90caf9", mb: 3 }} />
              <Typography variant="h6" gutterBottom>
                Redirecting...
              </Typography>
              <Typography variant="body2" sx={{ color: "#aaa" }}>
                Taking you to your destination link.
              </Typography>
            </>
          )}

          {status === "error" && (
            <>
              <Typography
                variant="h6"
                gutterBottom
                sx={{
                  background: "linear-gradient(90deg,#ff6b6b,#f44336)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontWeight: "bold",
                }}
              >
                {errorMsg}
              </Typography>
              <Typography variant="body2" sx={{ color: "#bbb", mb: 2 }}>
                Please check the link or generate a new one.
              </Typography>
              <Button
                variant="contained"
                onClick={() => (window.location.href = "/")}
                sx={{
                  mt: 2,
                  borderRadius: "30px",
                  px: 4,
                  background: "linear-gradient(90deg,#90caf9,#64b5f6,#00e5ff)",
                  fontWeight: "bold",
                }}
              >
                Go Home
              </Button>
            </>
          )}
        </Paper>
      </motion.div>
    </Box>
  );
};

export default RedirectPage;
