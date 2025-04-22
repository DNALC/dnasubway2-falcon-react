import { useGetProfileQuery } from 'features/api/apiSlice.ts';
import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
//import classNames from 'classnames';
//import NavbarTop from 'components/navbar/top/NavbarTop';
//import NavbarVertical from 'components/navbar/vertical/NavbarVertical';
//import Footer from 'components/footer/Footer';
//import ProductProvider from 'providers/ProductProvider';
//import CourseProvider from 'providers/CourseProvider';
//import ModalAuth from 'components/authentication/modal/ModalAuth';

//import { useAppContext } from 'providers/AppProvider';
//import AppBarMui from 'components/pages/BlueLine/AppBar';
//import { createTheme } from '@mui/material';
//import { ThemeProvider } from '@mui/material';
//import { darkBlue } from 'components/pages/BlueLine/components/Colors';
/*const mainTheme=createTheme({
    palette:{
      primary:{
        main:darkBlue
      }
    },
    typography:{
      fontFamily:'poppins',
      textTranform:'none',
      button:{
        textTransform:'none',
        fontFamily:'poppins'
      }
  
    },
    
    components:{
      
      MuiButton:{
        styleOverrides:{
          root:{
            boxShadow:'none'
  
  
          },
          contained:{
            "&:disabled":{
              color:'darkgrey'
            }
            
          },
          outlined:{
            color:darkBlue,
             borderColor:darkBlue,
            '&:disabled':{
              borderColor:'grey',
              color:'grey'
            }
          },
          disabled:{
            
            
          }
        }
      }
    }
  
  })
*/
const MainLayout = () => {
  const { hash, pathname } = useLocation();
  //const isKanban = pathname.includes('kanban');
  // const isChat = pathname.includes('chat');

  /*const {
    config: { isFluid, navbarPosition }
  } = useAppContext();*/
useGetProfileQuery(); 

  useEffect(() => {
    setTimeout(() => {
      if (hash) {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ block: 'start', behavior: 'smooth' });
        }
      }
    }, 0);
  }, [hash]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);


  return (

  
           <div>
           
            {/*------ Main Routes ------*/}
            <Outlet />
            </div>
              
        
  );
};

export default MainLayout;
