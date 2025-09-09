import React, { useState } from 'react';
import {useNavigate} from 'react-router-dom'
import {
  Card,
  CardContent,
  Typography,
  Divider,
  Button,
  Box,
  Tab,
  Tabs,
  CardMedia,
  Stack,
  Avatar,
  styled
} from '@mui/material';

// Styled components for custom styling
const GradientCard = styled(Card)(({ theme }) => ({
  maxWidth: 300,
  borderRadius: 16,
  boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
  transition: 'transform 0.3s, box-shadow 0.3s',
 
 
  overflow: 'visible'
}));

const ProfileAvatar = styled(Avatar)(({ theme }) => ({
  width: 80,
  height: 80,
  margin: '-40px auto 16px',
  border: '4px solid white',
  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
}));

// const Button = styled(Button)(({ theme }) => ({
//   backgroundColor:"#6366F1",
//   color: 'white',
//   fontWeight: 'bold',
//   borderRadius: 12,
//   padding: '10px 24px',
 
// }));

const ColoredTabs = styled(Tabs)(({ theme }) => ({
  '& .MuiTabs-indicator': {
    height: 4,
    borderRadius: 2,
    background: 'linear-gradient(45deg, #6366F1 0%, #8B5CF6 100%)'
  },
}));

const ColoredTab = styled(Tab)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 'bold',
  fontSize: '0.9rem',
  color: '#555',
  '&.Mui-selected': {
    color: '#333'
  }
}));

// Data arrays remain the same
const investorData = [
  { id: 1, title: 'Investor 1', img: 'data:image/png;base64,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' },
  { id: 2, title: 'Investor 2', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRA6RSgVdCpGCkBD8bLS_INpEDNXlM-70rncQ&s' },
  { id: 3, title: 'Investor 3', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKABc8UwBzQJbkhlBdppfoqbM1iZC23PFladaA1DQE0LyojCStKUUs0nA&s' },
];

const corporateData = [
  { id: 4, title: 'Corporate 1', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx155XueicVhBTO61Ccj185xfbpxEVxE4X1w&s' },
  { id: 5, title: 'Corporate 2', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ584acfWMPuHP7nRm1z5_Yt5zLmKyGrANsQ&s' },
  { id: 6, title: 'Corporate 3', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTscH4aMgNgTTLXk22DjIsY-sw8xoJ1MJYTdw&s'}
];

const mentorData = [
  { id: 7, title: 'Mentor 1', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrauc-xnN1L1GsAnmX3Zwftvyxm87BwnV9cQ&s' },
  { id: 8, title: 'Mentor 2', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrYniEM-xnq3u54RhlLVdQS3xlkMDoOZ95dw&s' },
  { id: 9, title: 'Mentor 3', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLOohTvV5HD98hYTIYqJAcXI00aL3MHb1wRw&s' },
];

const EnviUICard = () => {
  const [activeTab, setActiveTab] = useState('Investor');
  
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };
  const navigate = useNavigate();
  function handleNavigate(item) {
    navigate("/receiver", { state: item});
  }
  
  const getCurrentData = () => {
    switch (activeTab) {
      case 'Investor':
        return investorData;
      case 'Corporates':
        return corporateData;
      case 'Mentor':
        return mentorData;
      default:
        return [];
    }
  };

  // Define gradient colors for each card type
  const getCardGradient = (type) => {
    switch(type) {
      case 'Investor':
        return { background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' };
      case 'Corporates':
        return { background: 'linear-gradient(135deg, #e0f7fa 0%, #b2ebf2 100%)' };
      case 'Mentor':
        return { background: 'linear-gradient(135deg, #fff8e1 0%, #ffe0b2 100%)' };
      default:
        return { background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' };
    }
  };

  return (
    <Box sx={{ 
      marginTop: '3rem',
      padding: '2rem',
    
    }}>
      <Box sx={{ 
        maxWidth: '1200px', 
        margin: '0 auto',
        padding: '0 16px'
      }}>
        {/* Header with tabs */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          mb: 4,
          flexDirection: { xs: 'column', sm: 'row' }
        }}>
          <Typography 
            variant="h4" 
            sx={{ 
              fontSize: '28px',
              fontWeight: '700',
              mb: { xs: 2, sm: 0 },
              background: 'linear-gradient(45deg, #6366F1 0%, #8B5CF6 100%',
              WebkitBackgroundClip: 'text',
             
            }}
          >
            Recommendations
          </Typography>
          
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center'
          }}>
            <ColoredTabs 
              value={activeTab} 
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
            >
              <ColoredTab value="Investor" label="Investors" />
              <ColoredTab value="Corporates" label="Corporates" />
              <ColoredTab value="Mentor" label="Mentors" />
            </ColoredTabs>
          </Box>
        </Box>
        
        {/* Cards grid */}
        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
          gap: '24px',
          justifyContent: 'center'
        }}>
          {getCurrentData().map((item) => (
            <GradientCard key={item.id}>
              <Box sx={{ 
                height: '120px',
                ...getCardGradient(activeTab),
                borderTopLeftRadius: '16px',
                borderTopRightRadius: '16px'
              }} />
              
              <ProfileAvatar
                src={item.img}
                alt={item.title}
              />
              
              <CardContent sx={{ textAlign: 'center', pt: 0 }}>
                <Typography 
                  variant="h5" 
                  sx={{
                    fontSize: '22px',
                    fontWeight: '600',
                    mb: 1,
                    color: '#333'
                  }}
                >
                  {item.title}
                </Typography>
                
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: '#666',
                    mb: 3
                  }}
                >
                  {activeTab === 'Investor' && 'Angel Investor'}
                  {activeTab === 'Corporates' && 'Corporate Partner'}
                  {activeTab === 'Mentor' && 'Industry Expert'}
                </Typography>
                
                <Divider sx={{ my: 2 }} />
                
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  mt: 3
                }}>
                  <Button 
                    variant="outlined" 
                    sx={{ 
                      borderRadius: '12px',
                      color: '#555',
                      borderColor: '#ddd',
                     
                    }}
                  >
                    View
                  </Button>
                  <Button sx={{
                    backgroundColor: "blue",
                    color: 'white',
                    fontWeight: 'bold',
                    borderRadius: 12,
                    padding: '10px 24px',
                    transition: 'background 0.2s, color 0.2s',
                    '&:hover': {
                      backgroundColor: 'blue',
                      color: 'white',
                      boxShadow: '0 2px 8px 0 rgba(60,72,100,0.10)'
                    }
                  }} onClick={()=>{handleNavigate(item)}}>
                    Connect
                  </Button>
                </Box>
              </CardContent>
            </GradientCard>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default EnviUICard;