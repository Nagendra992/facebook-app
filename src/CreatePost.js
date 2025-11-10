import * as React from 'react';
import { Paper, Box, Avatar, TextField, Button, IconButton } from '@mui/material';
import PhotoIcon from '@mui/icons-material/Photo';
import VideoCallIcon from '@mui/icons-material/VideoCall';
import EventIcon from '@mui/icons-material/Event';

export default function CreatePost() {
  const [postText, setPostText] = React.useState('');

  const handlePost = () => {
    // Handle post creation logic here
    console.log('Posting:', postText);
    setPostText('');
  };

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Avatar sx={{ mr: 2 }}>U</Avatar>
        <TextField
          fullWidth
          placeholder="What's on your mind?"
          variant="outlined"
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
          sx={{ bgcolor: 'grey.100' }}
        />
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton color="primary">
            <VideoCallIcon />
          </IconButton>
          <IconButton color="success">
            <PhotoIcon />
          </IconButton>
          <IconButton color="warning">
            <EventIcon />
          </IconButton>
        </Box>
        <Button variant="contained" onClick={handlePost} disabled={!postText.trim()}>
          Post
        </Button>
      </Box>
    </Paper>
  );
}
