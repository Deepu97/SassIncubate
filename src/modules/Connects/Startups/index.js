import React from "react";
import StartupCard from '../Startups/startupCard/StartupCard'
import {
  Box,
  Card,
  CardMedia,
  CardContent,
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
const startupData = [
  {
    id: 1,
    title: "SINE startup 1",
    img:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAkFBMVEUKEyLx8fIAAAD7+/z19fb4+PkGESEAABgADh/9/f4AAAkAABMAABAAABYACx3v8PHk5ebIyctkZmoAAAzc3d6Vl5oIEB1KTVKBg4a7vL6vsLKjpKdqbHAAAAUTGSR1d3snKzMgJS6Jio07PkRgYmc0Nz6QkpZISlBzdXnV1dcnKjNaXWMbHyk7PUTDw8Xf4OGvfTvCAAAEk0lEQVR4nO3afXeaMBQG8BICEhF02vrSVdeu7brObvv+325EhNyLqT3aeUhynt8fO5b1bMQE8twLV1cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfGvV9Apcmfoi+T+Gyhku1XPd9EpdU3idRcl/2fRoXJF5lJK8DXqfiJomiKPka7BAHLyrS1Mug71O5jFRMotpEpH2fzEWI22Q/wuQ2yHWaP6mooaYBbvzZfBwRm6zvE/rvxBdJBii/BLdO18uYTmEUhxZtdJjhkuewoo24lp0RBhZt6jDTmcSQok0TZriAok06nJCpMx8nw1CijQkz1QB/ks+hRJvRndko4htxQ366CyLaZBsTZuSrSHWN2BgHEW1omEneyqvyl5nEIKLNkIQZ9W22O2LurPFy2PcJflZ5T2bsTz1jdFZj37s2KQ0z47y+6rK52TGqaOP3lsHunNN8f7Rzd+31DD9psDBDobsf3SHjhcfRxnRmquVImzMs5fjctWFTxVLoe5PrmWOXWxDRJtuQW+Zrd55otPG1a8O2vYfuthdAtKFhhkSXwQd/74/ywTpHw207luNz7D4WZubNdVZs1bbYf6YdVA+7NvYwk47Gcjxqtr986nG0Kez7nVjJSK7Mj/5Gm3Q2adeoNO2Y0Z2um9TPZvurog35tZlP0cYeZrJ5PR7ZXpaDF0+jTW4PM83Nk9xaebTJ7f+ce7KyPWsaZsT3prZX381B2gyf+xJtup2Z2uA36SM+Niu3fDBHvYk2LKzsOjMaq/ZJZe9htKGPmZrOTEV8pY8uyEML8YfMuA9dG94PJWGm8/zQHm1ePaiG2d3xqQ0zgj3j1oNfexpt3inexergCamn0YY2YEhnpg4znGore9rOiSZrt9cpmw6zJWy6T4B338Cm3Uj8iTYfhJnOCD2MNqyZTcNMbBlgNRb/og0LMw+2MMORaHPvRbRhD5XsYaazTu3RRrkabd4NM/Y1uvse7NHG1QdSrDNTNtdSuTATKyf1n+b31KIZSyfa9DWIY+xhhrZ+5V+hP0rzVdChOB9tBot3XrIon5vxJI/raueP79bPza9K+uoXe2VjURz+F/3iLReWn8X+JqI3B7FSVVprtg/++h5/UuXcuzZ0AtQjz5b1JrJbkWlxXaTtkc62MHg0l6xz0Safko2iexHVHSi5q/YzoW9B2S7Gye7WTi9lNXUq2mRvpH4/vBHqF6AVe4Smo7jaHoyB1pbyzaVokxbHG/TiVq340eqCtKxDVj0XTl2JrCw8fK2yKvwLPiNpbinnaafDuUKRnpx5+NJKZ90llx22uIutOvY19Yy/ODM/Z4Gl/FmUU2tUoxWEWp5zH8xJcE9+O7ZGNdPSPrNjRrp0pCnukrY6TDbnlQblZr8MXK0Qs303RrWl4alm3+plIF19N6PuqJHS8GR1kajcfb9GP+Ilfe7TZTo5yJWba1TTnW1aGp4uf4qjsXsbhVEsbFnsFFW+c680pMTyrM3eSMulu2t0J//sCkudKpoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKAn/wB2GjnsJPDbhQAAAABJRU5ErkJggg==",
    address:"Delhi",
    programs: [
      "ICONN NINJA : NEC business challenge",
      "Test Incubation Program",
      "IIT-K SIIC demo",
      "SEED Fund Program"
    ],
    categories: ["Hardware", "Retail"]
  },
    {
    id: 2,
    title: "SINE Tech pvt Ltd",
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShpScE7WspUFBb6RqhssY6KpOJGAArUjWYWg&s",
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
    title: "TechNinza pvt Ltd",
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN8X_CPFA-MFTuqGuUWu9WJa4M5nzTg3zMAQ&s",
    address:"Gurugram",
    programs: [
      "ICONN NINJA : NEC business challenge",
      "Test Incubation Program",
      "IIT-K SIIC demo",
      "SEED Fund Program"
    ],
    categories: ["Hardware", "Retail"]
  },
    {
    id: 4,
    title: "TechX Pvt Ltd",
    
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIsbJ3wPJFQRNnQ6nYns8NGBoTmV5W06b82g&s",
    address:"Noida",
    programs: [
      "ICONN NINJA : NEC business challenge",
      "Test Incubation Program",
      "IIT-K SIIC demo",
      "SEED Fund Program"
    ],
    categories: ["Hardware", "Retail"]
  },
   {
    id: 5,
    title: "SINE startup 1",
    img:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAkFBMVEUKEyLx8fIAAAD7+/z19fb4+PkGESEAABgADh/9/f4AAAkAABMAABAAABYACx3v8PHk5ebIyctkZmoAAAzc3d6Vl5oIEB1KTVKBg4a7vL6vsLKjpKdqbHAAAAUTGSR1d3snKzMgJS6Jio07PkRgYmc0Nz6QkpZISlBzdXnV1dcnKjNaXWMbHyk7PUTDw8Xf4OGvfTvCAAAEk0lEQVR4nO3afXeaMBQG8BICEhF02vrSVdeu7brObvv+325EhNyLqT3aeUhynt8fO5b1bMQE8twLV1cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfGvV9Apcmfoi+T+Gyhku1XPd9EpdU3idRcl/2fRoXJF5lJK8DXqfiJomiKPka7BAHLyrS1Mug71O5jFRMotpEpH2fzEWI22Q/wuQ2yHWaP6mooaYBbvzZfBwRm6zvE/rvxBdJBii/BLdO18uYTmEUhxZtdJjhkuewoo24lp0RBhZt6jDTmcSQok0TZriAok06nJCpMx8nw1CijQkz1QB/ks+hRJvRndko4htxQ366CyLaZBsTZuSrSHWN2BgHEW1omEneyqvyl5nEIKLNkIQZ9W22O2LurPFy2PcJflZ5T2bsTz1jdFZj37s2KQ0z47y+6rK52TGqaOP3lsHunNN8f7Rzd+31DD9psDBDobsf3SHjhcfRxnRmquVImzMs5fjctWFTxVLoe5PrmWOXWxDRJtuQW+Zrd55otPG1a8O2vYfuthdAtKFhhkSXwQd/74/ywTpHw207luNz7D4WZubNdVZs1bbYf6YdVA+7NvYwk47Gcjxqtr986nG0Kez7nVjJSK7Mj/5Gm3Q2adeoNO2Y0Z2um9TPZvurog35tZlP0cYeZrJ5PR7ZXpaDF0+jTW4PM83Nk9xaebTJ7f+ce7KyPWsaZsT3prZX381B2gyf+xJtup2Z2uA36SM+Niu3fDBHvYk2LKzsOjMaq/ZJZe9htKGPmZrOTEV8pY8uyEML8YfMuA9dG94PJWGm8/zQHm1ePaiG2d3xqQ0zgj3j1oNfexpt3inexergCamn0YY2YEhnpg4znGore9rOiSZrt9cpmw6zJWy6T4B338Cm3Uj8iTYfhJnOCD2MNqyZTcNMbBlgNRb/og0LMw+2MMORaHPvRbRhD5XsYaazTu3RRrkabd4NM/Y1uvse7NHG1QdSrDNTNtdSuTATKyf1n+b31KIZSyfa9DWIY+xhhrZ+5V+hP0rzVdChOB9tBot3XrIon5vxJI/raueP79bPza9K+uoXe2VjURz+F/3iLReWn8X+JqI3B7FSVVprtg/++h5/UuXcuzZ0AtQjz5b1JrJbkWlxXaTtkc62MHg0l6xz0Safko2iexHVHSi5q/YzoW9B2S7Gye7WTi9lNXUq2mRvpH4/vBHqF6AVe4Smo7jaHoyB1pbyzaVokxbHG/TiVq340eqCtKxDVj0XTl2JrCw8fK2yKvwLPiNpbinnaafDuUKRnpx5+NJKZ90llx22uIutOvY19Yy/ODM/Z4Gl/FmUU2tUoxWEWp5zH8xJcE9+O7ZGNdPSPrNjRrp0pCnukrY6TDbnlQblZr8MXK0Qs303RrWl4alm3+plIF19N6PuqJHS8GR1kajcfb9GP+Ilfe7TZTo5yJWba1TTnW1aGp4uf4qjsXsbhVEsbFnsFFW+c680pMTyrM3eSMulu2t0J//sCkudKpoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKAn/wB2GjnsJPDbhQAAAABJRU5ErkJggg==",
    address:"Delhi",
    programs: [
      "ICONN NINJA : NEC business challenge",
      "Test Incubation Program",
      "IIT-K SIIC demo",
      "SEED Fund Program"
    ],
    categories: ["Hardware", "Retail"]
  },
    {
    id: 6,
    title: "SINE Tech pvt Ltd",
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShpScE7WspUFBb6RqhssY6KpOJGAArUjWYWg&s",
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
    id: 7,
    title: "TechNinza pvt Ltd",
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN8X_CPFA-MFTuqGuUWu9WJa4M5nzTg3zMAQ&s",
    address:"Gurugram",
    programs: [
      "ICONN NINJA : NEC business challenge",
      "Test Incubation Program",
      "IIT-K SIIC demo",
      "SEED Fund Program"
    ],
    categories: ["Hardware", "Retail"]
  },
    {
    id: 8,
    title: "TechX Pvt Ltd",
    
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIsbJ3wPJFQRNnQ6nYns8NGBoTmV5W06b82g&s",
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



const Startups = () => {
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
          // textAlign: "center",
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
        {startupData.map((item) => (
          <StartupCard key={item.id} data={item} />
        ))}
      </Box>
    </Box>
  );
};

export default Startups;