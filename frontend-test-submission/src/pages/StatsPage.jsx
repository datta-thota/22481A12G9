import React from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Chip,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { motion } from "framer-motion";

const StatsPage = () => {
  const urls = JSON.parse(localStorage.getItem("urls") || "[]");

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <Box
      minHeight="100vh"
      px={3}
      py={6}
      bgcolor="#0d0d0d"
      color="white"
      display="flex"
      justifyContent="center"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ width: "100%", maxWidth: "1100px" }}
      >
        <Paper
          elevation={8}
          sx={{
            p: 4,
            borderRadius: 4,
            background: "rgba(25,25,25,0.85)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              fontWeight: "bold",
              textAlign: "center",
              mb: 4,
              background: "linear-gradient(90deg,#90caf9,#64b5f6,#00e5ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            📊 URL Analytics
          </Typography>

          {urls.length === 0 ? (
            <Typography
              variant="body1"
              sx={{ textAlign: "center", color: "#bbb" }}
            >
              No shortened URLs yet. Go create some!
            </Typography>
          ) : (
            <Table
              sx={{
                "& th": {
                  color: "#90caf9",
                  fontWeight: "bold",
                  fontSize: "0.95rem",
                  borderBottom: "1px solid rgba(255,255,255,0.1)",
                },
                "& td": {
                  color: "#eee",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                },
                "& tr:hover": {
                  background: "rgba(255,255,255,0.05)",
                  transition: "0.3s",
                },
              }}
            >
              <TableHead>
                <TableRow>
                  <TableCell>Short URL</TableCell>
                  <TableCell>Original</TableCell>
                  <TableCell>Created</TableCell>
                  <TableCell>Expires</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="center">Clicks</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {urls.map((url, i) => {
                  const expired = new Date(url.expiry) < new Date();
                  const shortLink = `${window.location.origin}/${url.shortcode}`;

                  return (
                    <TableRow key={i}>
                      <TableCell>
                        <a
                          href={`/${url.shortcode}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: "#90caf9",
                            textDecoration: "none",
                            fontWeight: "500",
                          }}
                        >
                          {shortLink}
                        </a>
                        <Tooltip title="Copy">
                          <IconButton
                            size="small"
                            onClick={() => handleCopy(shortLink)}
                            sx={{ ml: 1, color: "#90caf9" }}
                          >
                            <ContentCopyIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                      <TableCell
                        style={{
                          maxWidth: 200,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          color: "#bbb",
                        }}
                        title={url.original}
                      >
                        {url.original}
                      </TableCell>
                      <TableCell>
                        {new Date(url.createdAt).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        {new Date(url.expiry).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={expired ? "Expired" : "Active"}
                          size="small"
                          sx={{
                            fontWeight: "bold",
                            bgcolor: expired
                              ? "rgba(244,67,54,0.2)"
                              : "rgba(76,175,80,0.2)",
                            color: expired ? "#f44336" : "#4caf50",
                          }}
                        />
                      </TableCell>
                      <TableCell align="center" style={{ fontWeight: "bold" }}>
                        {url.clicks}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </Paper>
      </motion.div>
    </Box>
  );
};

export default StatsPage;
