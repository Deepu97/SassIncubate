import React from "react";
import StartupCard from '../Startups/startupCard/StartupCard'
import {
  Box,
  Card,
  Typography,
  Chip,
  useTheme,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

const StyledCard = styled(Card)(({ theme }) => ({
  maxWidth: 345,
  borderRadius: 12,
  boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
  },
}));

const ProgramChip = styled(Chip)(({ theme }) => ({
  margin: theme.spacing(0.5),
  fontSize: "0.7rem",
  backgroundColor: theme.palette.primary.light,
  color: theme.palette.primary.contrastText,
}));

const CategoryChip = styled(Chip)(({ theme }) => ({
  margin: theme.spacing(0.5),
  fontSize: "0.7rem",
  backgroundColor: theme.palette.secondary.light,
  color: theme.palette.secondary.contrastText,
}));
const mentorData = [
  {
    id: 1,
    title: "Manish ",
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREs8DC9cnWQfPYwCjL-cIruQMFVw01-bA7SA&s",
    address:"India",
    programs: [
      "Drone",
      "Education and Skilling ",
      "Energy",
      "SEED Fund Program"
    ],
    categories: ["Hardware", "Retail"]
  },
    {
    id: 2,
    title: "Vivek",
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR50WHOkYBb-EXtY7cZJIg7pfgSlduczfhZA&s",
    address:"Maharashtra",
    programs: [
      "ICONN NINJA : NEC business challenge",
      "Test Incubation Program",
      "IIT-K SIIC demo",
      "SEED Fund Program"
    ],
    categories: ["Hardware", "Retail"]
  },
    {
    id: 3,
    title: "Manik P",
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-S6_W0chawkcnzigbYr3LPR7mFJaTE6KmEA&s",
    address:"India",
    programs: [
      "Robotics",
      "Life Science"
    ],
    categories: ["Hardware", "Retail"]
  },
    {
    id: 4,
    title: "TechX Pvt Ltd",
    
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2JXav0mJAw1eaLIAzzC4m8RaN2snZspJyew&s",
    address:"Noida",
    programs: [
      "ICONN NINJA : NEC business challenge",
      "Test Incubation Program",
      "IIT-K SIIC demo",
      "SEED Fund Program"
    ],
    categories: ["Hardware", "Retail"]
  },
];



const Mentors = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        p: 4,
        // background: theme.palette.background.default,
        minHeight: "100vh",
      }}
    >
      <Typography
        variant="h4"
        component="h1"
        sx={{
           fontSize: "1.5rem",
          fontWeight: 500,
          lineHeight: "1.334",
  letterSpacing: "0em",
  fontWeight: 700,
          mb: 4,
          color: theme.palette.text.primary,
         
          textTransform: "uppercase",
         
        }}
      >
        Our Startup Portfolio
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 3,
          maxWidth: "1400px",
          mx: "auto",
        }}
      >
        { mentorData.map((item) => (
          <StartupCard key={item.id} data={item} />
        ))}
      </Box>
    </Box>
  );
};

export default Mentors;