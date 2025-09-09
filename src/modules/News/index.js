import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Grid,
  Paper,
  InputAdornment,
  TextField,
  AppBar,
  Toolbar,
  Avatar,
  Chip,
  Divider
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LinkIcon from '@mui/icons-material/Link';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ScheduleIcon from '@mui/icons-material/Schedule';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';

const newsData = [
  {
    title: "Deep tech in focus as Startup India enters phase-II on January 16",
    source: "economictimes.indiatimes.com",
    summary: "The government will launch the second phase of Startup India programme on January 16 with a focus on deep technology startups, said officials. These startups will work in areas including semiconductor chips and related research and design areas, quantum and high-performance computing, artificial intelligence and cybersecurity, they said...",
    link: "https://economictimes.indiatimes.com/tech/startups/deep-tech-in-focus-as-startup-india-enters-phase-ii-on-january-16/articleshow/106617679.cms?from=mdr",
    favicon: "https://www.google.com/s2/favicons?domain=economictimes.indiatimes.com&sz=128",
    category: "Tech Policy",
    time: "2 hours ago"
  },
  {
    title: "Backed by Mayo Clinic and Microsoft, a nonprofit forms to test AI tools used in health care",
    source: "www.statnews.com",
    summary: "A group of academic hospitals and technology companies will form a new nonprofit venture to oversee a nationwide network of laboratories to test artificial intelligence tools designed for use in health care...",
    link: "https://www.statnews.com/2024/01/08/ai-tools-health-care-nonprofit-chai-artificial-intelligence/",
    favicon: "https://www.google.com/s2/favicons?domain=www.statnews.com&sz=128",
    category: "Health Tech",
    time: "5 hours ago"
  },
  {
    title: "2024 Tech Trends: Maturing Waves in AI, Automation, and Beyond",
    source: "www.linkedin.com",
    summary: "Welcome to the dawn of 2024, where the echoes of 2023's transitional year linger. As humanity cautiously stepped into a post-pandemic era, the ground beneath us still trembled with caution. Economic recessions, surging inflation, and geopolitical turmoil created a whirlpool of challenges, prompting a reevaluation of priorities across various sectors.",
    link: "https://www.linkedin.com/pulse/2024-tech-trends-maturing-waves-ai-automation-beyond-yoav-yeger-4lfbc/",
    favicon: "https://www.google.com/s2/favicons?domain=www.linkedin.com&sz=128",
    category: "Trends",
    time: "1 day ago"
  },
  {
    title: "Startups in India to increase 10 times in the next 4-5 yrs: MoS Rajeev Chandrasekhar",
    source: "www.businesstoday.in",
    summary: "Chandrasekhar highlighted India's remarkable progress in building unicorns and startups and how they have successfully entered areas in emerging technology such as AI Web 3 and deep tech.",
    link: "https://www.businesstoday.in/entrepreneurship/news/story/startups-in-india-to-increase-10-times-in-the-next-4-5-yrs-mos-rajeev-chandrasekhar-389930-2023-07-16",
    favicon: "https://www.google.com/s2/favicons?domain=www.businesstoday.in&sz=128",
    category: "Startups",
    time: "2 days ago"
  }
];

const categories = ["All", "Tech Policy", "Health Tech", "Trends", "Startups", "AI", "Blockchain"];

