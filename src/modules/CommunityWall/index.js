import React, { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Avatar,
  IconButton,
  TextField,
  Paper,
  styled,
  Tooltip,
  Container,
  Grid,
  Chip,
  Divider
} from '@mui/material';

import {
  Delete as DeleteIcon,
  ChatBubbleOutline as ReplyIcon,
} from '@mui/icons-material';
import {
  Edit as EditIcon,
  Article as ArticleIcon,
  Comment as CommentIcon,
  ThumbUp as ThumbUpIcon,
  Share as ShareIcon,
  Send as SendIcon,
  Image as ImageIcon,
  MoreVert as MoreVertIcon,
  ThumbUp as LikeIcon,
  Videocam as VideoIcon,
  InsertEmoticon as EmojiIcon,
} from '@mui/icons-material';
import Dialogbox from '../Connects/Startups/Dialogbox';

const StyledCard = styled(Card)({
  marginBottom: '16px',
  borderRadius: '16px',
  padding: '16px',
  backgroundColor: '#ffffff',
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.08)',
  transition: 'transform 0.2s, box-shadow 0.2s',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0px 6px 24px rgba(0, 0, 0, 0.12)'
  }
});

const GradientButton = styled(Button)({
  background: 'linear-gradient(45deg, #6366F1 0%, #8B5CF6 100%)',
  color: 'white',
  textTransform: 'none',
  borderRadius: '12px',
  padding: '10px 24px',
  fontSize: '14px',
  fontWeight: 600,
  boxShadow: 'none',
  '&:hover': {
    background: 'linear-gradient(45deg, #5659E5 0%, #7C4DFF 100%)',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
  },
  '&:disabled': {
    background: '#E5E7EB',
    color: '#9CA3AF'
  }
});

const ActionButton = styled(Button)({
  textTransform: 'none',
  borderRadius: '12px',
  padding: '8px 16px',
  fontSize: '14px',
  fontWeight: 500,
  boxShadow: 'none',
  '&:hover': {
    boxShadow: 'none',
    backgroundColor: 'rgba(99, 102, 241, 0.08)'
  }
});

