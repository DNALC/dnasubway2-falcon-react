import React from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import AppProvider from 'providers/AppProvider';
import { router } from 'routes';
import 'helpers/initFA';
//import MainLayout from 'layouts/MainLayout';
import { MotionConfig } from 'framer-motion';
//import { GlobalStyles } from '@mui/material';

import { Provider } from 'react-redux'
import { store } from 'app/store.ts';
const container = document.getElementById('main');

const root = createRoot(container);
// container.style.backgroundColor='#F9FAFB';
//const inputGlobalStyles=<GlobalStyles styles={{'.MuiButton':{boxShadow:'none', textTransform:'none'}}}></GlobalStyles>;
root.render(
  <React.StrictMode>

    {/* {inputGlobalStyles} */}
    <MotionConfig reducedMotion='user'>
    <Provider store={store}>
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider> 
    </Provider>
    </MotionConfig>    
   
  </React.StrictMode>
);
// #eaedf1
