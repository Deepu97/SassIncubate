import React from "react";
import StartupCard from '../Startups/startupCard/StartupCard'
import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Chip,
  Avatar,
  Divider,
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
const startupData = [
  {
    id: 1,
    title: "Manish ",
    img:"data:image/png;base64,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",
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
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRA6RSgVdCpGCkBD8bLS_INpEDNXlM-70rncQ&s'",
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
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKABc8UwBzQJbkhlBdppfoqbM1iZC23PFladaA1DQE0LyojCStKUUs0nA&s",
    address:"India",
    programs: [
      "Robotics",
      "Life Science",
      "IIT-K SIIC demo",
      "SEED Fund Program"
    ],
    categories: ["Hardware", "Retail"]
  },
    {
    id: 4,
    title: "TechX Pvt Ltd",
    
    img:"data:image/jpeg;base64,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",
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



const Investors = () => {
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
        //  fontFamily: {"Roboto","Helvetica","Arial",sans-serif},
          mb: 4,
          color: theme.palette.text.primary,
          // textAlign: "center",
          textTransform: "uppercase",
          // letterSpacing: "1px",
        }}
      >
        Our Investor Portfolio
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
        {startupData.map((item) => (
          <StartupCard key={item.id} data={item} />
        ))}
      </Box>
    </Box>
  );
};

export default Investors;