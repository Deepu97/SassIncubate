import React from "react";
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
  Button,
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
  backgroundColor:"#f2375a",
  color: theme.palette.secondary.contrastText,
}));
export default function StartupCard({data}){
   const theme = useTheme();
    const navigate = useNavigate();
        const handleClick = () => {
        navigate("/receiver", { state: data });
      };
  return(
    <>
    
          <StyledCard>
          <CardMedia
            component="img"
            height="180"
            image={data.img}
            alt={data.title}
            sx={{
              objectFit: "cover",
              borderTopLeftRadius: "12px",
              borderTopRightRadius: "12px",
            }}
          />
          <CardContent
            sx={{
              background: "linear-gradient(to bottom, #ffffff, #f9f9f9)",
              paddingBottom: "16px !important",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                mb: 1,
              }}
            >
              <Avatar
                src={data.img}
                sx={{
                  width: 40,
                  height: 40,
                  mr: 1.5,
                  border: `2px solid ${theme.palette.primary.main}`,
                }}
              />
              <Typography
               
                sx={{
                  fontSize: "18px",
                  fontWeight: 500,
                  color: theme.palette.text.primary,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {data.title}
              </Typography>
            </Box>
    
            <Divider sx={{ my: 1.5 }} />
    
            <Box sx={{ mb: 1.5 }}>
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: theme.palette.text.secondary, mb: 1 }}
              >
                Programs:
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap" }}>
                {data.programs.slice(0, 2).map((program, index) => (
                  <ProgramChip
                    key={index}
                    label={program}
                    size="small"
                    variant="outlined"
                  />
                ))}
                {data.programs.length > 2 && (
                  <ProgramChip
                    label={`+${data.programs.length - 2}`}
                    size="small"
                    variant="outlined"
                  />
                )}
              </Box>
            </Box>
    
            <Box>
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: theme.palette.text.secondary, mb: 1 }}
              >
                Categories:
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap" }}>
                {data.categories.map((category, index) => (
                  <CategoryChip onClick={handleClick}
                    key={index}
                    label={category}
                    size="small"
                    variant="outlined"
                  />
                ))}
              </Box>
              
            </Box>
            <Box sx={{ mt: 2, textAlign: "center" }}>
              <Button
                variant="contained"
                
                onClick={handleClick}
                sx={{
                  textTransform: "none",
                  padding: "8px 16px",
                  fontSize: "0.875rem",
                  backgroundColor:"black",
                }}
              >
                Connects Now
              </Button>
            </Box>
          </CardContent>
        </StyledCard>
    
    
    </>
  )
}