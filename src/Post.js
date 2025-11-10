import * as React from 'react';
import { Paper, Box, Avatar, Typography, IconButton, Divider } from '@mui/material';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import CommentIcon from '@mui/icons-material/Comment';
import ShareIcon from '@mui/icons-material/Share';

export default function Post({ post }) {
  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Avatar sx={{ mr: 2 }}>{post.author[0]}</Avatar>
        <Box>
          <Typography variant="subtitle1">{post.author}</Typography>
          <Typography variant="caption" color="text.secondary">
            {post.timestamp}
          </Typography>
        </Box>
      </Box>
      <Typography variant="body1" sx={{ mb: 2 }}>
        {post.content}
      </Typography>
      {post.image && (
        <Box
          component="img"
          src={post.image}
          alt="Post image"
          sx={{ width: '100%', borderRadius: 1, mb: 2 }}
        />
      )}
      <Divider sx={{ mb: 1 }} />
      <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
        <IconButton color="primary">
          <ThumbUpIcon />
          <Typography variant="caption" sx={{ ml: 1 }}>Like</Typography>
        </IconButton>
        <IconButton>
          <CommentIcon />
          <Typography variant="caption" sx={{ ml: 1 }}>Comment</Typography>
        </IconButton>
        <IconButton>
          <ShareIcon />
          <Typography variant="caption" sx={{ ml: 1 }}>Share</Typography>
        </IconButton>
      </Box>
    </Paper>
  );
}