const NewsCard = ({ title, source, summary, link, favicon, category, time }) => (
  <Card sx={{ 
    mb: 3, 
    height: '100%', 
    display: 'flex', 
    flexDirection: 'column',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    transition: 'transform 0.3s, box-shadow 0.3s',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 8px 24px rgba(0,0,0,0.12)'
    }
  }}>
    <CardContent sx={{ flexGrow: 1, p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
        <Avatar 
          src={favicon} 
          sx={{ 
            width: 50, 
            height: 50, 
            mr: 2,
            border: '2px solid #e0e0e0'
          }} 
        />
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <Chip 
              label={category} 
              size="small" 
              sx={{ 
                mr: 1,
                backgroundColor: '#f0f7ff',
                color: '#1976d2',
                fontWeight: '600'
              }} 
            />
            <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
              <ScheduleIcon sx={{ fontSize: '14px', mr: 0.5 }} />
              {time}
            </Typography>
          </Box>
          <Typography variant="h6" component="h2" gutterBottom sx={{ fontWeight: '600' }}>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            <b>Source:</b> {source}
          </Typography>
          <Typography 
            variant="body1" 
            color="text.secondary" 
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              mb: 2,
              lineHeight: '1.6'
            }}
          >
            {summary}
          </Typography>
        </Box>
      </Box>
    </CardContent>
    <CardActions sx={{ 
      justifyContent: 'space-between', 
      p: 2, 
      borderTop: '1px solid rgba(0,0,0,0.08)',
      bgcolor: 'rgba(245, 248, 255, 0.5)'
    }}>
      <Button
        size="small"
        startIcon={<BookmarkBorderIcon />}
        sx={{ color: 'text.secondary' }}
      >
        Save
      </Button>
      <Button
        size="small"
        variant="contained"
        endIcon={<LinkIcon />}
        href={link}
        target="_blank"
        sx={{
          backgroundColor: '#1976d2',
          '&:hover': {
            backgroundColor: '#1565c0'
          }
        }}
      >
        Read article
      </Button>
    </CardActions>
  </Card>
);

const NewsFeed = () => {
  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh',
      backgroundColor: '#f9fbfd'
    }}>
      <AppBar 
        position="sticky" 
        elevation={0} 
        sx={{ 
          bgcolor: 'white',
          borderBottom: '1px solid rgba(0,0,0,0.08)'
        }}
      >
        <Toolbar sx={{ py: 2 }}>
          <Typography 
            variant="h4" 
            component="h1" 
            sx={{ 
              flexGrow: 1,
              fontWeight: '700',
              background: 'linear-gradient(45deg, #1976d2, #00b0ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            TechPulse
          </Typography>
          <TextField
            placeholder="Search news..."
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
              sx: {
                borderRadius: '50px',
                backgroundColor: 'rgba(0,0,0,0.03)',
                '& fieldset': {
                  border: 'none'
                }
              }
            }}
            sx={{ width: 300 }}
          />
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4, flexGrow: 1 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            {newsData.map((news, index) => (
              <NewsCard
                key={index}
                title={news.title}
                source={news.source}
                summary={news.summary}
                link={news.link}
                favicon={news.favicon}
                category={news.category}
                time={news.time}
              />
            ))}
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper 
              sx={{ 
                p: 3, 
                borderRadius: '12px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                position: 'sticky',
                top: 20
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <FilterAltOutlinedIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: '600' }}>
                  Filters
                </Typography>
              </Box>
              
              <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>
                Categories
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                {categories.map((category, index) => (
                  <Chip
                    key={index}
                    label={category}
                    clickable
                    variant={index === 0 ? 'filled' : 'outlined'}
                    color={index === 0 ? 'primary' : 'default'}
                  />
                ))}
              </Box>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>
                Trending Topics
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {['AI Regulation', 'Quantum Computing', 'Web3', 'Space Tech', 'Climate Tech'].map((topic, index) => (
                  <Chip
                    key={index}
                    label={topic}
                    clickable
                    variant="outlined"
                    icon={<TrendingUpIcon sx={{ fontSize: '16px' }} />}
                  />
                ))}
              </Box>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>
                Newsletter
              </Typography>
              <TextField
                fullWidth
                placeholder="Your email"
                size="small"
                sx={{ mb: 1 }}
              />
              <Button 
                fullWidth 
                variant="contained"
                sx={{
                  backgroundColor: '#1976d2',
                  '&:hover': {
                    backgroundColor: '#1565c0'
                  }
                }}
              >
                Subscribe
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default NewsFeed;