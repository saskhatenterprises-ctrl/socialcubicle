import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';

const pages = ['About', 'Specialize In', 'Case Studies', 'Blog'];

function ResponsiveNavbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: 'transparent',
        boxShadow: 'none',
        paddingTop: 1,
        paddingBottom: 1,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters>

          {/* LEFT LOGO */}
          <Box
            component="img"
            src="/logo.png"     // Replace this with your actual logo path
            alt="Logo"
            sx={{ height: 40, mr: 4, display: { xs: 'none', md: 'flex' } }}
          />

          {/* MOBILE MENU BUTTON */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>

            {/* MOBILE MENU */}
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              keepMounted
              anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
              transformOrigin={{ vertical: 'top', horizontal: 'left' }}
            >
              {pages.map((page) => (
                <MenuItem key={page} onClick={handleCloseNavMenu}>
                  <Typography>{page}</Typography>
                </MenuItem>
              ))}
              <MenuItem>
                <Button fullWidth sx={{ bgcolor: 'green', color: '#fff' }}>
                  Contact Us
                </Button>
              </MenuItem>
              <MenuItem>
                <Button fullWidth sx={{ bgcolor: 'orange', color: '#fff' }}>
                  Book Appointment
                </Button>
              </MenuItem>
            </Menu>
          </Box>

          {/* MOBILE LOGO */}
          <Box
            component="img"
            src="/logo.png"
            alt="Logo"
            sx={{
              height: 40,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
            }}
          />

          {/* DESKTOP MENU */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: 'none', md: 'flex' },
              gap: 3,
            }}
          >
            {pages.map((page) => (
              <Button
                key={page}
                sx={{ color: '#fff', fontSize: 16, textTransform: 'none' }}
              >
                {page}
              </Button>
            ))}
          </Box>

          {/* RIGHT BUTTONS */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
            <Button
              variant="contained"
              sx={{
                bgcolor: 'green',
                color: '#fff',
                textTransform: 'none',
                fontSize: 16,
              }}
            >
              Contact Us
            </Button>

            <Button
              variant="contained"
              sx={{
                bgcolor: 'orange',
                color: '#fff',
                textTransform: 'none',
                fontSize: 16,
              }}
            >
              Book Appointment
            </Button>
          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default ResponsiveNavbar;
