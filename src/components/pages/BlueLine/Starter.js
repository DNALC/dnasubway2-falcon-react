import React, { useEffect, useState, useRef, createContext } from "react";
import { isEqual } from 'lodash';

import VerticalLinearStepper from './components/VertStepper';

import Drawer from './components/Drawer';
import { getData } from "../FetchData";

import AppBarMui from "./AppBar";
import { CircularProgress, createTheme, Stack, ThemeProvider, Typography } from "@mui/material";
import { blue } from "./components/Colors";
import AlertSnackbar from "./components/AlertSnackbar";
import { BlueLineMain, LoadingBox } from "./BlueLineMain";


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

export const ProjectDataContext=createContext();

export function ProjectDataContextProvider({children}){
  const searchParams = new URLSearchParams(document.location.search);
  const pid = searchParams.get("pid");
  const [projectData, setProjectData] = useState(null);

  const [loading, setLoading] = useState(true);
  const fetchDataTimeoutId = useRef(null);
  const latestData = useRef(projectData);
  useEffect(() => {
    latestData.current = projectData;
  }, [projectData]);
  const fetchData = async () => {
    const result = await getData("project_info", { pid: pid });
    if (((!result.error && result.status !== "error") || !latestData.current) && !isEqual(result, latestData.current)) {
      setProjectData(result);
    }
    setLoading(false);
    fetchDataTimeoutId.current = setTimeout(fetchData, 2000);
  };
  useEffect(() => {
    if (pid) {
      // Fetch data initially
      fetchData();

      // Cleanup timeout on component unmount
      return () => clearTimeout(fetchDataTimeoutId.current);
    }
}, []);
return(
  <ProjectDataContext.Provider
  value={{
    projectData,
    loading,
    pid
  }}
  >
    {children}
  </ProjectDataContext.Provider>
)

}
export function Starter() {
  // const searchParams = new URLSearchParams(document.location.search);
  // const pid = searchParams.get("pid");
  // const [data, setData] = useState(null);
  // const [loading, setLoading] = useState(true);
  // const fetchDataTimeoutId = useRef(null);
  // const latestData = useRef(data);
  // useEffect(() => {
  //   latestData.current = data;
  // }, [data]);
  // const fetchData = async () => {
  //   const result = await getData("project_info", { pid: pid });
  //   if (((!result.error && result.status !== "error") || !latestData.current) && !isEqual(result, latestData.current)) {
  //     setData(result);
  //   }
  //   setLoading(false);
  //   fetchDataTimeoutId.current = setTimeout(fetchData, 2000);
  // };
  // useEffect(() => {
  //     if (pid) {
  //       // Fetch data initially
  //       fetchData();

  //       // Cleanup timeout on component unmount
  //       return () => clearTimeout(fetchDataTimeoutId.current);
  //     }
  // }, []);
  // if (loading) {
  //   return (
    
  //   <div style={{alignContent:'center', width:'100%', height:'100dvh'}}>
  //     <LoadingBox/>
  //     </div>);
  // }
  // if (data && data.error) {
  //   return <div>Error: {data.error}</div>;
  // }
  // if (data && "status" in data && data.status === "error") {
  //   return <div>Error: {"message" in data ? data.message : "unknown error"}</div>;
  // }
  return (
    <div>
      <ThemeProvider theme={theme}>
        <ProjectDataContextProvider> 
        <AppBarMui/>
          <BlueLineMain/>
         {/*  
      <AppBarMui/>  
      <div style={{margin:'auto', marginTop:2}}>
    <div className='justify-content-center' style={{display:'flex', justifyContent:'center', }}> 
          <VerticalLinearStepper/>
    </div > 
        </div>*/}
        </ProjectDataContextProvider> 
        </ThemeProvider>
</div>
  );
};


