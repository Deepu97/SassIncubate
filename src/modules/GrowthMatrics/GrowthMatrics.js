// import React, { useState } from 'react';
// import RadialChartJS from './GraphMatrics';
// import {
//   Box,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableRow,
//   Card,
//   CardContent,
//   Button,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Grid,
//   Divider,
//   Chip,
//   Paper,
//   useTheme,
//   styled
// } from '@mui/material';
// import { Add } from '@mui/icons-material';

// // Styled components for better customization
// const StyledCard = styled(Card)(({ theme }) => ({
//   borderRadius: '12px',
//   boxShadow: theme.shadows[4],
//   transition: 'transform 0.3s, box-shadow 0.3s',
//   '&:hover': {
//     transform: 'translateY(-2px)',
//     boxShadow: theme.shadows[8]
//   }
// }));

// const MetricTable = styled(Table)(({ theme }) => ({
//   '& .MuiTableCell-root': {
//     borderBottom: `1px solid ${theme.palette.divider}`,
//     padding: theme.spacing(1.5)
//   },
//   '& .MuiTableCell-head': {
//     backgroundColor: theme.palette.primary.light,
//     color: theme.palette.primary.contrastText,
//     fontWeight: 600
//   }
// }));
//   const getCurrentDate = () => {
//   const now = new Date();
//   const options = { year: 'numeric', month: 'long' };
//   return now.toLocaleDateString('en-US', options);
// };
// const getPreviousMonth = () => {
//   const now = new Date();
//   now.setMonth(now.getMonth() - 1);
//   const options = { year: 'numeric', month: 'long' };
//   return now.toLocaleDateString('en-US', options);
// };

// const DataDashboard = () => {
//   const theme = useTheme();
//   const [open, setOpen] = useState(false);
//   const [formData, setFormData] = useState({
//     mr: '0',
//     mau: '0',
//     revenueExtraction: '',
//     receptionRate: '',
//     number: '',
//     claimRate: '',
//     vehicle: '',
//     periviousDate: getPreviousMonth(),
//   });

//   const [dashboardData, setDashboardData] = useState({
//     date: getCurrentDate(),
//     previousMonth:getPreviousMonth(),
//     properties: {
//       mr: '0',
//       mau: '0',
//       revenueExtraction: '0',
//       receptionRate: '',
//       number: '',
//       claimRate: '',
//       vehicle: ''
//     },
//     programSpecifics: [
//       'Business Growth',
//       '122',
//       '(Valenty from 2)',
//       'MNA program'
//     ]
//   },

// );

//   const handleOpen = () => setOpen(true);
//   const handleClose = () => setOpen(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setDashboardData(prev => ({
//       ...prev,
//       properties: {
//         ...prev.properties,
//         date:`${formData.periviousDate}`,
//         mr: `${formData.mr}%`,
//         mau: formData.mau,
//         revenueExtraction: `${formData.revenueExtraction}%`,
//         receptionRate: `${formData.receptionRate}%`,
//         number: formData.number,
//         claimRate: `${formData.claimRate}%`,
//         vehicle: `USD ${formData.vehicle}`
//       }
//     }));
//     console.log('Submitted Data:', formData);
//     console.log('Updated Dashboard Data:', dashboardData);
//     setFormData({
//       mr: '',
//       mau: '',
//       revenueExtraction: '',
//       receptionRate: '',
//       number: '',
//       claimRate: '',
//       vehicle: ''
//     });
//     handleClose();
//   };

//   return (
//     <Box sx={{ 
      
      
//       minHeight: '100vh'
//     }}>
//       <Paper elevation={0} sx={{ 
         
//         borderRadius: '16px',
//         background: 'white',
//         boxShadow: '0 8px 32px rgba(31, 38, 135, 0.05)'
//       }}>
//         {/* Header Section */}
//         <Box sx={{ 
//           display: 'flex', 
//           justifyContent: 'space-between', 
//           alignItems: 'center', 
//           mb: 4,
//           background: 'linear-gradient(to right, #3f51b5, #2196f3)',
//           p: 2,
//           borderRadius: '12px',
//           color: 'white'
//         }}>
//           <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
//             {dashboardData.date}
//           </Typography>
//           <Button 
//             variant="contained" 
//             startIcon={<Add />}
//             onClick={handleOpen}
//             sx={{ 
//               backgroundColor: 'white',
//                 color: theme.palette.primary.main,
//               fontWeight: 600,
//               '&:hover': {
//                 backgroundColor: 'rgba(255,255,255,0.9)'
//               }
//             }}
//           >
//             Add Data
//           </Button>
//         </Box>

