import * as React from 'react';
import { Paper, Typography, Box, Button } from '@mui/material';

const ads = [
  { id: 1, title: 'Ad 1', description: 'This is a sample ad.', image: 'https://via.placeholder.com/200x100' },
  { id: 2, title: 'Ad 2', description: 'Another sample ad.', image: 'https://via.placeholder.com/200x100' },
];

export default function Ads() {
  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>Sponsored</Typography>
      {ads.map((ad) => (
        <Box key={ad.id} sx={{ mb: 2 }}>
          <Box
            component="img"
            src={ad.image}
            alt={ad.title}
            sx={{ width: '100%', borderRadius: 1, mb: 1 }}
          />
          <Typography variant="subtitle2">{ad.title}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {ad.description}
          </Typography>
          <Button variant="outlined" size="small">Learn More</Button>
        </Box>
      ))}
    </Paper>
  );
}
