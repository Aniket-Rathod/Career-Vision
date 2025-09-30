import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  List,
  ListItem,
  TextField,
  Typography,
} from "@mui/material";
import { Link, useLocation, useNavigate } from "react-router-dom";
import collegesData from "../utils/collegesData";

function CollegeRecommendations() {
  const location = useLocation();
  const navigate = useNavigate();
  const { category, branch } = location.state || {};
  const selectedCategory = category;
  // const selectedCategory = location.state?.category;
  const report = location.state?.report;
  const [locationFilter, setLocationFilter] = React.useState("");

  if (!selectedCategory || !collegesData[selectedCategory]) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h6" align="center">
          No valid category selected.
        </Typography>
        <Box sx={{ mt: 2, textAlign: "center" }}>
          <Button variant="contained" onClick={() => navigate(-1)}>
            Go Back
          </Button>
        </Box>
      </Box>
    );
  }

  const allColleges = collegesData[selectedCategory];

  const filteredColleges = locationFilter
    ? allColleges.filter((college) =>
        college.location.toLowerCase().includes(locationFilter.toLowerCase())
      )
    : allColleges;

  const shuffled = filteredColleges.sort(() => 0.5 - Math.random());
  const count = Math.floor(Math.random() * 3) + 10;
  const finalList = shuffled.slice(0, count);

  const showBranchLinksButton = selectedCategory === "Engineering";

  const handleNext = () => {
    if (showBranchLinksButton) {
      navigate("/branch-links", { state: { branch: branch } });
    }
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
        title="College Recommendations"
        sx={{
          textAlign: "center",
          bgcolor: "#e0f7fa",
          borderRadius: 2,
          boxShadow: 3,
        }}
        titleTypographyProps={{ sx: { fontSize: "2rem", fontWeight: "bold" } }}
      />
      <CardContent>
        <Box sx={{ mb: 2 }}>
          <TextField
            label="Filter by Location"
            variant="outlined"
            fullWidth
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            sx={{ bgcolor: "#ffffff" }}
          />
        </Box>
        <Typography
          variant="h6"
          align="center"
          gutterBottom
          sx={{ fontSize: "1.5rem", fontWeight: "bold" }}
        >
          Recommended Colleges for {selectedCategory}
        </Typography>
        <List>
          {finalList.map((college, index) => (
            Object.hasOwn(college, "href") ?
            (  <a
              href={college.href}
              target="_blank"
              rel="noopener noreferrer"
              kay={index}
              style={{ textDecoration: "none", width: "100%" }}
            ><FinalList college={college} index={index} /></a>)
            :
            (<FinalList key={index} college={college} index={index} />)
          ))}
        </List>
        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Button variant="contained" onClick={() => navigate(-1)}>
            Back to Summary
          </Button>
        </Box>

        {showBranchLinksButton && (
          <Box sx={{ mt: 4, textAlign: "center" }}>
            <Button
              variant="outlined"
              color="secondary"
              onClick={handleNext}
              sx={{ mt: 2, fontWeight: "bold", fontSize: "1rem" }}
            >
              View Branch Resources
            </Button>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

const FinalList = ({college, index}) =>{
  return (
    <ListItem
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <Card
                sx={{
                  width: "100%",
                  p: 1,
                  bgcolor: "#ffffff",
                  boxShadow: 3,
                  borderRadius: 2,
                }}
              >
                <Typography variant="body1">
                  {index + 1}. {college.name} ({college.location})
                </Typography>
              </Card>
            </ListItem>
  )
}

export default CollegeRecommendations;
