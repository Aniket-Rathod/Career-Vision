import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  List,
  ListItem,
  Typography,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import branchLinksData from "../utils/branchLinks";

function BranchLinksPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { branch } = location.state || {};

  if (!branch || !branchLinksData[branch]) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h6" align="center">
          No branch data available.
        </Typography>
        <Box sx={{ mt: 2, textAlign: "center" }}>
          <Button variant="contained" onClick={() => navigate(-1)}>
            Go Back
          </Button>
        </Box>
      </Box>
    );
  }

  const links = branchLinksData[branch];

  return (
    <Card
      sx={{
        maxWidth: 800,
        mx: "auto",
        mt: 4,
        p: 2,
        borderRadius: 2,
        backdropFilter: "blur(7px)",
        background: "rgba(255, 255, 255, 0.2)",
        boxShadow: 3,
        color: "#000",
      }}
    >
      <CardHeader
        title={`${branch} Resources`}
        sx={{ textAlign: "center", pb: 0, color: "#000" }}
        titleTypographyProps={{ sx: { fontSize: "2rem", fontWeight: "bold" } }}
      />
      <CardContent>
        <List>
          {links.map((link, index) => (
            <ListItem
              key={index}
              sx={{
                mb: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", fontSize: "1.2rem" }}
              >
                {link.title}
              </Typography>
              <Typography variant="body2" sx={{ color: "#1976d2" }}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none", color: "#1976d2" }}
                >
                  {link.url}
                </a>
              </Typography>
            </ListItem>
          ))}
        </List>
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            variant="contained"
            onClick={() => navigate(-1)}
            sx={{ fontWeight: "bold", fontSize: "1rem" }}
          >
            Back
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default BranchLinksPage;