const CommunityWall = () => {
  const [newPost, setNewPost] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [countPost, setcount] = useState(0);
  
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: {
        name: 'Invest (Quantum VC)',
        avatar: 'https://cdn.incubate.com/demo.incubate.com/investors/1c277bb4-69ba-47dc-b6dc-1983d1b5bcd1/logo/d21bd97652bd22b579904d3ec9c68cc8.jpg?tr=w-150,h-150,cm-pad_resize',
      },
      content: 'Exciting news! We just closed our Series B funding round. Looking forward to supporting more innovative startups in the quantum computing space! 🚀',
      time: '4 hours ago',
      reactions: 12,
      comments: [
        "Congratulations! This is huge!",
        "Quantum computing is the future. Would love to connect!"
      ],
      commentInput: '',
      liked: false
    },
    {
      id: 2,
      user: {
        name: 'Arushi (DataFusion)',
        avatar: 'https://cdn.incubate.com/demo.incubate.com/startups/463aee25-16d9-46e8-b65c-65e1d8528592/logo/7dfa9973dbe350bb09887e11280110e1.png?tr=w-150,h-150,cm-pad_resize',
      },
      content: "We're looking for beta testers for our new data visualization platform. If you're interested in transforming how you view analytics, comment below or DM me! #datavisualization #betatesting",
      time: '1 day ago',
      reactions: 8,
      comments: ["I'd love to test it out!", "Our team could really use this. Sending you a DM!"],
      commentInput: '',
      liked: true
    },
  ]);

  const cardConfigs = [
    {
      title: "Connect Requests",
      value: "5",
      icon: "user",
      color: "#6366F1"
    },
    {
      title: "Unread Messages",
      value: "12",
      icon: "message",
      color: "#10B981"
    },
    {
      title: "Mentor Hours",
      value: "3",
      icon: "user",
      color: "#F59E0B"
    },
    {
      title: "Documents",
      value: "7",
      icon: "message",
      color: "#EC4899"
    }
  ];

  const handlePostSubmit = () => {
    if (newPost.trim() === '') return;
    const newPostObj = {
      id: posts.length + 1,
      user: {
        name: 'Current User',
        avatar: '',
      },
      content: newPost,
      time: 'Just now',
      reactions: 0,
      comments: [],
      commentInput: '',
      liked: false
    };
    setPosts([newPostObj, ...posts]);
    setcount(countPost + 1);
    setNewPost('');
  };

  const handleCommentInputChange = (postId, value) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === postId ? { ...post, commentInput: value } : post
      )
    );
  };

  const handleAddComment = (postId) => {
    setPosts(prev =>
      prev.map(post => {
        if (post.id === postId && post.commentInput.trim()) {
          return {
            ...post,
            comments: [...post.comments, post.commentInput.trim()],
            commentInput: '',
          };
        }
        return post;
      })
    );
  };

  const handleLikePost = (postId) => {
    setPosts(prev =>
      prev.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            reactions: post.liked ? post.reactions - 1 : post.reactions + 1,
            liked: !post.liked
          };
        }
        return post;
      })
    );
  };

  return (
    <Box sx={{ backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
      {/* Top Bar */}
      <Box sx={{ 
        py: 3, 
        backgroundColor: '#ffffff',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        borderBottom: '1px solid #E5E7EB'
      }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h4" sx={{ 
              fontWeight: '700',
              fontSize: '1.75rem',
              background: 'linear-gradient(45deg, #6366F1 0%, #8B5CF6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Community Wall
            </Typography>
            <GradientButton
              startIcon={<EditIcon />}
              onClick={() => setOpenDialog(true)}
            >
              Create Post
            </GradientButton>
          </Box>
        </Container>
      </Box>

      {/* Content */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '16px',
                backgroundColor: '#ffffff',
                boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.08)',
                border: '1px solid #E5E7EB'
              }}
            >
              <Typography variant="h6" fontWeight={700} gutterBottom sx={{ color: '#111827' }}>
                Your Activity
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  p: 2,
                  borderRadius: '12px',
                  backgroundColor: '#F3F4F6',
                  '&:hover': {
                    backgroundColor: '#E5E7EB'
                  }
                }}>
                  <ArticleIcon sx={{ color: '#6366F1' }} />
                  <Typography sx={{ fontWeight: 500 }}>My Posts ({countPost})</Typography>
                </Box>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  p: 2,
                  borderRadius: '12px',
                  backgroundColor: '#F3F4F6',
                  '&:hover': {
                    backgroundColor: '#E5E7EB'
                  }
                }}>
                  <CommentIcon sx={{ color: '#10B981' }} />
                  <Typography sx={{ fontWeight: 500 }}>My Comments</Typography>
                </Box>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  p: 2,
                  borderRadius: '12px',
                  backgroundColor: '#F3F4F6',
                  '&:hover': {
                    backgroundColor: '#E5E7EB'
                  }
                }}>
                  <ThumbUpIcon sx={{ color: '#EC4899' }} />
                  <Typography sx={{ fontWeight: 500 }}>My Reactions</Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" fontWeight={700} gutterBottom sx={{ color: '#111827' }}>
                Quick Stats
              </Typography>
              
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {cardConfigs.map((card, index) => (
                  <Grid item xs={6} key={index}>
                    <Paper sx={{ 
                      p: 2, 
                      borderRadius: '12px',
                      backgroundColor: `${card.color}10`,
                      borderLeft: `4px solid ${card.color}`
                    }}>
                      <Typography variant="body2" sx={{ color: '#6B7280', fontWeight: 500 }}>
                        {card.title}
                      </Typography>
                      <Typography variant="h5" sx={{ color: '#111827', fontWeight: 700, mt: 1 }}>
                        {card.value}
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Grid>

          {/* Main Wall */}
          <Grid item xs={12} md={8}>
            {/* Create Post Card */}
            <StyledCard>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ width: 48, height: 48, mr: 2 }} />
                <Typography fontWeight={600}>What's on your mind?</Typography>
              </Box>
              
              <TextField
                fullWidth
                multiline
                minRows={3}
                maxRows={6}
                value={newPost}
                onChange={e => setNewPost(e.target.value)}
                placeholder="Share your thoughts, ideas, or questions with the community..."
                variant="outlined"
                sx={{ mb: 2 }}
                InputProps={{
                  sx: {
                    borderRadius: '12px',
                    backgroundColor: '#F9FAFB'
                  }
                }}
              />
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <ActionButton
                    startIcon={<ImageIcon sx={{ color: '#10B981' }} />}
                    variant="outlined"
                    sx={{ borderColor: '#E5E7EB' }}
                  >
                    Photo
                  </ActionButton>
                  <ActionButton
                    startIcon={<VideoIcon sx={{ color: '#EC4899' }} />}
                    variant="outlined"
                    sx={{ borderColor: '#E5E7EB' }}
                  >
                    Video
                  </ActionButton>
                  <ActionButton
                    startIcon={<EmojiIcon sx={{ color: '#F59E0B' }} />}
                    variant="outlined"
                    sx={{ borderColor: '#E5E7EB' }}
                  >
                    Feeling
                  </ActionButton>
                </Box>
                
                <GradientButton
                  onClick={handlePostSubmit}
                  disabled={!newPost.trim()}
                >
                  Post
                </GradientButton>
              </Box>
            </StyledCard>

            {/* Posts */}
            {posts.map((post) => (
              <StyledCard key={post.id}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar src={post.user.avatar} sx={{ width: 48, height: 48, mr: 2 }} />
                  <Box>
                    <Typography variant="subtitle1" fontWeight={700}>
                      {post.user.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {post.time} • <Chip label="Public" size="small" sx={{ height: '18px', fontSize: '0.65rem' }} />
                    </Typography>
                  </Box>
                  <Box sx={{ ml: 'auto' }}>
                    <IconButton>
                      <MoreVertIcon />
                    </IconButton>
                  </Box>
                </Box>

                <Typography sx={{ mb: 2, fontSize: '1.05rem', lineHeight: '1.6' }}>
                  {post.content}
                </Typography>

                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  mb: 2,
                  px: 1
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      backgroundColor: '#6366F1',
                      color: 'white',
                      fontSize: '0.75rem',
                      mr: 1
                    }}>
                      {post.reactions}
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      reactions
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    {post.comments.length} comments
                  </Typography>
                </Box>

                <Divider sx={{ my: 1 }} />

                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-around',
                  py: 1
                }}>
                  <ActionButton
                    startIcon={<LikeIcon sx={{ color: post.liked ? '#6366F1' : '#6B7280' }} />}
                    onClick={() => handleLikePost(post.id)}
                    sx={{ color: post.liked ? '#6366F1' : '#6B7280' }}
                  >
                    Like
                  </ActionButton>
                  <ActionButton
                    startIcon={<CommentIcon sx={{ color: '#6B7280' }} />}
                    sx={{ color: '#6B7280' }}
                  >
                    Comment
                  </ActionButton>
                  <ActionButton
                    startIcon={<ShareIcon sx={{ color: '#6B7280' }} />}
                    sx={{ color: '#6B7280' }}
                  >
                    Share
                  </ActionButton>
                </Box>

                <Divider sx={{ my: 1 }} />

                {/* Comments */}
                {post.comments.length > 0 && (
                  <Box sx={{ 
                    backgroundColor: '#F9FAFB',
                    borderRadius: '12px',
                    p: 2,
                    mt: 2
                  }}>
                    {post.comments.map((cmt, idx) => (
                      <Box key={idx} sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Avatar sx={{ width: 32, height: 32 }}>
                              {post.user.name.charAt(0)}
                            </Avatar>
                            <Box>
                              <Typography fontWeight={600} fontSize={14}>
                                {post.user.name.split(' ')[0]}
                              </Typography>
                              <Typography fontSize={13} color="text.secondary">
                                {cmt}
                              </Typography>
                            </Box>
                          </Box>
                          <IconButton
                            onClick={() => {
                              const updatedComments = post.comments.filter((_, i) => i !== idx);
                              setPosts(prev =>
                                prev.map(p =>
                                  p.id === post.id ? { ...p, comments: updatedComments } : p
                                )
                              );
                            }}
                            size="small"
                            sx={{ color: '#9CA3AF' }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                )}

                {/* Comment input */}
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                  <Avatar sx={{ width: 40, height: 40, mr: 2 }} />
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Write a comment..."
                    value={post.commentInput}
                    onChange={(e) => handleCommentInputChange(post.id, e.target.value)}
                    InputProps={{
                      sx: {
                        borderRadius: '20px',
                        backgroundColor: '#F3F4F6'
                      },
                      endAdornment: (
                        <Tooltip title="Comment">
                          <IconButton 
                            onClick={() => handleAddComment(post.id)}
                            disabled={!post.commentInput.trim()}
                            sx={{ 
                              color: post.commentInput.trim() ? '#6366F1' : '#9CA3AF'
                            }}
                          >
                            <SendIcon />
                          </IconButton>
                        </Tooltip>
                      ),
                    }}
                  />
                </Box>
              </StyledCard>
            ))}
          </Grid>
        </Grid>
      </Container>

      <Dialogbox open={openDialog} handleClose={() => setOpenDialog(false)} />
    </Box>
  );
};

export default CommunityWall;