//         <Typography variant="h6" component="h2" sx={{ 
//           mb: 3, 
//           color: theme.palette.text.secondary,
//           fontStyle: 'italic',
//           display: 'flex',
//           alignItems: 'center'
//         }}>
//           <Box component="span" sx={{ 
//             display: 'inline-block', 
//             width: '8px', 
//             height: '8px', 
//             bgcolor: theme.palette.secondary.main,
//             borderRadius: '50%',
//             mr: 1
//           }} />
//           {dashboardData.previousMonth}
//         </Typography>

//         {/* Metrics Card */}
//         <StyledCard sx={{ mb: 4 }}>
//           <CardContent>
//             <Typography variant="subtitle1" component="h3" sx={{ 
//               mb: 3, 
//               fontWeight: 'bold',
//               color: theme.palette.primary.main,
//               display: 'flex',
//               alignItems: 'center'
//             }}>
//               <Box component="span" sx={{ 
//                 width: '4px', 
//                 height: '20px', 
//                 bgcolor: theme.palette.primary.main,
//                 mr: 1.5,
//                 borderRadius: '2px'
//               }} />
//               Properties (in %)
//             </Typography>
            
//             <MetricTable size="small">
//               <TableBody>
//                 <TableRow>
//                   <TableCell>MR (n·x)</TableCell>
//                   <TableCell>MAU</TableCell>
//                   <TableCell>Revenue Extraction (n·x)</TableCell>
//                 </TableRow>
//                 <TableRow sx={{ '& .MuiTableCell-root': { color: theme.palette.success.dark } }}>
//                   <TableCell>{dashboardData.properties.mr}</TableCell>
//                   <TableCell>{dashboardData.properties.mau}</TableCell>
//                   <TableCell>{dashboardData.properties.revenueExtraction}</TableCell>
//                 </TableRow>
//                 <TableRow>
//                   <TableCell>Reception rate (n·x)</TableCell>
//                   <TableCell>Number</TableCell>
//                   <TableCell>Claim rate (n·x)</TableCell>
//                 </TableRow>
//                 <TableRow sx={{ '& .MuiTableCell-root': { color: theme.palette.info.dark } }}>
//                   <TableCell>{dashboardData.properties.receptionRate}</TableCell>
//                   <TableCell>{dashboardData.properties.number}</TableCell>
//                   <TableCell>{dashboardData.properties.claimRate}</TableCell>
//                 </TableRow>
//                 <TableRow>
//                   <TableCell>vehicle (n·USD)</TableCell>
//                   <TableCell></TableCell>
//                   <TableCell></TableCell>
//                 </TableRow>
//                 <TableRow sx={{ '& .MuiTableCell-root': { color: theme.palette.warning.dark } }}>
//                   <TableCell>{dashboardData.properties.vehicle}</TableCell>
//                   <TableCell></TableCell>
//                   <TableCell></TableCell>
//                 </TableRow>
//               </TableBody>
//             </MetricTable>
//           </CardContent>
//         </StyledCard>

//         <Divider sx={{ 
//           my: 4, 
//           borderColor: theme.palette.divider,
//           borderBottomWidth: '2px'
//         }} />

//         {/* Program Specifics Card */}
//         <StyledCard>
//           <CardContent>
//             <Typography variant="subtitle1" component="h3" sx={{ 
//               mb: 2, 
//               fontWeight: 'bold',
//               color: theme.palette.primary.main
//             }}>
//               Program Specifics
//             </Typography>
//             <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
//               {dashboardData.programSpecifics.map((item, index) => (
//                 <Chip 
//                   key={index} 
//                   label={item} 
//                   variant="outlined" 
//                   sx={{ 
//                     borderRadius: '8px',
//                     borderColor: theme.palette.grey[300],
//                     backgroundColor: index % 2 === 0 ? 
//                       theme.palette.primary.light : 
//                       theme.palette.secondary.light,
//                     color: theme.palette.getContrastText(
//                       index % 2 === 0 ? 
//                         theme.palette.primary.light : 
//                         theme.palette.secondary.light
//                     )
//                   }} 
//                 />
//               ))}
//             </Box>
//           </CardContent>
//         </StyledCard>

