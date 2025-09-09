
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import ThemeControls from "../ThemesControl/Config";

export default function IconPositionTabs({tabData}) {
    const { useStyles } = ThemeControls;
  const classes = useStyles();
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const CurrentComponent = tabData[value].component;

  return (
    <div className={classes.Tabs}>
      <Tabs value={value} onChange={handleChange} aria-label="icon position tabs example">
        {tabData.map((tab, index) => (
          <Tab
            key={index}
            icon={tab.icon}
            iconPosition="start"
            label={tab.label}
          />
        ))}
      </Tabs>
      <CurrentComponent />
    </div>
  );
}
