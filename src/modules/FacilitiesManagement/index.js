import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  AppBar,
  Toolbar,
  TextField,
  Grid,
  Paper,
  Chip,
  Select,
  MenuItem,
  InputAdornment,
  Divider
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PlaceIcon from '@mui/icons-material/Place';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import EventSeatIcon from '@mui/icons-material/EventSeat';

const facilityData = [
  {
    id: 1,
    title: "Conference Room",
    type: "Meeting Room",
    location: "DeepTech Hub",
    image: "https://cdn.incubate.com/demo.incubate.com/facilities/bdb8f348-c623-431d-b440-0f9a52846a6e/attachments/8cc010e2ab72002f793bb50ae05ce6f5.09?tr=w-300,h-200"
  },
  {
    id: 2,
    title: "1-o-1 meeting room",
    type: "Meeting Room",
    location: "DeepTech Hub",
    image: "https://cdn.incubate.com/demo.incubate.com/facilities/b6f38506-b2a8-4fe1-951b-6ea239f84326/attachments/040882f79226fc8f1449762d502840b5.04?tr=w-300,h-200"
  },
  {
    id: 3,
    title: "Seating Lounge",
    type: "Co-working Seat",
    location: "DeepTech Hub",
    image: "https://cdn.incubate.com/demo.incubate.com/facilities/8b62cd54-9060-44d4-a236-fd14723c5811/attachments/855f70f403fcab6d276a6362feed639f.04?tr=w-300,h-200"
  },
  {
    id: 4,
    title: "5012 (6)(SINE Meeting Room)",
    type: "Meeting Room",
    location: "DeepTech Hub",
    image: "https://cdn.incubate.com/demo.incubate.com/facilities/6eb555c8-a13d-46f0-a24d-21a31f5cb781/attachments/32418ecceffe2105da58de9b40ff656e.JPG?tr=w-300,h-200"
  },
  {
    id: 5,
    title: "Meeting room 2 5028(8)",
    type: "Meeting Room",
    location: "DeepTech Hub",
    image: "https://cdn.incubate.com/demo.incubate.com/facilities/7bc31a55-8fcd-46a7-b02f-deca2833df95/attachments/36766b37910724b944aad36cac8bd4a7.JPG?tr=w-300,h-200"
  },
  {
    id: 6,
    title: "5022- Small Office",
    type: "Office Space",
    location: "DeepTech Hub",
    image: "https://via.placeholder.com/300x200?text=No+Image"
  }
];

const FacilityCard = ({ title, type, location, image }) => {
  const getTypeIcon = () => {
    switch(type) {
      case "Meeting Room":
        return <MeetingRoomIcon fontSize="small" sx={{ mr: 0.5 }} />;
      case "Office Space":
        return <BusinessCenterIcon fontSize="small" sx={{ mr: 0.5 }} />;
      case "Co-working Seat":
        return <EventSeatIcon fontSize="small" sx={{ mr: 0.5 }} />;
      default:
        return <MeetingRoomIcon fontSize="small" sx={{ mr: 0.5 }} />;
    }
  };

  return (
    <Card
      elevation={3}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        boxShadow: '0 2px 16px 0 rgba(60,72,100,0.07)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px) scale(1.02)',
          boxShadow: '0 8px 32px 0 rgba(60,72,100,0.15)'
        }
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="200"
          image={image}
          alt={title}
          sx={{ objectFit: 'cover', borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
        />
        <Box sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50%',
          background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)',
          borderBottomLeftRadius: 12,
          borderBottomRightRadius: 12
        }} />
        <Chip
          label={type}
          size="small"
          sx={{
            position: 'absolute',
            top: 14,
            left: 14,
            backgroundColor: 'rgba(0,0,0,0.7)',
            color: 'white',
            fontWeight: 'bold',
            letterSpacing: 0.5,
            px: 1.5
          }}
          icon={getTypeIcon()}
        />
        <Button
          variant="contained"
          size="small"
          sx={{
            position: 'absolute',
            bottom: 14,
            right: 14,
            fontWeight: 'bold',
            textTransform: 'none',
            px: 3,
            py: 1,
            borderRadius: 2,
            boxShadow: '0 2px 8px 0 rgba(60,72,100,0.10)',
            background: 'linear-gradient(90deg, #5be49b 0%, #00c6fb 100%)',
            color: '#fff',
            transition: 'background 0.2s',
            '&:hover': {
              background: 'linear-gradient(90deg, #00c6fb 0%, #5be49b 100%)',
              color: '#fff'
            }
          }}
        >
          Book
        </Button>
      </Box>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography 
          gutterBottom 
          variant="h6" 
          component="h3"
          sx={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            fontWeight: 600,
            color: ' #6366F1',
            mb: 0.5
          }}
        >
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <PlaceIcon fontSize="small" sx={{ verticalAlign: 'middle' }} />
          {location}
        </Typography>
      </CardContent>
    </Card>
  );
};

