import React, { useState } from 'react';
import {
  Box,
  Typography,
  Avatar,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  Divider,
  Container,
  IconButton,
  Paper,
  Stack,
  Link
} from '@mui/material';
import {
  LocationOn,
  Business,
  Download,
  Fullscreen,
  LinkedIn,
  Twitter,
  Facebook,
  Language,
  Email,
  Phone
} from '@mui/icons-material';
import Carousel from 'react-material-ui-carousel';
import { json, useLocation } from "react-router-dom";
import Dialogbox from './Dialogbox';

const StartupProfile = () => {
  const [openDialog, setOpenDialog] = useState(false);

  const location = useLocation();
  const jsonData = location.state;
  console.log(jsonData);
  
  const businessModels = ['B2B2C', 'B2G'];
  const industryDomains = ['Robotics', 'Gaming', 'Telecom', 'Electric Vehicles', 'Aerospace'];
  const technologyDomains = ['Cloud Computing', '3D Printing', 'Energy Storage', 'Mobile App'];
  const pitchDeckImages = [
    'https://cdn.incubate.com/demo.incubate.com/startups/baf9e5fe-1983-437a-a4fe-334f1b026db6/pitch-deck/images/fundraising-pitch/image_1707056188514.1.jpg',
    'https://cdn.incubate.com/demo.incubate.com/startups/baf9e5fe-1983-437a-a4fe-334f1b026db6/pitch-deck/images/fundraising-pitch/image_1707056188514.2.jpg',
    'https://cdn.incubate.com/demo.incubate.com/startups/baf9e5fe-1983-437a-a4fe-334f1b026db6/pitch-deck/images/fundraising-pitch/image_1707056188514.3.jpg',
    'https://cdn.incubate.com/demo.incubate.com/startups/baf9e5fe-1983-437a-a4fe-334f1b026db6/pitch-deck/images/fundraising-pitch/image_1707056188514.4.jpg',
    'https://cdn.incubate.com/demo.incubate.com/startups/baf9e5fe-1983-437a-a4fe-334f1b026db6/pitch-deck/images/fundraising-pitch/image_1707056188514.5.jpg'
  ];

  const teamMembers = [
    { name: 'Sunil Kumar', role: 'Co-Founder & CEO', avatar: 'S' },
    { name: 'Priya Sharma', role: 'CTO', avatar: 'P' },
    { name: 'Rahul Verma', role: 'Head of Product', avatar: 'R' }
  ];

  return (
    <Box sx={{ backgroundColor: '#f9f9f9' }}>
      {/* Header Section */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #FFF3E0 0%, #FFE0B2 100%)',
        py: 6,
        boxShadow: 1
      }}>
        <Container maxWidth="lg">
          <Grid container spacing={5} alignItems="center">
            <Grid item xs={12} md={8}>
              <Grid container spacing={15} alignItems="center">
                <Grid item xs={12} sm={3} md={2}>
                  <Avatar
                    src={jsonData.img}
                    sx={{ 
                      width: 120, 
                      height: 120, 
                      borderRadius: 2,
                      boxShadow: 3
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={9} md={10} >
                  <Typography variant="h3" component="h1" sx={{ 
                    fontWeight: 800,
                    color: 'primary.dark',
                    mb: 1
                  }}>
                    {jsonData.title}
                  </Typography>
                  <Stack direction="row" spacing={4} alignItems="center" sx={{ mb: 1 }}>
                    <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center' }}>
                      <LocationOn color="primary" sx={{ mr: 0.5 }} />
                      {jsonData.address}
                    </Typography>
                    <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center' }}>
                      <Business color="primary" sx={{ mr: 0.5 }} />
                      Estd. 2020
                    </Typography>
                  </Stack>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {industryDomains.slice(0, 3).map((domain) => (
                      <Chip 
                        key={domain} 
                        label={domain} 
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack spacing={2}>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  onClick={() => setOpenDialog(true)}
                  sx={{
                    fontWeight: 'bold',
                    py: 1.5,
                    borderRadius: 2,
                    boxShadow: 2,
                    '&:hover': {
                      boxShadow: 4
                    }
                  }}
                >
                  Connect with Startup
                </Button>
                <Button
                  variant="outlined"
                  color="primary"
                  size="large"
                  startIcon={<Download />}
                  href="https://s3.ap-south-1.amazonaws.com/incubate.com/demo.incubate.com/startups/baf9e5fe-1983-437a-a4fe-334f1b026db6/pitch-deck/fundraising-pitch/9bd6f8c7d34f9482010fb640bad4cff7.pptx"
                  target="_blank"
                  sx={{
                    fontWeight: 'bold',
                    py: 1.5,
                    borderRadius: 2
                  }}
                >
                  Download Pitch Deck
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Elevator Pitch */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #FFF3E0 0%, #FFE0B2 100%)',
        py: 4,
        borderBottom: '1px solid rgba(0,0,0,0.1)'
      }}>
        <Container maxWidth="lg">
          <Paper elevation={0} sx={{ 
            backgroundColor: 'rgba(255,255,255,0.7)', 
            p: 4,
            borderRadius: 2,
            textAlign: 'center'
          }}>
            <Typography variant="h5" component="blockquote" sx={{
              fontWeight: 500,
              fontStyle: 'italic',
              color: 'text.secondary',
              position: 'relative',
              '&:before, &:after': {
                content: '"\\201C"',
                fontSize: '3rem',
                color: 'primary.light',
                position: 'absolute',
                opacity: 0.5
              },
              '&:before': {
                top: -20,
                left: -30
              },
              '&:after': {
                content: '"\\201D"',
                bottom: -40,
                right: -30
              }
            }}>
              We're revolutionizing the {industryDomains[0]} industry with cutting-edge {technologyDomains[0]} solutions. 
              Our platform delivers unprecedented efficiency and user experience, setting new standards in the market.
            </Typography>
          </Paper>
        </Container>
      </Box>

      {/* Main Content */}
      <Box sx={{ py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {/* Left Column */}
            <Grid item xs={12} md={4}>
              {/* Funding & Revenue Stage */}
              <Card sx={{ mb: 4, borderRadius: 3 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                    Financial Overview
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Paper elevation={0} sx={{ 
                        p: 2, 
                        borderRadius: 2,
                        backgroundColor: '#f5f5f5'
                      }}>
                        <Typography variant="subtitle2" color="text.secondary">
                          Funding Stage
                        </Typography>
                        <Typography variant="h6" fontWeight="bold">
                          Seed
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6}>
                      <Paper elevation={0} sx={{ 
                        p: 2, 
                        borderRadius: 2,
                        backgroundColor: '#f5f5f5'
                      }}>
                        <Typography variant="subtitle2" color="text.secondary">
                          Revenue Stage
                        </Typography>
                        <Typography variant="h6" fontWeight="bold">
                          Pre Revenue
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>

              {/* Business Details */}
              <Card sx={{ mb: 4, borderRadius: 3 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                    Business Details
                  </Typography>
                  
                  <Box mb={3}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Business Models
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                      {businessModels.map((model) => (
                        <Chip 
                          key={model} 
                          label={model} 
                          color="primary"
                          size="small"
                          variant="outlined"
                        />
                      ))}
                    </Box>
                  </Box>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Box mb={3}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Industry Domains
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                      {industryDomains.map((domain) => (
                        <Chip 
                          key={domain} 
                          label={domain} 
                          color="secondary"
                          size="small"
                        />
                      ))}
                    </Box>
                  </Box>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Box mb={3}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Technology Domains
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                      {technologyDomains.map((tech) => (
                        <Chip 
                          key={tech} 
                          label={tech} 
                          color="info"
                          size="small"
                        />
                      ))}
                    </Box>
                  </Box>
                </CardContent>
              </Card>

              {/* Contact & Social */}
              <Card sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                    Contact & Social
                  </Typography>
                  
                  <Stack spacing={2} mt={2}>
                    <Button 
                      startIcon={<Email />} 
                      href="mailto:contact@startup.com"
                      sx={{ justifyContent: 'flex-start' }}
                    >
                      contact@startup.com
                    </Button>
                    
                    <Button 
                      startIcon={<Phone />} 
                      href="tel:+1234567890"
                      sx={{ justifyContent: 'flex-start' }}
                    >
                      +1 (234) 567-890
                    </Button>
                    
                    <Button 
                      startIcon={<Language />} 
                      href="https://startup.com"
                      target="_blank"
                      sx={{ justifyContent: 'flex-start' }}
                    >
                      startup.com
                    </Button>
                  </Stack>
                  
                  <Divider sx={{ my: 3 }} />
                  
                  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    Follow Us
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <IconButton color="primary" href="#" target="_blank">
                      <LinkedIn />
                    </IconButton>
                    <IconButton color="primary" href="#" target="_blank">
                      <Twitter />
                    </IconButton>
                    <IconButton color="primary" href="#" target="_blank">
                      <Facebook />
                    </IconButton>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            {/* Right Column */}
            <Grid item xs={12} md={8}>
              {/* Pitch Deck Section */}
              <Card sx={{ mb: 4, borderRadius: 3 }}>
                <CardContent>
                  <Box sx={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    mb: 3
                  }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Pitch Deck
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<Fullscreen />}
                        sx={{ borderRadius: 2 }}
                      >
                        Full Screen
                      </Button>
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<Download />}
                        sx={{ borderRadius: 2 }}
                      >
                        Download
                      </Button>
                    </Stack>
                  </Box>
                  
                  <Carousel 
                    animation="fade" 
                    navButtonsAlwaysVisible
                    indicatorContainerProps={{
                      style: {
                        marginTop: '20px',
                        textAlign: 'center'
                      }
                    }}
                  >
                    {pitchDeckImages.map((image, index) => (
                      <Box key={index} sx={{ borderRadius: 2, overflow: 'hidden' }}>
                        <Box
                          component="img"
                          src={image}
                          alt={`Pitch deck slide ${index + 1}`}
                          sx={{ 
                            width: '100%', 
                            height: 'auto',
                            borderRadius: 2,
                            boxShadow: 2
                          }}
                        />
                      </Box>
                    ))}
                  </Carousel>
                </CardContent>
              </Card>

              {/* Team Section */}
              <Card sx={{ mb: 4, borderRadius: 3 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                    Our Team
                  </Typography>
                  
                  <Grid container spacing={3}>
                    {teamMembers.map((member, index) => (
                      <Grid item xs={12} sm={6} key={index}>
                        <Paper elevation={0} sx={{ 
                          p: 3, 
                          borderRadius: 2,
                          backgroundColor: '#f5f5f5',
                          height: '100%'
                        }}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ 
                              width: 60, 
                              height: 60,
                              bgcolor: 'primary.main',
                              fontSize: '1.5rem'
                            }}>
                              {member.avatar}
                            </Avatar>
                            <Box>
                              <Typography variant="subtitle1" fontWeight="bold">
                                {member.name}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {member.role}
                              </Typography>
                              <Link href="#" color="primary" variant="body2" sx={{ mt: 0.5 }}>
                                View Profile
                              </Link>
                            </Box>
                          </Stack>
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>

              {/* Product Information */}
              <Card sx={{ mb: 4, borderRadius: 3 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                    Product Information
                  </Typography>
                  
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">
                          Product Stage
                        </Typography>
                        <Typography variant="body1" fontWeight="bold">
                          Prototype
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">
                          Time to Commercialize
                        </Typography>
                        <Typography variant="body1" fontWeight="bold">
                          6-12 months
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={12}>
                      <Divider sx={{ my: 2 }} />
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">
                          Company Brief
                        </Typography>
                        <Typography variant="body1" paragraph>
                          Founded in 2020, {jsonData.title} is a pioneering {industryDomains[0]} company developing 
                          innovative solutions using {technologyDomains[0]}. Our mission is to transform the industry 
                          through cutting-edge technology and user-centric design.
                        </Typography>
                        <Typography variant="body1" paragraph>
                          With a team of experienced professionals and a clear vision, we're poised to disrupt the 
                          market and deliver exceptional value to our customers and stakeholders.
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>

              {/* Video Pitch */}
              <Card sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                    Video Pitch
                  </Typography>
                  
                  <Box sx={{
                    position: 'relative',
                    paddingTop: '56.25%', // 16:9 aspect ratio
                    borderRadius: 2,
                    overflow: 'hidden',
                    backgroundColor: '#000'
                  }}>
                    <Box sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff'
                    }}>
                      <Typography variant="h6">
                        Video Pitch Coming Soon
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Dialogbox open={openDialog} handleClose={() => setOpenDialog(false)} />
    </Box>
  );
};

export default StartupProfile;