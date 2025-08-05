import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Grid,
  IconButton,
  Tooltip,
  Divider,
  Snackbar,
  Alert,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import LinkIcon from "@mui/icons-material/Link";
import { motion } from "framer-motion";
import { isValidUrl, isAlphanumeric } from "../utils/validators";
import { generateShortcode } from "../utils/storage";
import { logger } from "../utils/logger";

const HomePage = () => {
  const [inputs, setInputs] = useState([
    { url: "", validity: "", shortcode: "", error: "" },
  ]);
  const [results, setResults] = useState([]);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleInputChange = (index, field, value) => {
    const updated = [...inputs];
    updated[index][field] = value;
    setInputs(updated);
  };

  const addInputField = () => {
    if (inputs.length < 5) {
      setInputs([...inputs, { url: "", validity: "", shortcode: "", error: "" }]);
    }
  };

  const handleShorten = () => {
    const updatedResults = [];
    const updatedInputs = inputs.map((input) => {
      const { url, validity, shortcode } = input;
      if (!isValidUrl(url)) {
        return { ...input, error: "Invalid URL" };
      }
      if (validity && isNaN(validity)) {
        return { ...input, error: "Validity must be a number" };
      }
      if (shortcode && !isAlphanumeric(shortcode)) {
        return { ...input, error: "Shortcode must be alphanumeric" };
      }
      let code = shortcode || generateShortcode();
      let createdAt = new Date();
      let expiresAt = new Date(createdAt.getTime() + (validity ? +validity : 30) * 60000);

      const entry = {
        original: url,
        shortcode: code,
        createdAt: createdAt.toISOString(),
        expiry: expiresAt.toISOString(),
        clicks: 0,
        clickLog: [],
      };

      const stored = JSON.parse(localStorage.getItem("urls") || "[]");
      if (stored.find((x) => x.shortcode === code)) {
        return { ...input, error: "Shortcode already exists" };
      }

      stored.push(entry);
      localStorage.setItem("urls", JSON.stringify(stored));
      logger("Shortened URL created", entry);
      updatedResults.push(entry);
      return { url: "", validity: "", shortcode: "", error: "" };
    });

    setInputs(updatedInputs);
    setResults(updatedResults);
    if (updatedResults.length > 0) {
      setSnackbar({
        open: true,
        message: "✨ URL Shortened Successfully!",
        severity: "success",
      });
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setSnackbar({
      open: true,
      message: "🔗 Copied to Clipboard!",
      severity: "info",
    });
  };

  return (
    <Box
      minHeight="100vh"
      display="flex"
      justifyContent="center"
      alignItems="flex-start"
      bgcolor="#121212"
      px={4}
      py={8}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ width: "100%", maxWidth: "1200px" }}
      >
        <Paper
          elevation={12}
          sx={{
            p: 6,
            borderRadius: 5,
            background: "rgba(30,30,30,0.85)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {/* Header */}
          <Typography
            variant="h2"
            gutterBottom
            sx={{
              fontWeight: "bold",
              textAlign: "center",
              mb: 3,
              background: "linear-gradient(90deg,#00e5ff,#64b5f6,#90caf9)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            <LinkIcon fontSize="large" sx={{ verticalAlign: "middle", mr: 1 }} />
            Premium URL Shortener
          </Typography>
          <Typography
            variant="h6"
            sx={{ textAlign: "center", mb: 5, color: "#ccc" }}
          >
            Shorten your links with style & share them effortlessly.
          </Typography>

          {/* Input Fields */}
          {inputs.map((input, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Paper
                sx={{
                  p: 3,
                  mb: 4,
                  borderRadius: 3,
                  background: "rgba(45,45,45,0.75)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <Grid container spacing={3} alignItems="center">
                  <Grid item xs={12} md={7}>
                    <TextField
                      label="Long URL"
                      value={input.url}
                      onChange={(e) => handleInputChange(i, "url", e.target.value)}
                      fullWidth
                      error={!!input.error}
                      helperText={input.error}
                      variant="outlined"
                      InputLabelProps={{ style: { color: "#bbb" } }}
                      InputProps={{ style: { color: "white" } }}
                    />
                  </Grid>
                  <Grid item xs={6} md={2}>
                    <TextField
                      label="Validity (min)"
                      value={input.validity}
                      onChange={(e) => handleInputChange(i, "validity", e.target.value)}
                      fullWidth
                      variant="outlined"
                      InputLabelProps={{ style: { color: "#bbb" } }}
                      InputProps={{ style: { color: "white" } }}
                    />
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <TextField
                      label="Custom Code"
                      value={input.shortcode}
                      onChange={(e) => handleInputChange(i, "shortcode", e.target.value)}
                      fullWidth
                      variant="outlined"
                      InputLabelProps={{ style: { color: "#bbb" } }}
                      InputProps={{ style: { color: "white" } }}
                    />
                  </Grid>
                </Grid>
              </Paper>
            </motion.div>
          ))}

          {/* Actions */}
          <Box display="flex" justifyContent="space-between" mb={5}>
            <Button
              startIcon={<AddCircleOutlineIcon />}
              onClick={addInputField}
              disabled={inputs.length >= 5}
              sx={{
                px: 3,
                py: 1.2,
                borderRadius: "30px",
                bgcolor: "rgba(255,255,255,0.08)",
                color: "#90caf9",
                fontWeight: "bold",
                "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
              }}
            >
              Add More
            </Button>
            <Button
              variant="contained"
              onClick={handleShorten}
              sx={{
                px: 5,
                py: 1.5,
                borderRadius: "40px",
                fontWeight: "bold",
                fontSize: "1.1rem",
                background: "linear-gradient(90deg,#00e5ff,#64b5f6,#90caf9)",
                boxShadow: "0px 0px 20px rgba(0,229,255,0.4)",
                "&:hover": {
                  background: "linear-gradient(90deg,#64b5f6,#90caf9,#00e5ff)",
                  boxShadow: "0px 0px 25px rgba(0,229,255,0.6)",
                },
              }}
            >
              Shorten
            </Button>
            
          </Box>

          {/* Results */}
          {results.length > 0 && (
            <>
              <Divider sx={{ mb: 4, bgcolor: "rgba(255,255,255,0.1)" }} />
              <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
                ✨ Your Premium Short Links
              </Typography>
              <Grid container spacing={3}>
                {results.map((res, i) => (
                  <Grid item xs={12} md={6} key={i}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                    >
                      <Paper
                        sx={{
                          p: 3,
                          borderRadius: 3,
                          background: "rgba(35,35,35,0.9)",
                          border: "1px solid rgba(255,255,255,0.1)",
                        }}
                      >
                        <Typography variant="body1" gutterBottom>
                          <b>Shortened:</b>{" "}
                          <a
                            href={`/${res.shortcode}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: "#90caf9",
                              fontWeight: "bold",
                              textDecoration: "none",
                            }}
                          >
                            {window.location.origin}/{res.shortcode}
                          </a>
                          <Tooltip title="Copy">
                            <IconButton
                              onClick={() =>
                                handleCopy(`${window.location.origin}/${res.shortcode}`)
                              }
                              size="small"
                              sx={{ ml: 1, color: "#90caf9" }}
                            >
                              <ContentCopyIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Typography>
                        <Typography variant="body2" sx={{ color: "#bbb" }}>
                          ⏳ Expires at: {new Date(res.expiry).toLocaleString()}
                        </Typography>
                      </Paper>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </>
          )}
        </Paper>
      </motion.div>

      {/* Snackbar Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default HomePage;
