import * as React from 'react';
import { Paper, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText, Badge } from '@mui/material';

const contacts = [
  { id: 1, name: 'Alice', avatar: 'https://via.placeholder.com/40', online: true },
  { id: 2, name: 'Bob', avatar: 'https://via.placeholder.com/40', online: false },
  { id: 3, name: 'Charlie', avatar: 'https://via.placeholder.com/40', online: true },
  { id: 4, name: 'Diana', avatar: 'https://via.placeholder.com/40', online: true },
];

export default function Contacts() {
  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>Contacts</Typography>
      <List>
        {contacts.map((contact) => (
          <ListItem key={contact.id} sx={{ px: 0 }}>
            <ListItemAvatar>
              <Badge
                color="success"
                variant="dot"
                invisible={!contact.online}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              >
                <Avatar src={contact.avatar} />
              </Badge>
            </ListItemAvatar>
            <ListItemText primary={contact.name} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}
