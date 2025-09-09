import React, { useState } from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Collapse from "@mui/material/Collapse";
import { MdKeyboardArrowRight, MdOutlineKeyboardArrowDown } from "react-icons/md";
import ThemeControls from "../ThemesControl/Config";
import { hasChildren } from "./utils";
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

export default function MenuRender(_obj) {

  let MenuObj = _obj.menuJson;

  return MenuObj.menus.map((obj, key) => {
    let _thiJson = MenuObj.menus[key];
    return <MenuTitle key={key} MenuItems={_thiJson} sideMenuOpen={_obj.sideMenuOpen} />;
  });
}


//***********************/

const MenuItem = ({ item, index, sideMenuOpen }) => {
  const Component = hasChildren(item) ? MultiLevel : SingleLevel;
  return <Component item={item} index={index} sideMenuOpen={sideMenuOpen} />;
};


//***********************/

const MenuTitle = ({ MenuItems, sideMenuOpen }) => {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  let navigate = useNavigate();

  const handleClickChild = () => {
    navigate(MenuItems.path);
  };

  if (!MenuItems) {
    return <></>;
  }

  return (
    <>
    {MenuItems.MenuTitle&&<div className="title">
     <h5>{MenuItems.MenuTitle}</h5>
    </div>}
      <div className='itemList'>
        {MenuItems.item.map((child, index) => (
          <MenuItem
            className='itemList'
            key={index}
            item={child}
            onClick={handleClickChild}
            sideMenuOpen={sideMenuOpen} // Pass the sideMenuOpen prop here
          />
        ))}
      </div>
    </>
  );
};


//***********************/

const SingleLevel = ({ item, index, sideMenuOpen }) => {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  //console.log(index);
  //console.log(item);

  let navigate = useNavigate();
  const location = useLocation();

  //handle click . ...
  const handleClick = () => {
    navigate(item.path);
    sideMenuOpen();
  };

  return (
    <ListItem button onClick={handleClick} className={
      ((index === undefined))
        &&
        (String(location.pathname).match(String(item.path))) ?
        'activeMenu' :
        ''} >
      <ListItemIcon>{item.icon}</ListItemIcon>
      <ListItemText primary={item.title} />
    </ListItem>
  );
};

//***********************/

const MultiLevel = ({ item, index, sideMenuOpen }) => {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  const { items: children } = item;
  const [open,setOpen]=useState(false)

  //routing-stateT
  let navigate = useNavigate();
  const location = useLocation();///location---> current path.

  //onclick
  const handleClick = () => {
    // sideMenuOpen()
    setOpen(!open)
    // navigate(item.path);
  };

  return (
    <React.Fragment >
      <ListItem button onClick={handleClick} className={(String(location.pathname).match(String(item.path)))?'activeMenu' :''}>
        <ListItemIcon>{item.icon}</ListItemIcon>
        <ListItemText primary={item.title} />
        {/* {open ? <ExpandLessIcon /> : <ExpandMoreIcon />} */}
        {/* {item.path !== location.pathname ? <ExpandLessIcon /> : <ExpandMoreIcon />} */}
        {open? <MdOutlineKeyboardArrowDown /> : <MdKeyboardArrowRight />}
      </ListItem>
      <Collapse in={open} timeout="auto" unmountOnExit >
        <List component="div" disablePadding >
          {children.map((child, index) => (
            <MenuItem key={index} item={child} index={index} sideMenuOpen={sideMenuOpen} />
          ))}
        </List>
      </Collapse>
    </React.Fragment>
  );
};


