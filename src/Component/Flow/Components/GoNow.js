import React from 'react';
import ThemeControls from "../../ThemesControl/Config";
import WelCome from '../../../images/card/welCard.png'

const WelComeCard = () => {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
    return (
      <div className={classes.GoNow}>
       <img src={WelCome} />
      </div>
    );
  };
  
  export default WelComeCard;
