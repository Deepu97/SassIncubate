// // components/CountersGrid.js
// import React from 'react';
// import { Grid, Card, CardContent, Typography, Box, Link } from '@mui/material';
// import { counters } from './CardJson';


// const formatNumber = (num) => {
//   return num.toLocaleString();
// };

// const CardGrid = () => {
//   return (
//     <Grid container spacing={2} alignItems="center" style={{ marginTop: "1rem" }}>
//       {counters.map((item) => (
//         <Grid item xs={6} md={2} lg={10} key={item.id}>
//           <Card elevation={2} 
//             sx={{
//               width: 200,
//               height: 150,
//               borderRadius: '12px',
//               border: '1px solid #e0e0e0',
//               display: 'flex',
//               flexDirection: 'column',
//               justifyContent: 'center',
//               alignItems: 'center',
//               background: 'white',
//               boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
//               transition: 'all 0.3s ease',
//               '&:hover': {
//                 boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
//               }
//             }}>
//             {/* <Link href={item.link} underline="none" color="text.primary">
//               <CardContent sx={{ textAlign: 'center' }}>
//                 <Box>
//                   <i className={`fa ${item.icon} fa-2x text-primary`} />
//                 </Box>
//                 <Typography variant="h5" component="h2">
//                   {formatNumber(item.count)}
//                 </Typography>
//                 <Typography variant="body2">{item.title}</Typography>
//               </CardConten
//               t>
//             </Link> */}
//              <CardContent sx={{ textAlign: 'center', p: 2 }}>
//         <Typography
//           variant="subtitle1"
//           sx={{
//             color: '#666',
//             fontWeight: 500,
//             mb: 2,
//             textTransform: 'uppercase',
//             letterSpacing: '0.5px'
//           }}
//         >
//           {item.title}
//         </Typography>
        
//         <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center' }}>
//           <Typography
//             variant="h3"
//             component="span"
//             sx={{
//               fontWeight: 700,
//               color: '#1976d2',
//               lineHeight: 1
//             }}
//           >
//             {item.count}
//           </Typography>
         
//         </Box>
//       </CardContent>
//           </Card>
//         </Grid>
//       ))}
//     </Grid>
//   );
// };

// export default CardGrid;
import React from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
 import { counters } from './CardJson';
const formatNumber = (num) => {
  return num.toLocaleString();
};

// Modern color palette
const cardColors = [
  { primary: '#1976d2', secondary: '#bbdefb' }, // Blue
  { primary: '#388e3c', secondary: '#c8e6c9' }, // Green
  { primary: '#d32f2f', secondary: '#ffcdd2' }, // Red
  { primary: '#7b1fa2', secondary: '#e1bee7' }, // Purple
  { primary: '#ffa000', secondary: '#ffe0b2' }, // Amber
  { primary: '#00796b', secondary: '#b2dfdb' }, // Teal
];

const CardGrid = () => {
  return (
    <Grid container spacing={2} sx={{ p: 2,ml:5, justifyContent: 'center' }}>
      {counters.map((item, index) => (
        <Grid item xs={7} sm={6} md={4} lg={6} key={item.id}>
          <Card 
            elevation={0}
            sx={{
              width: '100%',
              maxWidth: 280,
              height: 180,
              borderRadius: '16px',
              background: `linear-gradient(135deg, ${cardColors[index % cardColors.length].primary} 0%, ${cardColors[index % cardColors.length].secondary} 100%)`,
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              position: 'relative',
              overflow: 'hidden',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              },
              '&::before': {
                content: '""',
                position: 'absolute',
                top: -50,
                right: -50,
                width: 100,
                height: 100,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.15)',
              }
            }}
          >
            <CardContent sx={{ 
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              p: 3,
              color: 'white',
              position: 'relative',
              zIndex: 1
            }}>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 600,
                  mb: 1,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  opacity: 0.9,
                  fontSize: '0.9rem'
                }}
              >
                {item.title}
              </Typography>
              
              <Box>
                <Typography
                  variant="h2"
                  component="div"
                  sx={{
                    fontWeight: 800,
                    lineHeight: 1,
                    fontSize: '3rem',
                    textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}
                >
                  {formatNumber(item.count)}
                </Typography>
              </Box>

              <Box sx={{ 
                alignSelf: 'flex-end',
                mt: 2,
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '12px',
                px: 1.5,
                py: 0.5,
                backdropFilter: 'blur(4px)'
              }}>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 600,
                    letterSpacing: '0.5px'
                  }}
                >
                  View Details
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default CardGrid;
