import { Box, Button, Collapse, createTheme, Stack, ThemeProvider, ToggleButton, ToggleButtonGroup, Tooltip, Typography, useTheme } from "@mui/material";
import React, { createContext, useContext, useState } from "react";
import { Card } from "react-bootstrap";
import { blue } from "./Colors";

import { Notes, SsidChart, WarningAmber } from "@mui/icons-material";
import { postData } from "../../FetchData";
import ABIViewer from "./ABIViewer";

const mainTheme=createTheme({
  palette:{
    primary:{
      main:blue
    }
  },
  typography:{
    fontFamily:'poppins',
    textTranform:'none',
    button:{
      textTransform:'none',
      fontFamily:'poppins'
    }

  }
  
});
const theme=createTheme({
  components:{
     '&.Mui-selected':{
    
                backgroundColor:blue,
                WebkitTextFillColor:'white'
             
            },
      MuiToggleButton:{
          styleOverrides:{
              root:{
                  
                  marginRight: 8,
                  border:`solid 1px ${blue}`,
                  textTransform:'uppercase',
                  color:blue,
                  fontWeight:'500',
                  paddingTop:4,
                  paddingBottom:4,
                  marginBottom:8,
                  paddingBottom:3,
                  paddingTop: 3,
                  WebkitTextFillColor:blue ,
                  '&:hover, &.Mui-selected, &.Mui-selected:hover':{
                backgroundColor:blue,
                WebkitTextFillColor:'white'
              }
              

              },
               
          }
      },
      MuiToggleButtonGroup:{
          styleOverrides:{
              root:{
                  borderLeftColor:blue,
                  borderBottomLeftRadius:4,
                  borderBottomRightRadius:4,
                  borderTopLeftRadius:4,
                  borderTopRightRadius:4,
                  borderWidth:4,
                 
                
              },
              firstButton:{
                  borderLeftColor:blue,
                  borderBottomLeftRadius:4,
                  borderBottomRightRadius:4,
                  borderTopLeftRadius:4,
                  borderTopRightRadius:4,
              },
              lastButton:{
                  borderLeftColor:blue,
                  borderBottomLeftRadius:4,
                  borderBottomRightRadius:4,
                  borderTopLeftRadius:4,
                  borderTopRightRadius:4,
              },
              middleButton:{
                  borderLeftColor:blue,
                 borderBottomLeftRadius:4,
                 borderBottomRightRadius:4,
                 borderTopLeftRadius:4,
                 borderTopRightRadius:4,

              },
              
            
          },
      }

  }
}) 
const CurrentViewContext=createContext('text');

