import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Tab,
  Tabs,
  Grid,
  Paper,
  Avatar,
  Chip,
  Divider,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { ArrowForward, OpenInNew } from '@mui/icons-material';

const newsItems = [
  {
    title: 'Deep tech in focus as Startup India enters phase-II on January 16',
    source: 'economictimes.indiatimes.com',
    excerpt: 'The government will launch the second phase of Startup India programme on January 16 with a focus on deep technology startups...',
    favicon: 'https://www.google.com/s2/favicons?domain=economictimes.indiatimes.com&sz=128',
    link: 'https://economictimes.indiatimes.com/tech/startups/deep-tech-in-focus-as-startup-india-enters-phase-ii-on-january-16/articleshow/106617679.cms?from=mdr',
    category: 'Technology',
    date: '2 hours ago'
  },
  {
    title: 'Backed by Mayo Clinic and Microsoft, a nonprofit forms to test AI tools used in health care',
    source: 'www.statnews.com',
    excerpt: 'A group of academic hospitals and technology companies will form a new nonprofit venture to oversee a nationwide network of laboratories...',
    favicon: 'https://www.google.com/s2/favicons?domain=www.statnews.com&sz=128',
    link: 'https://www.statnews.com/2024/01/08/ai-tools-health-care-nonprofit-chai-artificial-intelligence/',
    category: 'Healthcare',
    date: '1 day ago'
  }
];

export default function News() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  return (
   
        <Paper 
          sx={{ 
            p: { xs: 2, sm: 3 },
            
            borderRadius: 4,
            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.08)',
            background: 'linear-gradient(to bottom, #ffffff, #f9f9f9)'
          }}
        >
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3, }}>
            <Tabs 
              value={1} 
              variant={isMobile ? 'scrollable' : 'standard'}
              scrollButtons="auto"
              sx={{
                '& .MuiTab-root': {
                  minWidth: 'unset',
                  px: 2,
                  textTransform: 'capitalize',
                  fontSize: '0.95rem',
                  fontWeight: 500
                },
                '& .Mui-selected': {
                  color: theme.palette.primary.main,
                  fontWeight: 600
                }
              }}
            >
              <Tab label="Resources" />
              <Tab label="News" sx={{ ml: isMobile ? 0 : 'auto' }} />
              {/* <Tab label="Reports & Downloads" />
              <Tab label="Videos" /> */}
            </Tabs>
          </Box>
          
          <Box sx={{ mb: 2 }}>
            <Typography variant="h5" fontWeight="bold" sx={{ mb: 1 }}>
              Latest Updates
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Stay informed with the most recent news in technology and healthcare
            </Typography>
          </Box>
          
          <Divider sx={{ my: 2 }} />
          
          {newsItems.map((news, index) => (
            <React.Fragment key={index}>
              <Card 
                sx={{ 
                  mb: 3, 
                  borderRadius: 3,
                  boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.05)',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0px 5px 15px rgba(0, 0, 0, 0.1)'
                  }
                }}
              >
                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                  <Box sx={{ 
                    display: 'flex', 
                    flexDirection: { xs: 'column', sm: 'row' },
                    justifyContent: 'space-between',
                    gap: 2
                  }}>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <Avatar 
                        src={news.favicon} 
                        sx={{ 
                          width: 40, 
                          height: 40,
                          alignSelf: 'center',
                          boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.1)'
                        }} 
                      />
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <Chip 
                            label={news.category} 
                            size="small" 
                            sx={{ 
                              backgroundColor: theme.palette.primary.light,
                              color: theme.palette.primary.dark,
                              fontWeight: 500,
                              fontSize: '0.65rem',
                              height: 20
                            }} 
                          />
                          <Typography 
                            variant="caption" 
                            color="text.secondary"
                            sx={{ fontSize: '0.7rem' }}
                          >
                            {news.date}
                          </Typography>
                        </Box>
                        <Typography 
                          variant="h6" 
                          sx={{ 
                            fontWeight: 600,
                            mb: 1,
                            fontSize: { xs: '1rem', sm: '1.1rem' }
                          }}
                        >
                          {news.title}
                        </Typography>
                        <Typography 
                          variant="body2" 
                          color="text.secondary" 
                          sx={{ 
                            mb: 1,
                            fontSize: '0.85rem',
                            lineHeight: 1.5
                          }}
                        >
                          {news.excerpt}
                        </Typography>
                        <Typography 
                          variant="caption" 
                          color="text.secondary" 
                          sx={{ 
                            display: 'block',
                            fontStyle: 'italic',
                            fontSize: '0.75rem'
                          }}
                        >
                          Source: {news.source}
                        </Typography>
                      </Box>
                    </Box>
                    <Button 
                      variant="outlined" 
                      color="primary" 
                      size="small" 
                      href={news.link}
                      target="_blank"
                      endIcon={<OpenInNew sx={{ fontSize: '1rem' }} />}
                      sx={{ 
                        alignSelf: { xs: 'flex-start', sm: 'center' },
                        mt: { xs: 1, sm: 0 },
                        px: 2,
                        py: 1,
                        borderRadius: 2,
                        textTransform: 'none',
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        borderWidth: 1.5,
                        '&:hover': {
                          borderWidth: 1.5
                        }
                      }}
                    >
                      Read more
                    </Button>
                  </Box>
                </CardContent>
              </Card>
              {index < newsItems.length - 1 && (
                <Divider sx={{ mx: 3, borderStyle: 'dashed' }} />
              )}
            </React.Fragment>
          ))}
          
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Button 
              variant="outlined" 
              color="primary"
              endIcon={<ArrowForward />}
              sx={{ 
                px: 4,
                py: 1,
                borderRadius: 3,
                textTransform: 'none',
                fontWeight: 500,
                borderWidth: 2,
                '&:hover': {
                  borderWidth: 2,
                  backgroundColor: theme.palette.primary.light,
                  color: theme.palette.primary.dark
                }
              }}
            >
              View all news
            </Button>
          </Box>
        </Paper>
     
  );
}