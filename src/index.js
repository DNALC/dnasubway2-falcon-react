import React from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import AppProvider from 'providers/AppProvider';
import { router } from 'routes';
import 'helpers/initFA';
import MainLayout from 'layouts/MainLayout';
import { MotionConfig } from 'framer-motion';
import { GlobalStyles } from '@mui/material';

const container = document.getElementById('main');
const root = createRoot(container);
container.style.backgroundColor='#E2E8F0';
const inputGlobalStyles=<GlobalStyles styles={{'.MuiButton':{boxShadow:'none', textTransform:'none'}}}></GlobalStyles>;
root.render(
  <React.StrictMode>
    {inputGlobalStyles}
    <MotionConfig reducedMotion='user'>
    <AppProvider style={{backgroundColor:'#E2E8F0',  minHeight:'100dvh'}}>
      <RouterProvider router={router} />
    </AppProvider>
    </MotionConfig>
  </React.StrictMode>
);
