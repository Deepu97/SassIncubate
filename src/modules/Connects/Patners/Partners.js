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
const partnerData = [
  {
    id: 1,
    title: "Manish ",
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA-ukz2bUivX40eWKXS6_uGDvDdTKUa7tpaw&s",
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
    img:"data:image/png;base64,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",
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
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf9UCBtO1xeRnNJ6hhcIE0dXGEszNg_vDwQQ&s",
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
    
    img:"data:image/png;base64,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",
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



const Partners = () => {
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
        
        sx={{
            fontSize: "1.5rem",
          fontWeight: 500,
          lineHeight: "1.334",
  letterSpacing: "0em",
  fontWeight: 700,
          mb: 4,
          color: theme.palette.text.primary,
          // textAlign: "center",
          textTransform: "uppercase",
         
        }}
      >
        Our Partners Portfolio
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
        { partnerData.map((item) => (
          <StartupCard key={item.id} data={item} />
        ))}
      </Box>
    </Box>
  );
};

export default Partners;