import React, { useEffect } from 'react';
import is from 'is_js';
import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { Chart as ChartJS, registerables } from 'chart.js';
import { CloseButton } from 'components/common/Toast';
import SettingsToggle from 'components/settings-panel/SettingsToggle';
import SettingsPanel from 'components/settings-panel/SettingsPanel';
import { useAppContext } from 'providers/AppProvider';
import 'react-datepicker/dist/react-datepicker.css';
import 'react-toastify/dist/ReactToastify.css';
import { MotionConfig } from 'framer-motion';
import { GlobalStyles } from '@mui/material';
import { LicenseInfo } from '@mui/x-license';
import Clarity from '@microsoft/clarity';


const clarityID='pqb5dy597e'
Clarity.init(clarityID);
Clarity.identify("custom-id", "custom-session-id", "custom-page-id", "friendly-name");
ChartJS.register(...registerables);

LicenseInfo.setLicenseKey('cc976e46806ae3c0b5f6630e37b93019Tz0xMDQ3MDEsRT0xNzY2MzM3MDU4MDAwLFM9cHJvLExNPXN1YnNjcmlwdGlvbixQVj1RMy0yMDI0LEtWPTI=');
const App = () => {
  const HTMLClassList = document.getElementsByTagName('html')[0].classList;
  const {
    config: { navbarPosition }
  } = useAppContext();

  useEffect(() => {
    if (is.windows()) {
      HTMLClassList.add('windows');
    }
    if (is.chrome()) {
      HTMLClassList.add('chrome');
    }
    if (is.firefox()) {
      HTMLClassList.add('firefox');
    }
    if (is.safari()) {
      HTMLClassList.add('safari');
    }
  }, [HTMLClassList]);

  useEffect(() => {
    if (navbarPosition === 'double-top') {
      HTMLClassList.add('double-top-nav-layout');
    }
    return () => HTMLClassList.remove('double-top-nav-layout');
  }, [navbarPosition]);
  const inputGlobalStyles=<GlobalStyles styles={{button:{boxShadow:'none', textTransform:'none'}, p:{fontFamily:'poppins'}}}></GlobalStyles>;
  return (
    <><MotionConfig reducedMotion='user'>
      <Outlet />
     {inputGlobalStyles}
      <SettingsPanel />
      <ToastContainer
        closeButton={CloseButton}
        icon={false}
        position="bottom-left"
      /></MotionConfig>
    </>
  );
};

export default App;
