import React from 'react';
import CartNotification from 'components/navbar/top/CartNotification';
import NotificationDropdown from 'components/navbar/top/NotificationDropdown';
import ProfileDropdown from 'components/navbar/top/ProfileDropdown';
import { Nav } from 'react-bootstrap';
import NineDotMenu from './NineDotMenu';
import ThemeControlDropdown from './ThemeControlDropdown';
import { AccountCircle, Settings } from '@mui/icons-material';
import NavbarNavLink from './NavbarNavLink';
import { introRoute } from 'routes/siteMaps';
import paths from 'routes/paths';

const TopNavRightSideNavItem = () => {
  return (
    <Nav
      navbar
      className="navbar-nav-icons  flex-row align-items-center gap-2"
      as="ul"
      style={{WebkitTextFillColor:'white', mx:0}}
    >
     
      <Settings sx={{color:'white'}}/>
    </Nav>
  );
};

export default TopNavRightSideNavItem;
