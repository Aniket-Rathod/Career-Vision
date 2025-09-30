import React from "react";
import { Box, Card, CardContent, CardHeader, Grid, Typography, Button } from "@mui/material";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function ViewProfile() {
  const { user } = useSelector((state) => state.user);
  const navigate = useNavigate();

  if (!user) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h6" align="center">
          No user data available.
        </Typography>
      </Box>
    );
  }

  return (
    <Card
      sx={{
        maxWidth: 800,
        mx: "auto",
        mt: 4,
        p: 3,
        borderRadius: 3,
        backdropFilter: "blur(7px)",
        background: "linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.1))",
        boxShadow: 5,
        color: "#000",
      }}
    >
      <CardHeader
        title="Student Profile"
        sx={{ textAlign: "center", pb: 1, color: "#000" }}
        titleTypographyProps={{
          sx: { fontSize: "2.5rem", fontWeight: "bold", textShadow: "1px 1px 2px rgba(0,0,0,0.2)" },
        }}
      />
      <CardContent>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Typography variant="body1" sx={{ fontSize: "1.2rem", fontWeight: "bold", textShadow: "1px 1px 2px rgba(0,0,0,0.1)" }}>
              First Name : {user?.firstname}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="body1" sx={{ fontSize: "1.2rem", fontWeight: "bold", textShadow: "1px 1px 2px rgba(0,0,0,0.1)" }}>
              Last Name : {user?.lastname}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="body1" sx={{ fontSize: "1.2rem", fontWeight: "bold", textShadow: "1px 1px 2px rgba(0,0,0,0.1)" }}>
              Email : {user?.email}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="body1" sx={{ fontSize: "1.2rem", fontWeight: "bold", textShadow: "1px 1px 2px rgba(0,0,0,0.1)" }}>
              Mobile : {user?.mobile}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="body1" sx={{ fontSize: "1.2rem", fontWeight: "bold", textShadow: "1px 1px 2px rgba(0,0,0,0.1)" }}>
              Extra Curricular Activities : {user?.extraCurricularActivities || "Not Provided"}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="body1" sx={{ fontSize: "1.2rem", fontWeight: "bold", textShadow: "1px 1px 2px rgba(0,0,0,0.1)" }}>
              10th Certificate : {user?.certificate10 || "Not Provided"}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="body1" sx={{ fontSize: "1.2rem", fontWeight: "bold", textShadow: "1px 1px 2px rgba(0,0,0,0.1)" }}>
              12th Certificate : {user?.certificate12 || "Not Provided"}
            </Typography>
          </Grid>
        </Grid>
        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Button
            variant="contained"
            color="primary"
            sx={{ fontSize: "1.2rem", fontWeight: "bold", px: 4 }}
            onClick={() => navigate("/update-profile")}
          >
            Update Profile
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default ViewProfile;
