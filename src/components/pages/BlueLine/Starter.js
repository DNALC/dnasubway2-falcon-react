import React, { useCallback, useEffect, useState, useRef, createContext } from "react";
import { isEqual } from 'lodash';

//import VerticalLinearStepper from './components/VertStepper';

//import Drawer from './components/Drawer';
import { getData } from "../FetchData";

import AppBarMui from "./AppBar";
//import { CircularProgress, Stack, Typography } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material";
import { blue, medGrey } from "./components/Colors";
//import AlertSnackbar from "./components/AlertSnackbar";
//import { LoadingBox } from "./BlueLineMain";
import { BlueLineMain } from "./BlueLineMain";
import { useAppDispatch } from "app/hooks.ts";
import { fetchRef } from "features/api/refSlice.ts";
import { useGetProjectQuery,} from "features/api/apiSlice.ts";
import FooterContainer from "./Footer";

//import { useLoaderData } from "react-router-dom";


export const theme = createTheme({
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
  const fetchData = useCallback(async () => {
    const result = await getData("project_info", { pid: pid });
    if (((!result.error && result.status !== "error") || !latestData.current) && !isEqual(result, latestData.current)) {
      setProjectData(result);
    }
    setLoading(false);
    fetchDataTimeoutId.current = setTimeout(fetchData, 2000);
  }, [pid]);
  useEffect(() => {
    if (pid) {
      // Fetch data initially
      fetchData();

      // Cleanup timeout on component unmount
      return () => clearTimeout(fetchDataTimeoutId.current);
    }
}, [pid, fetchData]);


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
  const data=useGetProjectQuery();
  return (
    <div style={{minHeight:'100dvh', backgroundColor:medGrey}}>
      <ThemeProvider theme={theme}>
        <ProjectDataContextProvider> 
        <AppBarMui/>
          <BlueLineMain/>
          <FooterContainer/>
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