//         {/* Add Data Dialog */}
//         <Dialog 
//           open={open} 
//           onClose={handleClose} 
//           maxWidth="sm" 
//           fullWidth
//           PaperProps={{
//             sx: {
//               borderRadius: '16px',
//               background: 'linear-gradient(to bottom right, #f5f7fa, #ffffff)'
//             }
//           }}
//         >
//           <DialogTitle sx={{ 
//             background: 'linear-gradient(to right, #3f51b5, #2196f3)',
//             color: 'white',
//             fontWeight: 600
//           }}>
//             Add New Properties Data
//           </DialogTitle>
//           <form onSubmit={handleSubmit}>
//             <DialogContent sx={{ pt: 3 }}>
//               <Grid container spacing={3}>
//                 <Grid item xs={6}>
//                   <TextField
//                     fullWidth
//                     label="MR (%)"
//                     name="mr"
//                     value={formData.mr}
//                     onChange={handleChange}
//                     type="number"
//                     required
//                     variant="outlined"
//                     InputProps={{
//                       sx: { borderRadius: '8px' }
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={6}>
//                   <TextField
//                     fullWidth
//                     label="MAU"
//                     name="mau"
//                     value={formData.mau}
//                     onChange={handleChange}
//                     required
//                     variant="outlined"
//                     InputProps={{
//                       sx: { borderRadius: '8px' }
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={6}>
//                   <TextField
//                     fullWidth
//                     label="Revenue Extraction (%)"
//                     name="revenueExtraction"
//                     value={formData.revenueExtraction}
//                     onChange={handleChange}
//                     type="number"
//                     required
//                     variant="outlined"
//                     InputProps={{
//                       sx: { borderRadius: '8px' }
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={6}>
//                   <TextField
//                     fullWidth
//                     label="Reception Rate (%)"
//                     name="receptionRate"
//                     value={formData.receptionRate}
//                     onChange={handleChange}
//                     type="number"
//                     required
//                     variant="outlined"
//                     InputProps={{
//                       sx: { borderRadius: '8px' }
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={6}>
//                   <TextField
//                     fullWidth
//                     label="Number"
//                     name="number"
//                     value={formData.number}
//                     onChange={handleChange}
//                     required
//                     variant="outlined"
//                     InputProps={{
//                       sx: { borderRadius: '8px' }
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={6}>
//                   <TextField
//                     fullWidth
//                     label="Claim Rate (%)"
//                     name="claimRate"
//                     value={formData.claimRate}
//                     onChange={handleChange}
//                     type="number"
//                     required
//                     variant="outlined"
//                     InputProps={{
//                       sx: { borderRadius: '8px' }
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={12}>
//                   <TextField
//                     fullWidth
//                     label="Vehicle (USD)"
//                     name="vehicle"
//                     value={formData.vehicle}
//                     onChange={handleChange}
//                     type="number"
//                     required
//                     variant="outlined"
//                     InputProps={{
//                       sx: { borderRadius: '8px' }
//                     }}
//                   />
//                 </Grid>
//               </Grid>
//             </DialogContent>
//             <DialogActions sx={{ p: 3 }}>
//               <Button 
//                 onClick={handleClose} 
//                 sx={{
//                   color: theme.palette.text.secondary,
//                   '&:hover': {
//                     backgroundColor: 'rgba(0,0,0,0.04)'
//                   }
//                 }}
//               >
//                 Cancel
//               </Button>
//               <Button 
//                 type="submit" 
//                 variant="contained"
//                 sx={{
//                   borderRadius: '8px',
//                   px: 3,
//                   py: 1,
//                   fontWeight: 600,
//                   background: 'linear-gradient(to right, #3f51b5, #2196f3)'
//                 }}
//               >
//                 Submit
//               </Button>
//             </DialogActions>
//           </form>
//         </Dialog>
//       </Paper>
//      <Box sx={{width:100,display: 'flex',gap:15,mt:4}}>
      
//                     <RadialChartJS value={parseInt(dashboardData.properties.mr)} name="Monthly Revenue" color="green" />
//                       <RadialChartJS value={parseInt(dashboardData.properties.mau)} name="Monthly active user" color="red" />
//                       <RadialChartJS value={parseInt(dashboardData.properties.revenueExtraction)} name="Monthly active user" color="red" />
//         </Box>

