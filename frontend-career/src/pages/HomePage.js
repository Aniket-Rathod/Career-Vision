import React, { useState } from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Link,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import SchoolIcon from "@mui/icons-material/School";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";

const iconData = [
  {
    icon: WorkIcon,
    title: "Career Guidance",
    description: "Personalized advice based on your profile.",
    href: "https://pragatiprakashan.co.in/blog/career-options-after-12th",
  },
  {
    icon: SchoolIcon,
    title: "Educational Insights",
    description: "Latest trends and academic requirements.",
    href: "https://explodingtopics.com/blog/education-trends",
  },
  {
    icon: TrendingUpIcon,
    title: "Growth Opportunities",
    description: "Identify growth sectors in specific field.",
    href: "https://www.indeed.com/career-advice/career-development/opportunities-for-growth",
  },
  {
    icon: AssessmentIcon,
    title: "Performance Analysis",
    description: "Comprehensive evaluation of student skills.",
    href: "https://www.educationadvanced.com/blog/14-tips-to-improve-schools-and-overall-student-performance",
  },
  {
    icon: SupportAgentIcon,
    title: "Informative Associations",
    description: "Career Navigators from industry experts.",
    href: "https://www.mathematica.org/news/understanding-career-navigators-and-how-to-support-their-success",
  },
  {
    icon: ThumbUpIcon,
    title: "Success Stories",
    description: "Inspiring stories from successful professionals.",
    href: "https://graminshiksha.org.in/success-stories/",
  },
];

function HomePage() {
  const [showAll, setShowAll] = useState(false);

  const handleToggle = () => {
    setShowAll((prev) => !prev);
  };

  const cardsToShow = showAll ? iconData : iconData.slice(0, 3);

  return (
    <Container sx={{ py: 4 }}>
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{ fontWeight: "bold", color: "#000" }}
        >
          Welcome to Career Navigator
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: "bold", color: "#333" }}>
          Your one-stop solution for personalized career guidance and educational
          insights. Explore your potential and navigate your future with confidence.
        </Typography>
      </Box>

      <Grid container spacing={2} justifyContent="center">
        {cardsToShow.map((card, index) =>
          card.href ? (
            <CardHref card={card} key={index} />
          ) : (
            <CardNHref card={card} key={index} />
          )
        )}
      </Grid>

      <Box sx={{ textAlign: "center", my: 2 }}>
        <Button
          variant="outlined"
          onClick={handleToggle}
          sx={{ fontWeight: "bold", fontSize: "1rem" }}
        >
          {showAll ? "Show Less" : "Show More"}
        </Button>
      </Box>

      <Box sx={{ mt: 6, p: 4, bgcolor: "#e3f2fd", borderRadius: 2 }}>
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{ fontWeight: "bold", fontSize: "1rem" }}
        >
          How We Work
        </Typography>
        <Typography
          variant="body1"
          align="center"
          sx={{ fontWeight: "bold", fontSize: "1rem" }}
        >
          At Career Navigator, we blend data-driven insights with expert guidance to
          help you find the perfect career path. Our process starts with understanding
          your academic background and skills, then we match your profile with market
          trends and success stories. Finally, we provide personalized recommendations
          along with comprehensive guidance for admission and growth. Explore our
          platform and unlock your future today!
        </Typography>
      </Box>
    </Container>
  );
}

const CardNHref = ({ card }) => {
  const Icon = card.icon;
  return (
    <Grid item xs={12} sm={4}>
      <Card
        sx={{
          textAlign: "center",
          p: 2,
          bgcolor: "#ffffff",
          boxShadow: 3,
          borderRadius: 2,
        }}
      >
        <CardContent>
          <Icon sx={{ fontSize: 40, color: "#1976d2" }} />
          <Typography
            variant="h6"
            sx={{ mt: 1, fontWeight: "bold", color: "#000" }}
          >
            {card.title}
          </Typography>
          <Typography
            variant="body2"
            sx={{ fontWeight: "bold", color: "#333" }}
          >
            {card.description}
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  );
};

const CardHref = ({ card }) => {
  const Icon = card.icon;
  return (
    <Grid item xs={12} sm={4}>
      <Link href={card.href} target="_blank" underline="none">
        <Card
          sx={{
            textAlign: "center",
            p: 2,
            bgcolor: "#ffffff",
            boxShadow: 3,
            borderRadius: 2,
            cursor: "pointer",
            transition: "0.3s",
            "&:hover": { boxShadow: 6 },
          }}
        >
          <CardContent>
            <Icon sx={{ fontSize: 40, color: "#1976d2" }} />
            <Typography
              variant="h6"
              sx={{ mt: 1, fontWeight: "bold", color: "#000" }}
            >
              {card.title}
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontWeight: "bold", color: "#333" }}
            >
              {card.description}
            </Typography>
          </CardContent>
        </Card>
      </Link>
    </Grid>
  );
};

export default HomePage;
