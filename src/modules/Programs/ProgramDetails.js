// ProgramDetails.js
import React from 'react';
import { useParams } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  Avatar,
  Divider,
  Grid,
  Paper,
  Chip,
  Stack,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  CalendarToday,
  ArrowBack,
  Groups,
  MonetizationOn,
  School,
  Business,
  Event,
  LocationOn,
  AccessTime,
  CheckCircle
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { programData } from './index';

const ProgramDetails = () => {
  const { id } = useParams();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const program = programData.find(p => p.id === parseInt(id));

  if (!program) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Program not found
        </Typography>
        <Button 
          component={Link}
          to="/programs"
          variant="contained"
          startIcon={<ArrowBack />}
        >
          Back to Programs
        </Button>
      </Container>
    );
  }

  // Mock benefits data
  const benefits = [
    { icon: <MonetizationOn />, text: "Funding opportunities", color: "success" },
    { icon: <Groups />, text: "Mentorship from experts", color: "primary" },
    { icon: <School />, text: "Training workshops", color: "secondary" },
    { icon: <Business />, text: "Co-working space", color: "warning" },
    { icon: <Event />, text: "Networking events", color: "info" }
  ];

  // Mock program details
  const programDetails = [
    { icon: <AccessTime />, label: "Duration", value: "6 months" },
    { icon: <LocationOn />, label: "Location", value: "Hybrid (Virtual + On-site)" },
    { icon: <Groups />, label: "Cohort Size", value: "20-25 startups" },
    { icon: <CheckCircle />, label: "Eligibility", value: "Early-stage startups" }
  ];

  return (
    <Container maxWidth="xl" >
      <Button 
        component={Link}
        to="/programs"
        variant="outlined"
        startIcon={<ArrowBack />}
        sx={{ 
          mb: 3,
          color: theme.palette.primary.main,
          borderColor: theme.palette.primary.main,
          '&:hover': {
            backgroundColor: theme.palette.primary.light,
            borderColor: theme.palette.primary.dark
          }
        }}
      >
        Back to Programs
      </Button>
      
      <Paper elevation={0} sx={{ 
        p: 4, 
        mb: 4,
        borderRadius: 4,
        background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.background.paper} 50%)`,
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        border: '1px solid rgba(255,255,255,0.3)'
      }}>
        <Grid container spacing={4}>
          {/* Left Column - Program Image/Logo */}
          <Grid item xs={12} md={4}>
            <Box sx={{ 
              width: '100%',
              height: isMobile ? 200 : 350,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              borderRadius: 4,
              bgcolor: 'grey.100',
              boxShadow: 3,
              position: 'relative',
              '&:hover': {
                transform: 'scale(1.02)',
                transition: 'transform 0.3s ease'
              }
            }}>
              {program.image ? (
                <img 
                  src={program.image} 
                  alt={program.title}
                  style={{ 
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              ) : (
                <Avatar sx={{ 
                  width: 120, 
                  height: 120,
                  bgcolor: theme.palette.primary.main,
                  fontSize: '2.5rem',
                  boxShadow: 3
                }}>
                  {program.initials}
                </Avatar>
              )}
            </Box>
            
            {program.deadline && (
              <Paper elevation={0} sx={{ 
                mt: 3, 
                p: 2,
                borderRadius: 3,
                backgroundColor: theme.palette.warning.light,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <CalendarToday color="warning" sx={{ mr: 1, fontSize: '1.5rem' }} />
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Application Deadline
                  </Typography>
                  <Typography variant="h6" color="text.primary" fontWeight="bold">
                    {program.deadline}
                  </Typography>
                </Box>
              </Paper>
            )}
            
            <Button 
              variant="contained" 
              fullWidth
              size="large"
              sx={{ 
                mt: 3,
                py: 2,
                borderRadius: 3,
                fontSize: '1rem',
                fontWeight: 'bold',
                background: `linear-gradient(45deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
                  transition: 'all 0.3s ease'
                }
              }}
            >
              Apply Now
            </Button>
          </Grid>
          
          {/* Right Column - Program Details */}
          <Grid item xs={12} md={8}>
            <Chip 
              label="Active Program" 
              color="success" 
              size="small"
              sx={{ mb: 2, fontWeight: 'bold' }}
            />
            
            <Typography variant="h3" sx={{ 
              mb: 2, 
              fontWeight: 'bold',
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'inline-block'
            }}>
              {program.title}
            </Typography>
            
            <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
              Accelerate your startup journey with our comprehensive incubation program
            </Typography>
            
            <Divider sx={{ 
              my: 3, 
              borderColor: theme.palette.divider,
              borderBottomWidth: 2
            }} />
            
            <Typography variant="h5" sx={{ 
              mb: 3, 
              fontWeight: 'bold',
              color: theme.palette.primary.dark,
              display: 'flex',
              alignItems: 'center'
            }}>
              <Box component="span" sx={{
                width: 8,
                height: 8,
                bgcolor: theme.palette.primary.main,
                borderRadius: '50%',
                mr: 1.5
              }} />
              About the Program
            </Typography>
            
            <Typography variant="body1" paragraph sx={{ 
              mb: 3,
              lineHeight: 1.8,
              fontSize: '1.1rem'
            }}>
              {program.description || 'This intensive incubation program is designed to help early-stage startups accelerate their growth through mentorship, funding opportunities, and tailored support. Our expert network and comprehensive curriculum will help you refine your business model, develop your product, and prepare for investment.'}
            </Typography>
            
            <Grid container spacing={2} sx={{ mb: 4 }}>
              {programDetails.map((detail, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Paper elevation={0} sx={{ 
                    p: 2,
                    height: '100%',
                    borderRadius: 3,
                    backgroundColor: theme.palette.grey[50],
                    borderLeft: `4px solid ${theme.palette.primary.main}`
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ 
                        mr: 2,
                        color: theme.palette.primary.main,
                        fontSize: '1.5rem'
                      }}>
                        {detail.icon}
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">
                          {detail.label}
                        </Typography>
                        <Typography variant="body1" fontWeight="bold">
                          {detail.value}
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
            
            <Typography variant="h5" sx={{ 
              mb: 3, 
              fontWeight: 'bold',
              color: theme.palette.primary.dark,
              display: 'flex',
              alignItems: 'center'
            }}>
              <Box component="span" sx={{
                width: 8,
                height: 8,
                bgcolor: theme.palette.primary.main,
                borderRadius: '50%',
                mr: 1.5
              }} />
              Program Benefits
            </Typography>
            
            <Grid container spacing={2} sx={{ mb: 4 }}>
              {benefits.map((benefit, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Paper elevation={0} sx={{ 
                    p: 3,
                    height: '100%',
                    borderRadius: 3,
                    backgroundColor: theme.palette.grey[50],
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                    }
                  }}>
                    <Box sx={{ 
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center'
                    }}>
                      <Avatar sx={{ 
                        mb: 2,
                        bgcolor: `${theme.palette[benefit.color].light}`,
                        color: `${theme.palette[benefit.color].dark}`,
                        width: 56,
                        height: 56
                      }}>
                        {benefit.icon}
                      </Avatar>
                      <Typography variant="subtitle1" fontWeight="bold">
                        {benefit.text}
                      </Typography>
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Paper>
      
      <Box sx={{ 
        display: 'flex',
        justifyContent: 'center',
        mt: 4
      }}>
        <Button 
          variant="contained" 
          size="large"
          sx={{ 
            py: 2,
            px: 6,
            borderRadius: 3,
            fontSize: '1rem',
            fontWeight: 'bold',
            background: `linear-gradient(45deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            '&:hover': {
              transform: 'translateY(-3px)',
              boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
              transition: 'all 0.3s ease'
            }
          }}
        >
          Apply to {program.title}
        </Button>
      </Box>
    </Container>
  );
};

export default ProgramDetails;