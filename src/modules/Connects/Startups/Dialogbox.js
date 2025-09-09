import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  styled,
  Box,
  Card,
  Button
} from '@mui/material';
import {
  Image as ImageIcon,
  LiveTv as StreamingIcon
} from '@mui/icons-material';

const StyledCard = styled(Card)({
  boxShadow: 'none',
  borderRadius: '8px',
  padding: '16px',
  backgroundColor: '#fff'
});

const ActionButton = styled(Button)({
  textTransform: 'none',
  borderRadius: '20px',
  padding: '6px 12px',
  fontSize: '14px',
  fontWeight: 500,
  boxShadow: 'none',
  '&:hover': {
    boxShadow: 'none'
  }
});
const Dialogbox = ({ open, handleClose }) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    console.log('Message sent:', message);
    setMessage();
    handleClose();
  };

  const handleCancel = () => {
    setMessage('');
    handleClose();
  };
  const [postText, setPostText] = useState('');

  const handlePostChange = (event) => {
    setPostText(event.target.value);
  };

  const handleSubmit = () => {
    console.log('Post submitted:', postText);
    setPostText('');
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose}  PaperProps={{
        style: {
          width: '40rem',
          height: '15rem', // or any desired height
          padding: '1rem'
        }
      }}>
       <StyledCard>
      <TextField
        fullWidth
        multiline
        minRows={3}
        maxRows={6}
        value={postText}
        onChange={handlePostChange}
        placeholder="Share what you are thinking here..."
        variant="outlined"
        sx={{
          '& .MuiOutlinedInput-root': {
            padding: '8px',
            '& textarea': {
              fontSize: '14px'
            }
          },
          mb: 2
        }}
      />
      
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <ActionButton 
            startIcon={<ImageIcon sx={{color:"green"}} />}
            variant="text"
            color="inherit"
            style={{backgroundColor:"rgba(176, 189, 201, 0.16)"}}
          >
            Image/Video
          </ActionButton>
          
         
        </Box>
        
        <ActionButton
          onClick={handleSubmit}
          disabled={!postText.trim()}
        style={{backgroundColor:"black", color:"white"}}
        >
          Post
        </ActionButton>
      </Box>
    </StyledCard>
    </Dialog>
  );
};

export default Dialogbox;