//     </Box>
//   );
// };

// export default DataDashboard;
import React, { useState } from 'react';
import RadialChartJS from './GraphMatrics';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Card,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Divider,
  Chip,
  Paper,
  useTheme,
  styled
} from '@mui/material';
import { Add } from '@mui/icons-material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';


// Styled components for better customization
const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: '12px',
  boxShadow: theme.shadows[4],
  transition: 'transform 0.3s, box-shadow 0.3s',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: theme.shadows[8]
  }
}));

const MetricTable = styled(Table)(({ theme }) => ({
  '& .MuiTableCell-root': {
    borderBottom: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(1.5)
  },
  '& .MuiTableCell-head': {
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.primary.contrastText,
    fontWeight: 600
  }
}));

const getCurrentDate = () => {
  const now = new Date();
  const options = { year: 'numeric', month: 'long' };
  return now.toLocaleDateString('en-US', options);
};

const getPreviousMonth = () => {
  const now = new Date();
  now.setMonth(now.getMonth() - 1);
  const options = { year: 'numeric', month: 'long' };
  return now.toLocaleDateString('en-US', options);
};

const DataDashboard = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    mr: '0',
    mau: '0',
    revenueExtraction: '',
    receptionRate: '',
    number: '',
    claimRate: '',
    vehicle: '',
    periviousDate: getPreviousMonth(),
  });

  const [dashboardData, setDashboardData] = useState([
    {
      date: getCurrentDate(),
      previousMonth: getPreviousMonth(),
      properties: {
        mr: '0',
        mau: '0',
        revenueExtraction: '0',
        receptionRate: '',
        number: '',
        claimRate: '',
        vehicle: ''
      },
      programSpecifics: [
        'Business Growth',
        '122',
        '(Valenty from 2)',
        'MNA program'
      ]
    },
    {
      date: "July",
      previousMonth: "June",
      properties: {
        mr: '12',
        mau: '5',
        revenueExtraction: '15',
        receptionRate: '',
        number: '',
        claimRate: '',
        vehicle: ''
      },
      programSpecifics: [
        'Business Growth',
        '122',
        '(Valenty from 2)',
        'MNA program'
      ]
    },
  ]);

  const [activeIndex, setActiveIndex] = useState(0); // Track which dashboard item is active

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedData = [...dashboardData];
    updatedData[activeIndex] = {
      ...updatedData[activeIndex],
      properties: {
        ...updatedData[activeIndex].properties,
        mr: `${formData.mr}%`,
        mau: formData.mau,
        revenueExtraction: `${formData.revenueExtraction}%`,
        receptionRate: `${formData.receptionRate}%`,
        number: formData.number,
        claimRate: `${formData.claimRate}%`,
        vehicle: `USD ${formData.vehicle}`
      }
    };
    
    setDashboardData(updatedData);
    setFormData({
      mr: '',
      mau: '',
      revenueExtraction: '',
      receptionRate: '',
      number: '',
      claimRate: '',
      vehicle: ''
    });
    handleClose();
  };

  const handleDashboardChange = (index) => {
    setActiveIndex(index);
  };
  //prepare chart Data 
   const prepareChartData = () => {
    return dashboardData.map(item => ({
      name: item.date,
      mr: parseInt(item.properties.mr) || 0,
      mau: parseInt(item.properties.mau) || 0,
      revenueExtraction: parseInt(item.properties.revenueExtraction) || 0,
      receptionRate: parseInt(item.properties.receptionRate) || 0,
      claimRate: parseInt(item.properties.claimRate) || 0,
    }));
  };

  const chartData = prepareChartData();
  //error handle resize
  const handleResizeObserverError = () => {
  const originalError = console.error;
  console.error = (...args) => {
    if (/ResizeObserver/.test(args[0])) {
      return;
    }
    originalError.apply(console, args);
  };
};

