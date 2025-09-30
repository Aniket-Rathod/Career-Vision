import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  CircularProgress,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { Bar, Pie } from "react-chartjs-2";
import { useSelector } from "react-redux";
import api from "../utils/axios";
import toast from "react-hot-toast";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { useNavigate } from "react-router-dom";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function CareerPath() {
  const { token, user } = useSelector((state) => state.user);
  console.log("user extra ", user.extraCurricularActivities);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    tenthMarks: "",
    twelfthMarks: "",
    tenthEnglish: "",
    tenthScienceTech: "",
    tenthMathematics: "",
    tenthSocialScience: "",
    twelfthEnglish: "",
    twelfthPhysics: "",
    twelfthChemistry: "",
    twelfthMathematics: "",
    //logicalScore: "",
    //quantitativeScore: "",
    //opennessScore: "",
    //emotionalStabilityScore: "",
    extraCurricularActivities: user?.extraCurricularActivities || "",
  });
  const [loading, setLoading] = useState(false);
  const [responseData, setResponseData] = useState(null);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      extraCurricularActivities: user?.extraCurricularActivities || "",
    }));
  }, [user]);

  const handleChange = (e) => {
    // if (e.target.name === "extraCurricularActivities") return;
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const requiredFields = [
      "tenthMarks",
      "twelfthMarks",
      "tenthEnglish",
      "tenthScienceTech",
      "tenthMathematics",
      "tenthSocialScience",
      "twelfthEnglish",
      "twelfthPhysics",
      "twelfthChemistry",
      "twelfthMathematics",
     // "logicalScore",
     // "quantitativeScore",
     // "opennessScore",
     // "emotionalStabilityScore",
      "extraCurricularActivities",
    ];
    for (let field of requiredFields) {
      if (!formData[field]) {
        toast.error("Please fill all required fields before proceeding.");
        return;
      }
    }

    setLoading(true);
    try {
      const res = await api.post("/api/career-advice", formData, {
        headers: { Authorization: token },
      });
      setResponseData(res.data.data);
    } catch (error) {
      console.error("Error getting career advice", error);
      toast.error("Failed to get career advice. Please try again.");
    }
    setLoading(false);
  };

  const chartOptions = {
    maintainAspectRatio: false,
    plugins: { legend: { position: "bottom" } },
    scales: { y: { beginAtZero: true } },
  };

  return (
    <Card
      sx={{
        maxWidth: 800,
        mx: "auto",
        mt: 4,
        p: 2,
        mb: 4,
        borderRadius: 2,
        backdropFilter: "blur(7px)",
        background: "rgba(255, 255, 255, 0.2)",
        boxShadow: 3,
        color: "#000",
        "& .MuiInputLabel-root": {
          color: "#000",
          fontSize: "1rem",
          fontWeight: "bold",
        },
        "& .MuiOutlinedInput-root": {
          color: "#000",
          fontSize: "1rem",
          fontWeight: "bold",
          "& fieldset": {
            borderColor: "#000",
          },
          "&:hover fieldset": {
            borderColor: "#000",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#000",
          },
        },
      }}
    >
      <CardHeader
        title="Find Your Career Path"
        sx={{ textAlign: "center", pb: 0 }}
        titleTypographyProps={{ sx: { fontSize: "2rem", fontWeight: "bold" } }}
      />
      <CardContent>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2 }}>
          <Grid container spacing={2}>
            {/* Overall Marks */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="10th Percentage"
                name="tenthMarks"
                value={formData.tenthMarks}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="12th Percentage"
                name="twelfthMarks"
                value={formData.twelfthMarks}
                onChange={handleChange}
                required
              />
            </Grid>
            {/* 10th Subject Scores */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="10th English"
                name="tenthEnglish"
                value={formData.tenthEnglish}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="10th Science & Tech"
                name="tenthScienceTech"
                value={formData.tenthScienceTech}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="10th Mathematics"
                name="tenthMathematics"
                value={formData.tenthMathematics}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="10th Social Science"
                name="tenthSocialScience"
                value={formData.tenthSocialScience}
                onChange={handleChange}
                required
              />
            </Grid>
            {/* 12th Subject Scores */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="12th English"
                name="twelfthEnglish"
                value={formData.twelfthEnglish}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="12th Physics"
                name="twelfthPhysics"
                value={formData.twelfthPhysics}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="12th Chemistry"
                name="twelfthChemistry"
                value={formData.twelfthChemistry}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="12th Mathematics"
                name="twelfthMathematics"
                value={formData.twelfthMathematics}
                onChange={handleChange}
                required
              />
            </Grid>
            {/* Skill Scores */}
            {/*<Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Logical Score [0-100]"
                name="logicalScore"
                value={formData.logicalScore}
                onChange={handleChange}
                required
                inputProps={{ min: 100, max: 900 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Quantitative Score [0-100]"
                name="quantitativeScore"
                value={formData.quantitativeScore}
                onChange={handleChange}
                required
                inputProps={{ min: 100, max: 900 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Openness Score [0-100]"
                name="opennessScore"
                value={formData.opennessScore}
                onChange={handleChange}
                required
                inputProps={{ min: 100, max: 900 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Emotional Stability Score [0-100]"
                name="emotionalStabilityScore"
                value={formData.emotionalStabilityScore}
                onChange={handleChange}
                required
                inputProps={{ min: 100, max: 900 }}
              />
            </Grid>*/}
            {/* Extra Curricular Activities */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                type="text"
                label="Extra Curricular Activities"
                name="extraCurricularActivities"
                value={formData?.extraCurricularActivities}
                // inputProps={{ readOnly: true }}
                onChange={handleChange}
                placeholder="Enter your extra curricular activities"
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                variant="contained"
                color="primary"
                type="submit"
                fullWidth
                disabled={loading}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Advise Path"
                )}
              </Button>
            </Grid>
          </Grid>
        </Box>

        {responseData && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h5" align="center" gutterBottom>
              Recommended Careers
            </Typography>
            <ul>
              {responseData.recommendedCareers.map((career, index) => (
                <li key={index}>{career}</li>
              ))}
            </ul>

            <Typography variant="h6" align="center" gutterBottom>
              Career Justifications
            </Typography>
            <Box
              sx={{ mb: 2, p: 1, border: "1px solid #ccc", borderRadius: 1 }}
            >
              {responseData.careerJustifications &&
                Object.entries(responseData.careerJustifications).map(
                  ([career, justification]) => (
                    <Typography key={career} variant="body1" sx={{ mb: 1 }}>
                      <strong>{career}:</strong> {justification}
                    </Typography>
                  )
                )}
            </Box>

            <Typography variant="h6" align="center" gutterBottom>
              Interest Poll
            </Typography>
            <ul>
              {Object.entries(responseData.poll).map(([career, votes]) => (
                <li key={career}>
                  {career}: {votes}%
                </li>
              ))}
            </ul>
            <Box
              sx={{ display: "flex", justifyContent: "space-around", mt: 4 }}
            >
              <Box sx={{ width: 250, height: 250 }}>
                <Typography variant="subtitle1" align="center">
                  Bar Chart
                </Typography>
                <Bar
                  data={responseData.chartsData.bar}
                  options={chartOptions}
                />
              </Box>
              <Box sx={{ width: 250, height: 250 }}>
                <Typography variant="subtitle1" align="center">
                  Pie Chart
                </Typography>
                <Pie
                  data={responseData.chartsData.pie}
                  options={chartOptions}
                />
              </Box>
            </Box>

            {/* Summary Button */}
            <Box sx={{ mt: 4, textAlign: "center" }}>
              <Button
                variant="outlined"
                color="secondary"
                onClick={() =>
                  navigate("/summary", { state: { report: responseData } })
                }
              >
                Summary
              </Button>
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default CareerPath;