const FacilitiesPage = () => {
  const [facilityType, setFacilityType] = React.useState('');
  const [location, setLocation] = React.useState('');

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f6f8fa' }}>
      <AppBar 
        position="sticky" 
        color="default" 
        elevation={0} 
        sx={{ 
          bgcolor: 'background.paper',
          py: 2,
          borderBottom: 1,
          borderColor: 'divider',
          boxShadow: '0 2px 8px 0 rgba(60,72,100,0.04)'
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: 64 }}>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', letterSpacing: -1, color: 'primary.main' }}>
              Facilities
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <TextField
                placeholder="Search facility"
                size="small"
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                  sx: { borderRadius: 2, bgcolor: '#fff' }
                }}
                sx={{ width: 300, boxShadow: '0 1px 4px 0 rgba(60,72,100,0.04)' }}
              />
              <Button 
                variant="contained" 
                size="small" 
                sx={{ 
                  textTransform: 'none',
                  fontWeight: 'bold',
                  borderRadius: 2,
                  backgroundColor: '#6366F1',
                  color: '#fff',
                  px: 3,
                  boxShadow: '0 2px 8px 0 rgba(60,72,100,0.10)',
                  '&:hover': {
                   
                    color: '#fff'
                  }
                }}
              >
                My Bookings
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Paper elevation={0} sx={{ py: 2, borderBottom: 1, borderColor: 'divider', bgcolor: '#f6f8fa' }}>
        <Container maxWidth="xl">
          <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' }}>
            <Select
              value={facilityType}
              onChange={(e) => setFacilityType(e.target.value)}
              displayEmpty
              size="small"
              variant="outlined"
              sx={{ minWidth: 200, borderRadius: 2, bgcolor: '#fff', boxShadow: '0 1px 4px 0 rgba(60,72,100,0.04)' }}
            >
              <MenuItem value="">
                <em>Select facility type</em>
              </MenuItem>
              <MenuItem value="Meeting Room">Meeting Room</MenuItem>
              <MenuItem value="Office Space">Office Space</MenuItem>
              <MenuItem value="Co-working Seat">Co-working Seat</MenuItem>
            </Select>
            <Divider orientation="vertical" flexItem />
            <Select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              displayEmpty
              size="small"
              variant="outlined"
              sx={{ minWidth: 200, borderRadius: 2, bgcolor: '#fff', boxShadow: '0 1px 4px 0 rgba(60,72,100,0.04)' }}
            >
              <MenuItem value="">
                <em>Search for a state</em>
              </MenuItem>
              <MenuItem value="Delhi">Delhi</MenuItem>
              <MenuItem value="Maharashtra">Maharashtra</MenuItem>
              <MenuItem value="Karnataka">Karnataka</MenuItem>
            </Select>
          </Box>
        </Container>
      </Paper>

      <Container maxWidth="xl" sx={{ py: 4, flexGrow: 1 }}>
        <Grid container spacing={4}>
          {facilityData.map((facility) => (
            <Grid item xs={12} sm={6} md={4} key={facility.id}>
              <FacilityCard
                title={facility.title}
                type={facility.type}
                location={facility.location}
                image={facility.image}
              />
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box component="footer" sx={{ bgcolor: 'background.paper', py: 4, borderTop: 1, borderColor: 'divider', mt: 4 }}>
        <Container maxWidth="xl">
          <Typography variant="body2" color="text.secondary" align="center" sx={{ fontWeight: 500, letterSpacing: 0.5 }}>
            © {new Date().getFullYear()} Facilities Management. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default FacilitiesPage;