// Call it before your component renders
handleResizeObserverError();

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Paper elevation={0} sx={{ 
        borderRadius: '16px',
        background: 'white',
        boxShadow: '0 8px 32px rgba(31, 38, 135, 0.05)'
      }}>
        {/* Dashboard Selector */}
        <Box sx={{ display: 'flex', gap: 2, p: 2 }}>
          {dashboardData.map((item, index) => (
            <Button
              key={index}
              variant={activeIndex === index ? "contained" : "outlined"}
              onClick={() => handleDashboardChange(index)}
            >
              {item.date}
            </Button>
          ))}
        </Box>

        {/* Header Section */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          mb: 4,
          background: 'linear-gradient(to right, #3f51b5, #2196f3)',
          p: 2,
          borderRadius: '12px',
          color: 'white'
        }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
            {dashboardData[activeIndex].date}
          </Typography>
          <Button 
            variant="contained" 
            startIcon={<Add />}
            onClick={handleOpen}
            sx={{ 
              backgroundColor: 'white',
              color: theme.palette.primary.main,
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.9)'
              }
            }}
          >
            Add Data
          </Button>
        </Box>

        <Typography variant="h6" component="h2" sx={{ 
          mb: 3, 
          color: theme.palette.text.secondary,
          fontStyle: 'italic',
          display: 'flex',
          alignItems: 'center'
        }}>
          <Box component="span" sx={{ 
            display: 'inline-block', 
            width: '8px', 
            height: '8px', 
            bgcolor: theme.palette.secondary.main,
            borderRadius: '50%',
            mr: 1
          }} />
          {dashboardData[activeIndex].previousMonth}
        </Typography>

        {/* Metrics Card */}
        <StyledCard sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="subtitle1" component="h3" sx={{ 
              mb: 3, 
              fontWeight: 'bold',
              color: theme.palette.primary.main,
              display: 'flex',
              alignItems: 'center'
            }}>
              <Box component="span" sx={{ 
                width: '4px', 
                height: '20px', 
                bgcolor: theme.palette.primary.main,
                mr: 1.5,
                borderRadius: '2px'
              }} />
              Properties (in %)
            </Typography>
            
            <MetricTable size="small">
              <TableBody>
                <TableRow>
                  <TableCell>MR (n·x)</TableCell>
                  <TableCell>MAU</TableCell>
                  <TableCell>Revenue Extraction (n·x)</TableCell>
                </TableRow>
                <TableRow sx={{ '& .MuiTableCell-root': { color: theme.palette.success.dark } }}>
                  <TableCell>{dashboardData[activeIndex].properties.mr}</TableCell>
                  <TableCell>{dashboardData[activeIndex].properties.mau}</TableCell>
                  <TableCell>{dashboardData[activeIndex].properties.revenueExtraction}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Reception rate (n·x)</TableCell>
                  <TableCell>Number</TableCell>
                  <TableCell>Claim rate (n·x)</TableCell>
                </TableRow>
                <TableRow sx={{ '& .MuiTableCell-root': { color: theme.palette.info.dark } }}>
                  <TableCell>{dashboardData[activeIndex].properties.receptionRate}</TableCell>
                  <TableCell>{dashboardData[activeIndex].properties.number}</TableCell>
                  <TableCell>{dashboardData[activeIndex].properties.claimRate}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>vehicle (n·USD)</TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                </TableRow>
                <TableRow sx={{ '& .MuiTableCell-root': { color: theme.palette.warning.dark } }}>
                  <TableCell>{dashboardData[activeIndex].properties.vehicle}</TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableBody>
            </MetricTable>
          </CardContent>
        </StyledCard>

        <Divider sx={{ 
          my: 4, 
          borderColor: theme.palette.divider,
          borderBottomWidth: '2px'
        }} />

        {/* Program Specifics Card */}
       <StyledCard sx={{ mt: 4, p: 2 }}>
  <Typography variant="h6" component="h3" sx={{ mb: 2, fontWeight: 'bold' }}>
    Monthly Metrics Comparison
  </Typography>
  <Box sx={{ height: 400 }}>
    <ResponsiveContainer 
      width="100%" 
      height="100%"
      debounce={200} // Add debounce to prevent rapid resizing
    >
      <BarChart
        data={chartData}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 5,
        }}
        layout="vertical" // Optional: try changing layout if issues persist
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis dataKey="name" type="category" />
        <Tooltip />
        <Legend />
        <Bar dataKey="mr" name="MR (%)" fill="#8884d8" />
        <Bar dataKey="mau" name="MAU" fill="#82ca9d" />
        <Bar dataKey="revenueExtraction" name="Revenue Extraction (%)" fill="#ffc658" />
        <Bar dataKey="receptionRate" name="Reception Rate (%)" fill="#ff8042" />
        <Bar dataKey="claimRate" name="Claim Rate (%)" fill="#0088fe" />
      </BarChart>
    </ResponsiveContainer>
  </Box>
