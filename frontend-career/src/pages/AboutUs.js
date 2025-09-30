import React from "react";
import {
  Container,
  Grid,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Card,
  CardMedia,
  Box,
  Divider,
} from "@mui/material";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const faqData = [
  {
    question: "What is Career Navigator?",
    answer:
      "Career Navigator is a comprehensive platform that provides personalized career guidance, educational insights, and college recommendations tailored for students in Maharashtra.",
  },
  {
    question: "How does Career Navigator work?",
    answer:
      "Our system analyzes your academic scores, skill assessments, and extracurricular activities, then uses advanced AI to generate career advice and college recommendations.",
  },
  {
    question: "Can I update my profile information?",
    answer:
      "Yes, you can update your profile and certificate images at any time using the Update Profile section.",
  },
  {
    question: "How are college recommendations provided?",
    answer:
      "Based on your chosen career category and our data, we provide a curated list of top colleges in Maharashtra along with guidance for admission.",
  },
  {
    question: "Is the advice personalized?",
    answer:
      "Absolutely. We tailor our guidance to your unique academic background, skills, and interests, ensuring you receive the best recommendations.",
  },
];

function AboutUs() {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h3" align="center" gutterBottom>
        About Career Navigator
      </Typography>
      <Typography variant="h6" align="center" color="textSecondary" paragraph>
        Career Navigator empowers students with personalized career guidance, educational insights, and college recommendations. Our mission is to help you unlock your potential and shape a successful future.
      </Typography>
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={6}>
          <Card>
            <CardMedia
              component="img"
              image="/images/career.jpg"
              alt="About Career Navigator"
              sx={{ height: "100%", objectFit: "cover" }}
            />
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h5" gutterBottom>
            Our Vision
          </Typography>
          <Typography variant="body1" color="textSecondary" paragraph>
            We believe every student deserves personalized guidance to navigate the ever-changing world of education and careers. Our unique approach combines data-driven insights with expert advice, ensuring you have the best tools to choose the right career path.
          </Typography>
          <Typography variant="body1" color="textSecondary" paragraph>
            With continuous updates and support, Career Navigator is your reliable partner in academic and professional growth.
          </Typography>
        </Grid>
      </Grid>
      <Box sx={{ mt: 6 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Frequently Asked Questions
        </Typography>
        {faqData.map((item, index) => (
          <Accordion key={index} sx={{ mb: 1 }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle1">{item.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
            <Divider sx={{bgcolor: "black", height: 2, mb: 1 }} />
              <Typography variant="body2" color="textSecondary">
                {item.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Container>
  );
}

export default AboutUs;
