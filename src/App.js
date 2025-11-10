import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import SearchIcon from '@mui/icons-material/Search';
import HomeIcon from '@mui/icons-material/Home';
import MessageIcon from '@mui/icons-material/Message';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { mainListItems, secondaryListItems } from './listItems';
import Stories from './Stories';
import CreatePost from './CreatePost';
import Post from './Post';
import Ads from './Ads';
import Contacts from './Contacts';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1877f2',
    },
    background: {
      default: '#f0f2f5',
    },
  },
});

const samplePosts = [
  {
    id: 1,
    author: 'John Doe',
    timestamp: '2 hours ago',
    content: 'Just had an amazing day at the beach! ☀️',
    image: 'https://via.placeholder.com/500x300',
  },
  {
    id: 2,
    author: 'Jane Smith',
    timestamp: '4 hours ago',
    content: 'Excited to announce my new project launch!',
  },
  {
    id: 3,
    author: 'Bob Johnson',
    timestamp: '6 hours ago',
    content: 'Check out this beautiful sunset I captured today.',
    image: 'https://via.placeholder.com/500x300',
  },
];

function FacebookContent() {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <CssBaseline />
        {/* Header */}
        <AppBar position="fixed" sx={{ bgcolor: 'primary.main' }}>
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ mr: 2 }}>
              facebook
            </Typography>
            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', bgcolor: 'rgba(255,255,255,0.15)', borderRadius: 2, px: 1 }}>
              <SearchIcon />
              <InputBase
                placeholder="Search Facebook"
                sx={{ ml: 1, flex: 1, color: 'white' }}
              />
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton color="inherit">
                <HomeIcon />
              </IconButton>
              <IconButton color="inherit">
                <MessageIcon />
              </IconButton>
              <IconButton color="inherit">
                <NotificationsIcon />
              </IconButton>
              <IconButton color="inherit">
                <AccountCircleIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>

        <Box sx={{ display: 'flex', flexGrow: 1, pt: 8 }}>
          {/* Left Sidebar */}
          <Drawer
            variant="permanent"
            sx={{
              width: 240,
              flexShrink: 0,
              '& .MuiDrawer-paper': {
                width: 240,
                boxSizing: 'border-box',
                top: 64,
                height: 'calc(100% - 64px)',
              },
            }}
          >
            <List component="nav">
              {mainListItems}
              <Box sx={{ mt: 2 }}>
                {secondaryListItems}
              </Box>
            </List>
          </Drawer>

          {/* Main Feed */}
          <Box component="main" sx={{ flexGrow: 1, p: 3, maxWidth: 600 }}>
            <Container maxWidth="md">
              <Stories />
              <CreatePost />
              {samplePosts.map((post) => (
                <Post key={post.id} post={post} />
              ))}
            </Container>
          </Box>

          {/* Right Sidebar */}
          <Drawer
            variant="permanent"
            anchor="right"
            sx={{
              width: 300,
              flexShrink: 0,
              '& .MuiDrawer-paper': {
                width: 300,
                boxSizing: 'border-box',
                top: 64,
                height: 'calc(100% - 64px)',
                p: 2,
              },
            }}
          >
            <Ads />
            <Contacts />
          </Drawer>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default function App() {
  return <FacebookContent />;
}
