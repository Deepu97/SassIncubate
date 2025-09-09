// import React from 'react';
// import { emphasize } from '@mui/system';
// import { ThemeProvider,withStyles } from '@mui/styles';
// import Breadcrumbs from '@mui/material/Breadcrumbs';
// import Chip from '@mui/material/Chip';
// // import HomeIcon from '@material-ui/icons/Home';
// import { ReactComponent as HomeIcon } from '../images/svgicon/home.svg';
// import { MdKeyboardArrowRight } from "react-icons/md";
// import ThemeControls from "./AllThemesControl";
// import {useLocation} from 'react-router-dom';

// import { useNavigate } from 'react-router-dom';

// const StyledBreadcrumb = withStyles((theme) => ({
//   root: {
    
//     backgroundColor:'transparent',
//     // backgroundColor: theme.palette.grey[100],
//     height: theme.spacing(0),
//     color: theme.palette.grey[800],
//     fontWeight: theme.typography.fontWeightRegular,
//     '&:hover, &:focus': {
//       backgroundColor: theme.palette.grey[300],
//     },
//     '&:active': {
//       boxShadow: theme.shadows[1],
//       backgroundColor: emphasize(theme.palette.grey[300], 0.12),
//     },
//   },

// }))(Chip);


// export default function BreadcrumbsGrp() {
//   const {useStyles} = ThemeControls;
//   const classes = useStyles();
//   const path = useLocation();
//   let pathString = String(path.pathname);
//   var _tmpArray = pathString.replace(/([A-Z])/g, ' $1').split(" ");
//   // //console.log(_tmpArray);
//   var  _pathString = _tmpArray.join(" ");
//   // //console.log(_pathString);
//   let arr = _pathString.split('/');
//   // //console.log(arr);

//   let arry = pathString.split('/');
//   let _link=arry.join(','+'/');
//   let _arry = _link.split(',');


//   let navigate = useNavigate()
//   const [open, setOpen] = React.useState();
//   const [forec, setForce] = React.useState(0);
  

//   React.useEffect(()=>{
//     if(open>=0){
//       let path = ""
//       for (let i = 0; i <= open; i++) {
//         path = path+_arry[i];
//         //console.log(path);
//       }
//       navigate(path);
//     }else{
//       setOpen(0)
//     }
// },[forec])

// function capitalizeFirstLetter(str) {
//   // Check if the input is a non-empty string
//   if (typeof str !== 'string' || str.length === 0) {
//     return str;
//   }

//   // Capitalize the first letter and concatenate with the rest of the string
//   return str.charAt(0).toUpperCase() + str.slice(1);
// }

//   return (
   
//     <ThemeProvider>
//       <Breadcrumbs
//        aria-label="breadcrumb"
//         className={classes.breadCrmb}
//         // separator={<NavigateNextIcon fontSize="small" />}
//         // separator=">"
//         separator={<MdKeyboardArrowRight/>}
//         >
//             {arr.map((item,index)=>{
//               let homeIcon = null;
//               // console.log(item)
//               const StringItem = capitalizeFirstLetter(item)
//               if(item!==" " && item!=="  "){
//                 if(item==="" && index===0){
//                   homeIcon = <StyledBreadcrumb  label="Home"/>
//                 }
//                 return(
//                 <div key={index} className={classes.Brdcrb}>
//                   {/* <h1>{item}</h1> */}
                  
//                   <StyledBreadcrumb
//                     component="a"
//                     label={String(StringItem)}
//                     icon={homeIcon}
//                     // href={item}
//                     // onClick={//console.log('\nbutton cliked '+ item)}
//                     // onClick= {handleClick(),setOpen(index) }
//                     onClick={()=>{setOpen(index);setForce(forec+1)}}
//                   />
//                   </div>
//                 )
//               }
//               return null;
//             })}
//       </Breadcrumbs>
//     </ThemeProvider>
   
//   );
// }

import React from 'react';
import { Breadcrumbs, Link, Typography } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import { useLocation, useNavigate } from 'react-router-dom';
import ThemeControls from "./ThemesControl/Config";

const BreadcrumbsGrp = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {useStyles} = ThemeControls;
  const classes = useStyles();
  
  // Split the pathname into an array of paths
  const pathnames = location.pathname.split('/').filter((x) => x);

  const handleClick = (event, index) => {
    event.preventDefault();
    const pathTo = `/${pathnames.slice(0, index + 1).join('/')}`;
    navigate(pathTo);
  };

  return (
   <div className={classes.breadcrumbs}>
     <Breadcrumbs aria-label="breadcrumb" separator="›">
      <Link
        underline="hover"
        color="inherit"
        to="/"
        onClick={() => navigate('/')}
        sx={{ display: 'flex', alignItems: 'center' }}
      >
        <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
        Home
      </Link>
      {pathnames.map((value, index) => {
        const isLast = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
    console.log(to)
        return isLast ?(
          <Typography key={to} className='last-li'>
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </Typography>
        ) : (
          <Link
            underline="hover"
            color="inherit"
            href={to}
            onClick={(event) => handleClick(event, index)}
            key={to}
          >
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </Link>
        );
      })}
    </Breadcrumbs>
   </div>
  );
};

export default BreadcrumbsGrp;
