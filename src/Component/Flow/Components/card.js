import React from 'react';
import {Typography, Box, Grid } from '@mui/material';
import { ArrowUpward, ArrowDownward } from '@mui/icons-material';
import ThemeControls from "../../ThemesControl/Config";
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import MapsUgcSharpIcon from '@mui/icons-material/MapsUgcSharp';
const getIcon = (iconName) => {
  switch (iconName) {
    case "arrow_upward":
      return <ArrowUpward color="success" />;
    case "arrow_downward":
      return <ArrowDownward color="error" />;
      case "user":
        return <PersonAddAltIcon color="gray"/>
         case "message":
        return <MapsUgcSharpIcon color="black"/>
    default:
      return null;
  }
};
const backgroundStyles = [
  "linear-gradient(135deg, #fceabb, #f8b500)",      // yellow-orange
  "linear-gradient(135deg, #cfd9df, #e2ebf0)",      // gray-blue
  "linear-gradient(135deg, #d4fc79, #96e6a1)",      // green
  "linear-gradient(135deg, #84fab0, #8fd3f4)",      // teal-blue
  "linear-gradient(135deg, #ffecd2, #fcb69f)",      // peach
  "linear-gradient(135deg, #c2e9fb, #a1c4fd)",      // sky-blue
];

const DynamicCard = ({ config ,index}) => {
    const { useStyles } = ThemeControls;
    const classes = useStyles();
     const bg = backgroundStyles[index % backgroundStyles.length];
  return (
    <div className={classes.cards} style={{backgroundImage: bg}}>
       <h6 className='title'>{config.title}</h6>
          <h4 className='value'>{config.value}</h4>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {getIcon(config.icon)}
          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
            {config.change}
          </Typography>
        </Box>
    </div>
  );
};

const DashboardCard = ({cardConfigs}) => {
  return (
   <>
    <Grid container spacing={2}>
      {cardConfigs.map((config, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <DynamicCard config={config} index={index} />
        </Grid>
      ))}
    </Grid>
   </>
  );
};

export default DashboardCard;
