import * as React from 'react';
import { Box, Paper, Typography, Avatar, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const stories = [
  { id: 1, name: 'Your Story', avatar: 'https://via.placeholder.com/50', isAdd: true },
  { id: 2, name: 'John Doe', avatar: 'https://via.placeholder.com/50', isAdd: false },
  { id: 3, name: 'Jane Smith', avatar: 'https://via.placeholder.com/50', isAdd: false },
  { id: 4, name: 'Bob Johnson', avatar: 'https://via.placeholder.com/50', isAdd: false },
];

export default function Stories() {
  return (
    <Paper sx={{ p: 2, mb: 2, display: 'flex', overflowX: 'auto', gap: 1 }}>
      {stories.map((story) => (
        <Box key={story.id} sx={{ minWidth: 100, textAlign: 'center' }}>
          <Box
            sx={{
              width: 80,
              height: 120,
              borderRadius: 2,
              backgroundImage: `url(${story.avatar})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'relative',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              p: 1,
              cursor: 'pointer',
              '&:hover': { opacity: 0.8 },
            }}
          >
            {story.isAdd && (
              <IconButton
                sx={{
                  position: 'absolute',
                  top: 4,
                  right: 4,
                  bgcolor: 'primary.main',
                  color: 'white',
                  width: 24,
                  height: 24,
                }}
              >
                <AddIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
          <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
            {story.name}
          </Typography>
        </Box>
      ))}
    </Paper>
  );
}
