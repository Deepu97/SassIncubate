import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  AppBar,
  Toolbar,
  TextField,
  Grid,
  Paper,
} from '@mui/material';
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
import SearchIcon from '@mui/icons-material/Search';
import YouTubeIcon from '@mui/icons-material/YouTube';

const videoData = [
  {
    title: "Where to find best DeepTech investment opportunities - Chirag Gupta, Managing Partner at 8X Ventures",
    source: "www.youtube.com",
    speakers: "Dr. Sunil Shekhawat, Mr. Chirag Gupta",
    thumbnail: "https://img.youtube.com/vi/oYzPpAf350Q/maxresdefault.jpg",
    videoId: "oYzPpAf350Q"
  },
  {
    title: "Unboxing opportunities in spacetech: Dr. Sunil in talks with Mr. Tushar, Co-Founder at Manastu Space",
    source: "www.youtube.com",
    speakers: "Dr. Sunil Shekhawat, Mr. Tushar Jadhav",
    thumbnail: "https://img.youtube.com/vi/UJKGhQ-KVBE/maxresdefault.jpg",
    videoId: "UJKGhQ-KVBE"
  },
  {
    title: "DeepTech Tales feat. Smartail",
    source: "www.youtube.com",
    speakers: "Aslam Sherieff",
    thumbnail: "https://img.youtube.com/vi/bo9jPm1sbl4/maxresdefault.jpg",
    videoId: "bo9jPm1sbl4"
  },
  {
    title: "Startup Stories : Swapp Design",
    source: "www.youtube.com",
    speakers: "Buddhabrata Chakravorty, Pathi Mohan Rao",
    thumbnail: "https://img.youtube.com/vi/6jgYy0p8yzg/maxresdefault.jpg",
    videoId: "6jgYy0p8yzg"
  }
];

const VideoCard = ({ title, source, speakers, thumbnail, videoId }) => (
  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <Box sx={{ position: 'relative' }}>
      <CardMedia
        component="img"
        height="200"
        image={thumbnail}
        alt={title}
      />
      <Box sx={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '50%',
        background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)'
      }} />
      <IconButton
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'white',
          backgroundColor: 'primary.main',
          '&:hover': {
            backgroundColor: 'primary.dark',
          },
        }}
        size="large"
        onClick={() => window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank')}
      >
        <PlayCircleFilledWhiteIcon fontSize="large" />
      </IconButton>
    </Box>
    <CardContent sx={{ flexGrow: 1 }}>
      <Typography 
        gutterBottom 
        variant="h6" 
        component="h3"
        sx={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          minHeight: '64px'
        }}
      >
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        <Box component="span" sx={{ fontWeight: 'bold', color: 'text.primary' }}>Courtesy:</Box> {source}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        <Box component="span" sx={{ fontWeight: 'bold', color: 'text.primary' }}>Speaker:</Box> {speakers}
      </Typography>
    </CardContent>
  </Card>
);

const VideosPage = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
   
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold',color:"#6366F1" }}>
              Videos
            </Typography>
            <TextField
              placeholder="Search videos..."
              size="small"
           
              sx={{ width: 300 }}
            />
          </Toolbar>
        </Container>
      

      <Container maxWidth="xl" sx={{ py: 4, flexGrow: 1 }}>
        <Grid container spacing={3}>
          {videoData.map((video, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <VideoCard
                title={video.title}
                source={video.source}
                speakers={video.speakers}
                thumbnail={video.thumbnail}
                videoId={video.videoId}
              />
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box component="footer" sx={{ bgcolor: 'background.paper', py: 3 }}>
        <Container maxWidth="xl">
          <Typography variant="body2" color="text.secondary" align="center">
            © {new Date().getFullYear()} Video Platform. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default VideosPage;