import React, { useEffect, useState, useRef } from "react";
import { isEqual } from 'lodash';

import VerticalLinearStepper from './components/VertStepper';

import Drawer from './components/Drawer';
import { getData } from "./components/FetchData.tsx";
import FloatingButton from "./components/FloatingButton";
import AppBarMui from "./AppBar";
import { createTheme, ThemeProvider } from "@mui/material";
import { blue } from "./components/Colors";
import AlertSnackbar from "./components/AlertSnackbar";


const theme = createTheme({
  palette:{
    primary:{
      main:blue
    }
  },
  typography:{
    fontFamily:'poppins',
    button:{
      textTransform:'none',
      fontFamily:'poppins'
    }

  }
})
const Starter = () => {
  const searchParams = new URLSearchParams(document.location.search);
  const pid = searchParams.get("pid");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const fetchDataTimeoutId = useRef(null);
  const latestData = useRef(data);
  useEffect(() => {
    latestData.current = data;
  }, [data]);
  const fetchData = async () => {
    const result = await getData("project_info", { pid: pid });
    if (((!result.error && result.status !== "error") || !latestData.current) && !isEqual(result, latestData.current)) {
      setData(result);
    }
    setLoading(false);
    fetchDataTimeoutId.current = setTimeout(fetchData, 2000);
  };
  if (pid) {
      useEffect(() => {
        // Fetch data initially
        fetchData();

        // Cleanup timeout on component unmount
        return () => clearTimeout(fetchDataTimeoutId.current);
      }, []);
      if (loading) {
        return <div>Loading...</div>;
      }
      if (data && data.error) {
        return <div>Error: {data.error}</div>;
      }
      if (data && "status" in data && data.status === "error") {
        return <div>Error: {"message" in data ? data.message : "unknown error"}</div>;
      }
  }
  return (
    <div>
      <ThemeProvider theme={theme}>
      <AppBarMui/>
<div style={{margin:'auto', marginTop:2}}>
  {/* <Drawer projectData={data} /> */}

    <div className='justify-content-center' style={{display:'flex', justifyContent:'center', }}> 
     
      
          <VerticalLinearStepper projectData={data} />
          
         
    </div > 
         
    
        </div>
        </ThemeProvider>
</div>
  );
};

export default Starter;
