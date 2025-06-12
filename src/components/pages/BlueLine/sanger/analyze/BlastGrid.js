import React, { createContext, useState, useEffect } from "react";
import { MuscleData } from "../../components/SampleMuscle.js";

import { Box, Button, Dialog, DialogContent, DialogTitle, Paper, selectClasses, Stack, Typography } from "@mui/material";
import { Card } from "react-bootstrap";
import Flex from "components/common/Flex.js";
import Example from "./BlastData";
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import { deepPurple } from '@mui/material/colors';
import Avatar from '@mui/material/Avatar';
import { useGridApiContext } from "@mui/x-data-grid-pro";
import BlastData from "./BlastData";

const customTheme = createTheme({
  palette: {
    primary: {
      main: deepPurple[500],
    },
  },
});

const StyledAvatar = styled(Button)`
  ${({ theme }) => `
  cursor: pointer;
  background-color: ${theme.palette.primary.main};
  transition: ${theme.transitions.create(['background-color', 'transform'], {
    duration: theme.transitions.duration.standard,
  })};
  &:focus {
    background-color: ${theme.palette.secondary.main};
    transform: scale(1.3);
  }
  `}
`;




const sampleData=MuscleData();
const seqData=sampleData.sequences;
const sequenceNames = Object.keys(seqData);
const sequenceReads = Object.values(seqData);
const ButtonContext= createContext()

function CustomCell(props){
  const {...params}=props;
  const apiRef=useGridApiContext();
return(
<Stack>
  <Stack>
    <Typography>Bit Score</Typography>
    <Typography>{props.bitScore}</Typography>
  </Stack>
</Stack>
)

}

export default function BlastGrid(){
  const [open, setOpen]= React.useState(false);
  const [selected, setSelected] = React.useState(0);
const [clickCount, setClickCount]=React.useState([0]);
  const handleClickOpen = (currentSelected) => () => {
    setOpen(true);
    setSelected(currentSelected);
    setClickCount((clickCount[selected])+1)
  };
  // for (let i =0; i<sequenceNames.length;i+=i){
  //     const row={}
  //     clickCount.push(row)
  //   }
  const [msg, setMsg]=React.useState('BLAST')
  const handleClick =(currentSelected) => () => {
    setSelected(currentSelected);
    setClickCount((clickCount[selected])+1)
    
if (clickCount[selected]<2){
setMsg('View Results')
}else{
  setOpen(true);
}


  }
  const handleClose = () => {
    setOpen(false);
  };
  const clickArray=[]
  return(
<React.Fragment><ThemeProvider theme={customTheme}>
  {sequenceNames.map((current, index)=>
  <Flex alignContent={'center'} justifyContent={'between'} className='text-left fit-content flex-wrap'>
    <h6 alignContent='center'>{current} 
     <Button 
    style={{gap:8}}
    className="bg-primary mx-3" 
component="label"
role={undefined}
variant="contained"
tabIndex={-1}
size='small'
 onClick={handleClick(index)}>{msg}</Button>
 </h6>
    {clickCount}
    </Flex>)}
 <Dialog
  closeAfterTransition={false}
  aria-labelledby="dialog-title"
 fullWidth maxWidth='xl' onClose={handleClose} open={open}>
  
  <DialogTitle id='dialog-title'>
    {sequenceNames[selected]}
    </DialogTitle>
    <DialogContent>
    <BlastData/>
    </DialogContent>
   
  </Dialog> </ThemeProvider>
</React.Fragment>
  );
}
