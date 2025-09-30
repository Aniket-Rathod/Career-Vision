import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  FormControlLabel,
  RadioGroup,
  Radio,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { Bar, Pie } from "react-chartjs-2";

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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const barOptions = {
  maintainAspectRatio: false,
  plugins: { legend: { position: "bottom" } },
  scales: { y: { beginAtZero: true } },
};

const pieOptions = {
  maintainAspectRatio: false,
  plugins: { legend: { position: "bottom" } },
};

function SummaryPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const report = location.state?.report;

  const [selectedCareer, setSelectedCareer] = useState(
    report?.recommendedCareers && report.recommendedCareers.length > 0
      ? report.recommendedCareers[0]
      : ""
  );

  if (!report) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h6" align="center">
          No report data available. Please go back and generate a career advice.
        </Typography>
        <Box sx={{ mt: 2, textAlign: "center" }}>
          <Button variant="contained" onClick={() => navigate(-1)}>
            Go Back
          </Button>
        </Box>
      </Box>
    );
  }

  const handleCareerChange = (event) => {
    setSelectedCareer(event.target.value);
  };

  const handleNext = () => {
    if (!selectedCareer) {
      alert("Please select a career category");
      return;
    }

    // const category = selectedCareer.toLowerCase().includes("engineering")
    //   ? "Engineering"
    //   : selectedCareer;
    // navigate("/college-recommendations", { state: { category: category } });

    let stateToPass = {};
    if (selectedCareer.toLowerCase().includes("engineering")) {
      const branchMatch = selectedCareer.match(/Engineering\s*-\s*\[([^\]]+)\]/);
      stateToPass = { category: "Engineering", branch: branchMatch ? branchMatch[1] : null };
    } else {
      stateToPass = { category: selectedCareer };
    }
    navigate("/college-recommendations", { state: stateToPass });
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
        backdropFilter: "blur(12px)",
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
        title="Career Report Summary"
        sx={{ textAlign: "center", pb: 0 }}
        titleTypographyProps={{ sx: { fontSize: "2rem", fontWeight: "bold" } }}
      />
      <CardContent>
        <Typography variant="h6" align="center" gutterBottom>
          Recommended Careers
        </Typography>
        <ul>
          {report.recommendedCareers.map((career, index) => (
            <li key={index}>
              <Typography variant="body1">{career}</Typography>
            </li>
          ))}
        </ul>

        <Typography
          variant="h6"
          align="center"
          gutterBottom
          sx={{ fontWeight: "bold", fontSize: "2rem" }}
        >
          Career Justifications
        </Typography>
        {report.careerJustifications && (
          <Box sx={{ mb: 2, p: 1, border: "1px solid #ccc", borderRadius: 1 }}>
            {Object.entries(report.careerJustifications).map(
              ([career, justification]) => (
                <Typography key={career} variant="body1" sx={{ mb: 1 }}>
                  <strong>{career}:</strong> {justification}
                </Typography>
              )
            )}
          </Box>
        )}

        <Typography variant="h6" align="center" gutterBottom>
          Interest Poll
        </Typography>
        <ul>
          {Object.entries(report.poll).map(([career, votes]) => (
            <li key={career}>
              <Typography variant="body1">
                {career}: {votes}%
              </Typography>
            </li>
          ))}
        </ul>

        <Box sx={{ display: "flex", justifyContent: "space-around", mt: 4 }}>
          <Box sx={{ width: 250, height: 250 }}>
            <Typography variant="subtitle1" align="center">
              Bar Chart
            </Typography>
            <Bar data={report.chartsData.bar} options={barOptions} />
          </Box>
          <Box sx={{ width: 250, height: 250 }}>
            <Typography variant="subtitle1" align="center">
              Pie Chart
            </Typography>
            <Pie data={report.chartsData.pie} options={pieOptions} />
          </Box>
        </Box>

        {/* Radio group based on recommended careers from the report */}
        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Typography variant="h6" gutterBottom>
            Select a Career Category for College Recommendations
          </Typography>
          <RadioGroup row value={selectedCareer} onChange={handleCareerChange}>
            {report.recommendedCareers.map((career) => (
              <FormControlLabel
                key={career}
                value={career}
                control={<Radio />}
                label={career}
              />
            ))}
          </RadioGroup>
          <Button
            variant="outlined"
            color="secondary"
            onClick={handleNext}
            sx={{ mt: 2, fontWeight: "bold", fontSize: "1rem" }}
          >
            College Recommendations
          </Button>
        </Box>

        <Box sx={{ mt: 4, p: 2, backgroundColor: "#e0f7fa", borderRadius: 2 }}>
          <Typography variant="h6" align="center" gutterBottom>
            Admission Document Guidance
          </Typography>
          <Typography variant="body1">
            For admission in Maharashtra State Colleges, ensure you have the
            following documents ready:
          </Typography>
          <ul>
            <li>10th Marksheet</li>
            <li>12th Marksheet</li>
            <li>Transfer Certificate</li>
            <li>Identity Proof (Aadhaar/PAN/Passport)</li>
            <li>Passport-size Photographs</li>
            <li>Age, Nationality and Domicile Certificate</li>
            <li>Caste Certificate</li>
            <li>Caste Validity Certificate</li>         
            <li>Non-Criminal Certificate</li>
            <li>Income Certificate</li>
          </ul>
        </Box>

        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Button variant="contained" onClick={() => navigate(-1)}>
            Back to Career Advice
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default SummaryPage;