export default function ViewTransition({projectData}) {
  const [toggle, setToggle]=useState(projectData?.project?.sequences?.filter((item)=>item.read_type==='F' || item.read_type==='R')[0]?.file_id);
  const [currentView, setCurrentView]=useState('text');

  const handleToggleChange= (event, newToggle) =>{
    if (newToggle !==null){
        setToggle(newToggle);
    }
    
  }; 
  const selectedData = projectData?.project?.sequences?.find((itm) => itm.file_id === toggle);
  if (!selectedData?.trace_file_path && currentView === "graph") {
      setCurrentView("text");
  }

  function SequenceView(){
    const {currentView, setCurrentView}=useContext(CurrentViewContext);
    const newArray=selectedData ? Array.from(selectedData?.sequence): [];
    const newTitle=selectedData ? selectedData.display_name:'';
    const lowQuality = selectedData ? selectedData.low_quality : false;
    return(
      <Stack p={1} m={1} pt={0} mt={0}>
      <Stack direction={{sm:'row',xs:'column'}} gap={{xs:1, sm:2}}>
      <Typography align="left" justifyContent='center' noWrap lineHeight={2} color='textPrimary' fontWeight={500} textTransform={'capitalize'}>
        {newTitle}
        {lowQuality && (
          <Tooltip title="Low quality">
            <WarningAmber style={{ color: "orange", marginLeft: "8px" }} />
          </Tooltip>
        )}
      </Typography>
  
      <ViewButton selectedData={selectedData}></ViewButton>
      
      </Stack>
      {currentView==='text' &&
          
       
          <Box display='flex' flexWrap={'wrap'} overflow={'auto'} maxHeight={'25vh'} >
           
             { selectedData ? newArray.map((element, id)=>
             <Typography px={0.25} fontFamily={'"Courier", monospace'}  key={id} color={element==='A'?'green':element==='T'?'red':element==='C'?'blue':element==='G'?'black':'dimgrey'}>
              {element}
              </Typography>
             ):[]}
          </Box> }
        
          {currentView==='graph' &&
          
          <ABIViewer selectedData={selectedData} show_trimmed={selectedData.trim_start || selectedData.trim_end} />}
      </Stack>
    )

  }
	const currentFiles=projectData?.project?.sequences?.map((seq, index) => (     
    <Typography label={seq.display_name} key={seq.file_id} noWrap sx={{m:.5, wordBreak:'keep-all'}} >{seq.display_name}</Typography>
  
  ))
  
  const sourcePriority = {
    "upload": 1,
    "paste": 2,
    "nanopore": 3,
    "import": 4,
    "saved": 5,
    "sample": 6,
    "consensus": 7,
    "reference": 8,
    "hit": 9,
    "genbank": 10,
    "bold": 11
  };
  const sourceColor = {
    "reference": "orange",
    "hit": "purple",
    "genbank": "burlywood",
    "bold": "green"
  };
 
  const input = projectData?.project?.sequences
    ?.filter((seq) => ((seq.read_type === "F" || seq.read_type === "R" || seq.read_type === "E")))
    .sort((a, b) => {
      const priorityA = sourcePriority[a.source] || Infinity;
      const priorityB = sourcePriority[b.source] || Infinity;
      return priorityA - priorityB;
    });
  return (
    <ThemeProvider theme={mainTheme}>
    <div>
       {projectData?.project?.sequences.length !== 0 &&
       <Card className=' justify-content-start align-content-end text-start' style={{boxShadow:'none'}}>
        <Card.Header className=' pb-3'>
          <div className="h5">Current Files</div>
          <Typography style={{fontSize:'.95em'}} >View the sequences currently in your project</Typography>
                
        <Box mt={3} >
        <ThemeProvider theme={theme}>
          <ToggleButtonGroup
          value={toggle}
          exclusive
          onChange={handleToggleChange}
          size='small'
          sx={{flexWrap:'wrap',  width:"100%"}}
          >
           {input.map((set, index)=>{
            return(
              <ToggleButton style={{ textTransform:'none', fontFamily:'poppins', maxWidth:'100%', borderColor: set.source in sourceColor ? sourceColor[set.source] : 'auto'}} value={set.file_id} key={index}>
                <Typography noWrap textOverflow={'ellipsis'} maxWidth={'100%'}>
                {set.display_name}</Typography>
                {set.low_quality && (
                  <Tooltip title="Low quality">
                    <WarningAmber style={{ color: "orange", marginLeft: "8px" }} />
                  </Tooltip>
                )}
              </ToggleButton>
            );
           })}
          </ToggleButtonGroup>
        </ThemeProvider>
        </Box> 
        </Card.Header>
        <Collapse in={toggle? true:false} timeout={800} easing={{enter:'800', exit:'800'}}></Collapse>
	{selectedData && <Box minHeight={'25vh'}>
          <CurrentViewContext.Provider value={{
            currentView,
            setCurrentView
          }}
          >
            
             <SequenceView /> 
         
                       
                       </CurrentViewContext.Provider>
                    </Box>}
       </Card>
       }

    </div>
    </ThemeProvider>
  );
  function ViewButton({selectedData}){
    const {currentView, setCurrentView}=useContext(CurrentViewContext);
    if (!selectedData) {
        return "";
    }
    return(

      <Stack direction={'row'} gap={1}>
      <Button 
      size="small"
      startIcon={<Notes></Notes>}
      sx={{WebkitTextFillColor:blue,width:'100px', color:blue,fontWeight:currentView==='text'? 600:'', border:currentView==='text'? `1px solid ${blue}`:'none', textWrap:'nowrap'}}
      onClick={()=>{
        setCurrentView('text')
      }}
      
      >
          Text View
      </Button>
    
      <Button
      size="small"
      disabled={!selectedData.trace_file_path}
      startIcon={<SsidChart></SsidChart>}
      sx={{ width:'100px', fontWeight:currentView==='graph'? 600:'', border:currentView==='graph'? `1px solid ${blue}`:'none', textWrap:'nowrap'}}
      onClick={()=>{
        setCurrentView('graph')
      }}>
      ABI View
      </Button>
      <Button
      size="small"
      sx={{ width:'100px', textWrap:'nowrap', whiteSpace: 'normal'}}
      onClick={()=>{
        postData("toggle_sequence_repository", {"datafile_id": selectedData.file_id})
      }}>
      {selectedData.in_sequence_repository ? 'Remove from Sequence Repository' : 'Add to Sequence Repository'}
      </Button>
      </Stack>
    )
  }
}
