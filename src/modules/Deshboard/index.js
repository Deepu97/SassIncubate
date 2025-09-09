import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Avatar,
  IconButton,
  Button,
  Divider,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Chip,
  Badge,
  Tabs,
  Tab,
  TextField,
  InputAdornment
} from '@mui/material';
import {
  Search as SearchIcon,
  Edit as EditIcon,
  PersonAdd as PersonAddIcon,
  ChatBubble as ChatIcon,
  Image as ImageIcon,
  Event as EventIcon,
  Notifications as NotificationsIcon,
  ArrowForward as ArrowForwardIcon,
  Warning as WarningIcon
} from '@mui/icons-material';

const Dashboard = () => {
  const [tabValue, setTabValue] = React.useState(0);
  const [meetingTabValue, setMeetingTabValue] = React.useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleMeetingTabChange = (event, newValue) => {
    setMeetingTabValue(newValue);
  };

  const recommendedStartups = [
    {
      name: 'Powerk',
      logo: 'https://cdn.incubate.com/demo.incubate.com/startups/1d03fac7-51de-4ac4-9447-d5c257db0e6d/logo/6f2df5e8893423de6a69dc5a1a337fd8.png?tr=w-300,h-300,cm-pad_resize',
      tags: ['Entertainment & Media', 'Electric Vehicles'],
      stage: 'MVP or POC',
      funding: 'Bootstrapped'
    },
    {
      name: 'Qikod',
      logo: 'https://cdn.incubate.com/demo.incubate.com/startups/ec022293-aacc-40e0-9b8a-632a0f63bdac/logo/f121fdb3653b4fe331500f31ec41c1ed.jpeg?tr=w-300,h-300,cm-pad_resize',
      tags: ['Infrastructure', 'Hardware', 'Enterprise SaaS'],
      stage: 'Idea',
      funding: 'Bootstrapped'
    },
    {
      name: 'Quikod',
      logo: 'https://cdn.incubate.com/demo.incubate.com/startups/5f881c33-2349-455b-9567-2171485c4289/logo/b79e837d7adf321968c361d677339cb2.png?tr=w-300,h-300,cm-pad_resize',
      tags: ['Hardware', 'Energy', 'Gaming'],
      stage: 'Idea',
      funding: 'Bootstrapped',
      coInvesting: true
    }
  ];

  const newsItems = [
    {
      title: 'Deep tech in focus as Startup India enters phase-II on January 16',
      source: 'economictimes.indiatimes.com',
      excerpt: 'The government will launch the second phase of Startup India programme on January 16 with a focus on deep technology startups...',
      favicon: 'https://www.google.com/s2/favicons?domain=economictimes.indiatimes.com&sz=128',
      link: 'https://economictimes.indiatimes.com/tech/startups/deep-tech-in-focus-as-startup-india-enters-phase-ii-on-january-16/articleshow/106617679.cms?from=mdr'
    },
    {
      title: 'Backed by Mayo Clinic and Microsoft, a nonprofit forms to test AI tools used in health care',
      source: 'www.statnews.com',
      excerpt: 'A group of academic hospitals and technology companies will form a new nonprofit venture to oversee a nationwide network of laboratories...',
      favicon: 'https://www.google.com/s2/favicons?domain=www.statnews.com&sz=128',
      link: 'https://www.statnews.com/2024/01/08/ai-tools-health-care-nonprofit-chai-artificial-intelligence/'
    }
  ];

  const connections = [
    {
      name: 'SyncCore',
      contact: 'Namit Sharma',
      logo: 'https://cdn.incubate.com/demo.incubate.com/startups/d1d91052-334b-4f0f-bc91-e1be91c455d5/logo/60628979ec32294a48b36b2cc6b2d4c3.png?tr=w-100,h-100',
      type: 'STARTUP'
    },
    {
      name: 'FreshFruits',
      contact: 'RajaRam',
      logo: 'https://cdn.incubate.com/demo.incubate.com/startups/d1adaa1c-4b2f-4439-89a8-8ddde2c98f49/logo/e7bd9d0621d45d7e42339145977c4bd2.jpg?tr=w-100,h-100',
      type: 'STARTUP'
    }
  ];

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      {/* Header Section */}
      <Paper sx={{ p: 3, mb: 3, backgroundColor: '#FFF3E0' }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h5" gutterBottom>Good Morning</Typography>
            <Typography variant="h3" color="primary">Invest</Typography>
            <Box sx={{ width: '100%', maxWidth: 500, my: 3 }}>
              <TextField
                fullWidth
                placeholder="Search for a startup, investor etc..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
          </Grid>
          <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Box sx={{ position: 'relative', textAlign: 'center' }}>
              {/* Placeholder for the chart */}
              <Box sx={{ 
                width: 123, 
                height: 131, 
                bgcolor: 'rgba(237,124,49,0.85)', 
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Typography variant="h4" color="white">100%</Typography>
              </Box>
              <Typography variant="h6" sx={{ mt: 1 }}>100%</Typography>
            </Box>
            <Button 
              variant="contained" 
              color="primary" 
              size="small" 
              startIcon={<EditIcon />}
              sx={{ mt: 2 }}
            >
              Edit profile
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Stats Section */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3} md={2}>
          <Paper sx={{ p: 2, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h4" color="text.secondary">0</Typography>
              <Avatar sx={{ bgcolor: 'grey.300' }}>
                <PersonAddIcon color="action" />
              </Avatar>
            </Box>
            <Typography variant="body1">Connect Requests</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} sm={3} md={2}>
          <Paper sx={{ p: 2, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h4" color="text.secondary">2</Typography>
              <Avatar sx={{ bgcolor: 'primary.main' }}>
                <ChatIcon color="white" />
              </Avatar>
            </Box>
            <Typography variant="body1">Unread Messages</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Main Content */}
      <Grid container spacing={3}>
        {/* Left Column */}
        <Grid item xs={12} lg={8}>
          {/* Post Form */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ minHeight: 130, border: '1px solid #ccc', borderRadius: 1, p: 1 }}>
              <Typography color="text.secondary">What's in your mind today?</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
              <Button variant="contained" color="secondary" disabled>
                Post
              </Button>
              <IconButton>
                <ImageIcon />
              </IconButton>
            </Box>
          </Paper>

          {/* Recommendations */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
              <Tabs value={0}>
                <Tab label="Recommendations" />
                <Tab label="Startup" sx={{ ml: 'auto' }} />
              </Tabs>
            </Box>
            
            <Grid container spacing={3}>
              {recommendedStartups.map((startup, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card sx={{ position: 'relative' }}>
                    {startup.coInvesting && (
                      <Chip 
                        label="CO-INVESTING" 
                        color="primary" 
                        size="small" 
                        sx={{ 
                          position: 'absolute', 
                          top: 10, 
                          right: 10,
                          zIndex: 1 
                        }} 
                      />
                    )}
                    <CardMedia
                      component="img"
                      height="140"
                      image={startup.logo}
                      alt={startup.name}
                    />
                    <CardContent>
                      <Typography gutterBottom variant="h6" component="div">
                        {startup.name}
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1 }}>
                        {startup.tags.map((tag, i) => (
                          <Chip key={i} label={tag} size="small" sx={{ bgcolor: 'rgba(0,0,0,0.1)' }} />
                        ))}
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Chip label={startup.stage} size="small" variant="outlined" />
                        <Chip label={startup.funding} size="small" variant="outlined" />
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Paper>

          {/* Resources */}
          <Paper sx={{ p: 3 }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
              <Tabs value={0}>
                <Tab label="Resources" />
                <Tab label="News" sx={{ ml: 'auto' }} />
                <Tab label="Reports & Downloads" />
                <Tab label="Videos" />
              </Tabs>
            </Box>
            
            {newsItems.map((news, index) => (
              <Card key={index} sx={{ mb: 3 }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex' }}>
                      <Avatar src={news.favicon} sx={{ mr: 2 }} />
                      <Box>
                        <Typography variant="h6">{news.title}</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          <b>Courtesy:</b> {news.source}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {news.excerpt}
                        </Typography>
                      </Box>
                    </Box>
                    <Button 
                      variant="contained" 
                      color="primary" 
                      size="small" 
                      href={news.link}
                      target="_blank"
                    >
                      Visit link
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            ))}
            
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Button variant="outlined" endIcon={<ArrowForwardIcon />}>
                View all
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Right Column */}
        <Grid item xs={12} lg={4}>
          {/* Connections */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Tabs value={tabValue} onChange={handleTabChange} sx={{ mb: 2 }}>
              <Tab label="My Connections" />
              <Tab label="Pending Requests" />
            </Tabs>
            
            {connections.map((connection, index) => (
              <Box key={index} sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Avatar src={connection.logo} sx={{ mr: 2 }} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="subtitle1">{connection.name}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Typography variant="body2" sx={{ mr: 1 }}>{connection.contact}</Typography>
                      <Chip label={connection.type} size="small" />
                    </Box>
                  </Box>
                  <IconButton>
                    <ChatIcon />
                  </IconButton>
                </Box>
                <Divider sx={{ my: 2 }} />
              </Box>
            ))}
            
            <Button 
              variant="outlined" 
              fullWidth 
              endIcon={<ArrowForwardIcon />}
              sx={{ mt: 2 }}
            >
              View All
            </Button>
          </Paper>

          {/* Meetings */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Tabs value={meetingTabValue} onChange={handleMeetingTabChange} sx={{ mb: 2 }}>
              <Tab label="Upcoming Meetings" />
              <Tab label="Meeting Requests" />
            </Tabs>
            
            <Box sx={{ textAlign: 'center', my: 5 }}>
              <WarningIcon sx={{ fontSize: 60 }} />
              <Typography variant="h6" sx={{ mt: 2 }} color="text.secondary">
                No meetings found
              </Typography>
            </Box>
          </Paper>

          {/* Events */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Upcoming Events</Typography>
            
            <Box sx={{ textAlign: 'center', my: 5 }}>
              <WarningIcon sx={{ fontSize: 60 }} />
              <Typography variant="h6" sx={{ mt: 2 }} color="text.secondary">
                No events found
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;