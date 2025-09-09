import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CardActionArea,
  Container,
  Grid,
  Tabs,
  Tab,
  Badge,
  Chip,
  IconButton,
  Avatar,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  GetApp as DownloadIcon,
  PictureAsPdf as PdfIcon,
  TrendingUp as TrendingIcon
} from '@mui/icons-material';

const ContractsPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  // Sample data for documents
  const categories = [
    {
      id: 1,
      name: 'Business Partnership',
      icon: '🤝',
      documents: [
        {
          id: 1,
          title: 'Consultancy Agreement',
          description: 'Consultancy agreement (Stock and Cash)',
          downloads: 103,
          popular: true
        },
        {
          id: 2,
          title: 'Consultancy Agreement',
          description: 'Consultancy agreement (Individual)',
          downloads: 70
        },
        {
          id: 3,
          title: 'Enterprise agreement',
          description: 'Sales partner agreement (Cross border)',
          downloads: 29
        },
        {
          id: 4,
          title: 'Individual Agreement',
          description: 'Sales partner agreement (Individual)',
          downloads: 25
        },
        {
          id: 5,
          title: 'IP Licensing',
          description: 'Proprietary information and innovation agreement',
          downloads: 29
        },
        {
          id: 6,
          title: 'Master Service Agreement',
          description: 'Master service agreement (SaaS vendor and customer)',
          downloads: 31,
          popular: true
        },
        {
          id: 7,
          title: 'MOU',
          description: 'Memorandum of understanding (General)',
          downloads: 50
        }
      ]
    },
    {
      id: 2,
      name: 'Employment',
      icon: '💼',
      documents: [
        {
          id: 8,
          title: 'Employment Agreement',
          description: 'General employment agreement',
          downloads: 36
        },
        {
          id: 9,
          title: 'Key Managerial Position',
          description: 'Employment agreement for senior management position',
          downloads: 24,
          popular: true
        },
        {
          id: 10,
          title: 'Offer letter',
          description: 'Offer letter for offshore hiring in USA',
          downloads: 31
        }
      ]
    },
    {
      id: 3,
      name: 'Fund Raising',
      icon: '💰',
      documents: [
        {
          id: 11,
          title: 'Investment Agreement',
          description: 'Investment agreement for equity',
          downloads: 56,
          popular: true
        },
        {
          id: 12,
          title: 'Term sheet',
          description: 'Term sheet agreement',
          downloads: 52
        }
      ]
    },
    {
      id: 4,
      name: 'NDA',
      icon: '🔒',
      documents: [
        {
          id: 13,
          title: 'Non Disclosure Agreement',
          description: 'NDA (One sided)',
          downloads: 39
        },
        {
          id: 14,
          title: 'Non Disclosure Agreement',
          description: 'NDA (Mutual)',
          downloads: 38,
          popular: true
        }
      ]
    },
    {
      id: 5,
      name: 'Web Policies',
      icon: '🌐',
      documents: [
        {
          id: 15,
          title: 'Privacy Policy',
          description: 'Privacy policy (website)',
          downloads: 33
        },
        {
          id: 16,
          title: 'Term Of Services',
          description: 'Term of services for website',
          downloads: 27
        }
      ]
    }
  ];

  return (
    <Box sx={{ 
      bgcolor: 'background.default',
      minHeight: '100vh',
      pt: 4
    }}>
      {/* Header Section */}
      <Container maxWidth="xl">
        <Box sx={{ 
          mb: 4,
          textAlign: isMobile ? 'center' : 'left'
        }}>
          <Typography 
            variant="h3" 
            component="h1" 
            sx={{ 
              fontWeight: 'bold',
              mb: 1,
              color: '#6366F1',
              fontSize: isMobile ? '2rem' : ' 2.125rem'
            }}
          >
            Contracts & Legal Templates
          </Typography>
          <Typography 
            variant="subtitle1" 
            sx={{ 
              color: 'text.secondary',
              maxWidth: 600
            }}
          >
            Professionally drafted legal templates for your business needs. Download and customize instantly.
          </Typography>
        </Box>

        {/* Category Tabs */}
        <Box sx={{ 
          mb: 4,
          position: 'sticky',
          top: 0,
          zIndex: 10,
          bgcolor: 'background.paper',
          boxShadow: 1,
          borderRadius: 2,
          p: 1
        }}>
          <Tabs 
            value={activeTab} 
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTabs-indicator': {
                height: 4,
                borderRadius: 2
              }
            }}
          >
            {categories.map((category, index) => (
              <Tab 
                key={category.id}
                label={
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    px: 1
                  }}>
                    <Typography sx={{ mr: 1, fontSize: '1.2rem' }}>{category.icon}</Typography>
                    <Typography sx={{ 
                      textTransform: 'none',
                      fontWeight: 'medium',
                      fontSize: '0.875rem'
                    }}>
                      {category.name}
                    </Typography>
                  </Box>
                }
                sx={{ 
                  minHeight: 48,
                  minWidth: 'auto',
                  borderRadius: 2,
                  '&.Mui-selected': {
                    color: 'primary.main'
                  }
                }}
              />
            ))}
          </Tabs>
        </Box>
        {/* Documents Grid */}
        {categories.map((category, index) => (
          <Box 
            key={category.id}
            role="tabpanel"
            hidden={activeTab !== index}
            id={`category-tabpanel-${index}`}
            aria-labelledby={`category-tab-${index}`}
          >
            {activeTab === index && (
              <Box sx={{ pt: 2 }}>
                <Typography variant="h5" sx={{ mb: 3 }}>
                  {category.name}
                </Typography>
                
                <Grid container spacing={3}>
                  {category.documents.map((document) => (
                    <Grid item xs={12} sm={6} md={4} key={document.id}>
                      <Card 
                        sx={{ 
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          transition: 'box-shadow 0.3s',
                          '&:hover': {
                            boxShadow: 3
                          }
                        }}
                      >
                        <CardContent sx={{ flexGrow: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar sx={{ mr: 2, bgcolor: 'error.main' }}>
                              <PdfIcon />
                            </Avatar>
                            <Box sx={{ flexGrow: 1 }}>
                              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                {document.title}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {document.description}
                              </Typography>
                            </Box>
                          </Box>
                        </CardContent>
                        
                        <Box sx={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center',
                          p: 2,
                          borderTop: 1,
                          borderColor: 'divider'
                        }}>
                          <Badge 
                            badgeContent={document.downloads} 
                            color="primary"
                            sx={{ 
                              '& .MuiBadge-badge': {
                                right: -10,
                                top: 10,
                                backgroundColor: 'action.selected',
                                color: 'text.primary',
                                fontWeight: 'bold'
                              }
                            }}
                          />
                          
                          <IconButton color="primary">
                            <DownloadIcon />
                          </IconButton>
                        </Box>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </Box>
        ))}
      </Container>
    </Box>
  );
};

export default ContractsPage;