</StyledCard>

        {/* Add Data Dialog */}
        <Dialog 
          open={open} 
          onClose={handleClose} 
          maxWidth="sm" 
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: '16px',
              background: 'linear-gradient(to bottom right, #f5f7fa, #ffffff)'
            }
          }}
        >
          <DialogTitle sx={{ 
            background: 'linear-gradient(to right, #3f51b5, #2196f3)',
            color: 'white',
            fontWeight: 600
          }}>
            Add New Properties Data
          </DialogTitle>
          <form onSubmit={handleSubmit}>
            <DialogContent sx={{ pt: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="MR (%)"
                    name="mr"
                    value={formData.mr}
                    onChange={handleChange}
                    type="number"
                    required
                    variant="outlined"
                    InputProps={{
                      sx: { borderRadius: '8px' }
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="MAU"
                    name="mau"
                    value={formData.mau}
                    onChange={handleChange}
                    required
                    variant="outlined"
                    InputProps={{
                      sx: { borderRadius: '8px' }
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Revenue Extraction (%)"
                    name="revenueExtraction"
                    value={formData.revenueExtraction}
                    onChange={handleChange}
                    type="number"
                    required
                    variant="outlined"
                    InputProps={{
                      sx: { borderRadius: '8px' }
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Reception Rate (%)"
                    name="receptionRate"
                    value={formData.receptionRate}
                    onChange={handleChange}
                    type="number"
                    required
                    variant="outlined"
                    InputProps={{
                      sx: { borderRadius: '8px' }
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Number"
                    name="number"
                    value={formData.number}
                    onChange={handleChange}
                    required
                    variant="outlined"
                    InputProps={{
                      sx: { borderRadius: '8px' }
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Claim Rate (%)"
                    name="claimRate"
                    value={formData.claimRate}
                    onChange={handleChange}
                    type="number"
                    required
                    variant="outlined"
                    InputProps={{
                      sx: { borderRadius: '8px' }
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Vehicle (USD)"
                    name="vehicle"
                    value={formData.vehicle}
                    onChange={handleChange}
                    type="number"
                    required
                    variant="outlined"
                    InputProps={{
                      sx: { borderRadius: '8px' }
                    }}
                  />
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions sx={{ p: 3 }}>
              <Button 
                onClick={handleClose} 
                sx={{
                  color: theme.palette.text.secondary,
                  '&:hover': {
                    backgroundColor: 'rgba(0,0,0,0.04)'
                  }
                }}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                variant="contained"
                sx={{
                  borderRadius: '8px',
                  px: 3,
                  py: 1,
                  fontWeight: 600,
                  background: 'linear-gradient(to right, #3f51b5, #2196f3)'
                }}
              >
                Submit
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </Paper>
      
      {/* Charts Section */}
       <StyledCard sx={{ mt: 4, p: 2 }}>
        <Typography variant="h6" component="h3" sx={{ mb: 2, fontWeight: 'bold' }}>
          Monthly Metrics Comparison
        </Typography>
        <Box sx={{ height: 400 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="mr" name="MR (%)" fill="#8884d8" />
              <Bar dataKey="mau" name="MAU" fill="#82ca9d" />
              <Bar dataKey="revenueExtraction" name="Revenue Extraction (%)" fill="#ffc658" />
              <Bar dataKey="receptionRate" name="Reception Rate (%)" fill="#ff8042" />
              <Bar dataKey="claimRate" name="Claim Rate (%)" fill="#0088fe" />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </StyledCard>



      
      
      <Box sx={{ width: '100%', display: 'flex', gap: 15, mt: 4, justifyContent: 'center' }}>
        <RadialChartJS 
          value={parseInt(dashboardData[activeIndex].properties.mr) || 0} 
          name="Monthly Revenue" 
          color="green" 
        />
        <RadialChartJS 
          value={parseInt(dashboardData[activeIndex].properties.mau) || 0} 
          name="Monthly active user" 
          color="red" 
        />
        <RadialChartJS 
          value={parseInt(dashboardData[activeIndex].properties.revenueExtraction) || 0} 
          name="Revenue Extraction" 
          color="blue" 
        />
      </Box>
    </Box>
  );
};

export default DataDashboard;