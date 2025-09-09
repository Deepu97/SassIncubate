import React, { useState, useEffect } from "react";
import { Grid, Card, CardContent, Typography, CardMedia } from '@mui/material';
import './style.css';
import { useNavigate } from 'react-router-dom';
const Cards = ({ cardJson }) => {
  const colors = ['#e85a91', '#60c5a6', '#5097f8', '#d48be4', '#eb7f34', '#7ebce2'];
  const [key, setKey] = useState(0);  // Initializing with 0
  
  
  // This effect will increment the key based on the index of the card
  useEffect(() => {
    setKey((key + 1) % colors.length);  // Cycles through the color array
  }, [key]);

  const navigate = useNavigate();
      function handleClick(link) {
          if (link && link !== '') {
              navigate(link);
          }
      }

  return (
    <Grid container spacing={3} className="cards">
      {cardJson.filter(card => card.active).map((card, index) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={index} onClick={() => card.active&&handleClick(card.path)}>
          <Card>
          <div className="actonbtn2" 
               style={{background: colors[index % colors.length], 
                       boxShadow: `${colors[index % colors.length]}7d 0px 20px 25px -5px, ${colors[index % colors.length]}7d 0px 10px 10px -5px`}}>
            {card.icon}
          </div>
            {/* <CardMedia
              component="img"
              height="140"
              image={card.img}  // Ensure img is properly passed
              alt={card.title}
            /> */}
            <CardContent>
              <Typography variant="h6">{card.title}</Typography>
              <Typography variant="body2" color="textSecondary">
                {card.text}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Cards;
