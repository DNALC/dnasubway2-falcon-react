import React, { useCallback, useState, useRef, createRef, useMemo } from "react";
import {Composite, CompositeItem, useCompositeStore, CompositeProvider, CompositeGroup, useStoreState} from "@ariakit/react"
import { Box, Button, createTheme, CssBaseline, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, ThemeProvider, Typography } from "@mui/material";
import { Tab } from "react-bootstrap";
import { blue } from "./Colors";
import ABIViewer from "./ABIViewer";
import { postData } from "../../FetchData";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";

export default function ConsensusComposite({selectedSeq, projectData}){
    const [leftTrim, setLeftTrim] = useState(0);
    const [rightTrim, setRightTrim] = useState(0);
    const [forwardPosition, setForwardPosition] = useState(null);
    const [reversePosition, setReversePosition] = useState(null);
  const forwardArray = useMemo(() => {
    let arr = selectedSeq?.forward_align.split('');
    if (selectedSeq?.trim_start > 0) {
        arr.splice(0, selectedSeq.trim_start);
    }
    if (selectedSeq?.trim_end > 0) {
        arr.splice(selectedSeq.trim_end - selectedSeq.trim_start);
    }
    return arr;
  }, [selectedSeq?.forward_align, selectedSeq?.trim_start, selectedSeq?.trim_end]);

  const reverseArray = useMemo(() => {
    let arr = selectedSeq?.reverse_align.split('');
    if (selectedSeq?.trim_start > 0) {
        arr.splice(0, selectedSeq.trim_start);
    }
    if (selectedSeq?.trim_end > 0) {
        arr.splice(selectedSeq.trim_end - selectedSeq.trim_start);
    }
    return arr;
  }, [selectedSeq?.reverse_align, selectedSeq?.trim_start, selectedSeq?.trim_end]);

  const consensusArray = useMemo(() => selectedSeq?.sequence.split(''), [selectedSeq?.sequence]);
  const forwardSeq = useMemo(() => projectData?.project?.sequences?.find(sequence => sequence.file_id === selectedSeq?.forward_file_id), [projectData, selectedSeq?.forward_file_id]);

  const reverseSeq = useMemo(() => projectData?.project?.sequences?.find(sequence => sequence.file_id === selectedSeq?.reverse_file_id), [projectData, selectedSeq?.reverse_file_id]);

  const composite= useCompositeStore({focusLoop:true})
  const state=useStoreState(composite)
  const baseRefs = useRef(consensusArray.map(() => createRef()));
  const baseColors = {
        A: 'green',
        T: 'red',
        G: 'black',
        C: 'blue',
        N: 'dimgrey',
  };
  const clearLeftTrim = () => {
      const midpoint = Math.floor((consensusArray.length - 1) / 2);
      baseRefs.current.forEach((ref, index) => {
        if (ref) {
          if (index <= midpoint) {
            const existingBgColor = ref.style.backgroundColor;
            ref.style.background = '';
            if (existingBgColor) {
              ref.style.backgroundColor = existingBgColor;
            }
          }
        }
      });
      setForwardPosition(null);
      setReversePosition(null);
      setLeftTrim(0);
  }
  const clearRightTrim = () => {
      const midpoint = Math.floor((consensusArray.length - 1) / 2);
      baseRefs.current.forEach((ref, index) => {
        if (ref) {
          if (index > midpoint) {
            const existingBgColor = ref.style.backgroundColor;
            ref.style.background = '';
            if (existingBgColor) {
              ref.style.backgroundColor = existingBgColor;
            }
          }
        }
      });
      setForwardPosition(null);
      setReversePosition(null);
      setRightTrim(0);
  }
  const handleTrim = useCallback((event) => {
      const id = parseInt(event.currentTarget.id);
      const midpoint = Math.floor((consensusArray.length - 1) / 2);
      const isLeft = id <= midpoint;

      if (isLeft) {
        setLeftTrim(id + 1);
        if (forwardSeq && forwardSeq.trace_file_path) {
            const currentPosition = forwardArray.slice(0, id + 1).join("").replaceAll("-", "").length;
            const consensusOffset = selectedSeq.trim_start ? selectedSeq.forward_align.split("").slice(0, selectedSeq.trim_start).join("").replaceAll("-", "").length : 0;
            setForwardPosition(currentPosition === 0 ? forwardSeq.trim_start + currentPosition + consensusOffset : forwardSeq.trim_start + currentPosition + consensusOffset - 1);
        }

        if (reverseSeq && reverseSeq.trace_file_path) {
          const currentPosition = reverseArray.slice(id).join("").replaceAll("-", "").length;
          const consensusOffset = selectedSeq.trim_end ? selectedSeq.reverse_align.split("").slice(selectedSeq.trim_end).join("").replaceAll("-", "").length : 0;
          setReversePosition(currentPosition === 0
            ? reverseSeq.trim_start + currentPosition + consensusOffset
            : reverseSeq.trim_start + currentPosition + consensusOffset - 1);
        }

        baseRefs.current.forEach((ref, index) => {
          if (ref) {
            const existingBgColor = ref.style.backgroundColor;
            if (index <= id) {
              ref.style.background = 'linear-gradient(to right, red, red) no-repeat center/100% 1px';
            } else if (index <= midpoint) {
              ref.style.background = '';
            }
            if (existingBgColor) {
              ref.style.backgroundColor = existingBgColor;
            }
          }
        });
      } else {
        setRightTrim(consensusArray.length - id);
        if (forwardSeq && forwardSeq.trace_file_path) {
          const currentPosition = forwardArray.slice(0, id + 1).join("").replaceAll("-", "").length;
          const consensusOffset = selectedSeq.trim_start ? selectedSeq.forward_align.split("").slice(0, selectedSeq.trim_start).join("").replaceAll("-", "").length : 0;
          setForwardPosition(currentPosition === 0
            ? forwardSeq.trim_start + currentPosition + consensusOffset
            : forwardSeq.trim_start + currentPosition + consensusOffset - 1);
        }
        if (reverseSeq && reverseSeq.trace_file_path) {
            const currentPosition = reverseArray.slice(id).join("").replaceAll("-", "").length;
            const consensusOffset = selectedSeq.trim_end ? selectedSeq.reverse_align.split("").slice(selectedSeq.trim_end).join("").replaceAll("-", "").length : 0;
            setReversePosition(currentPosition === 0 ? reverseSeq.trim_start + currentPosition + consensusOffset : reverseSeq.trim_start + currentPosition + consensusOffset- 1);
        }

        baseRefs.current.forEach((ref, index) => {
          if (ref) {
            const existingBgColor = ref.style.backgroundColor;
            if (index >= id) {
              ref.style.background = 'linear-gradient(to right, red, red) no-repeat center/100% 1px';
            } else if (index > midpoint) {
              ref.style.background = '';
            }
            if (existingBgColor) {
              ref.style.backgroundColor = existingBgColor;
            }
          }
        });
      }
  }, [consensusArray.length]);
  const theme=createTheme({
        components:{
            MuiTableCell:{
                styleOverrides:{
                   root:{
                    fontSize:16,
                    padding:3,
                    
                   
                   }
                }
            }, 
            MuiTableContainer:{
              styleOverrides:{
                root:{
                  '&::-webkit-scrollbar':{
                   webkitAppearance:'none',
                    width: '12px',
                    height:'8px'
                  },
                  '&::-webkit-scrollbar-thumb':{
                    borderRadius: '4px',
                    backgroundColor: 'rgba(0,0,0,.5)',
                    WebkitBoxShadow: '0 0 1px rgba(255,255,255,.5)'
                  }
                }

              }
            },
            
              }
            
        
  })
  const buttonTheme = createTheme({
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
            color:blue,
             borderColor:blue,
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


  const mismatches = useMemo(() => forwardArray.map((base, i) => {
    if (forwardArray[i] !== '-' && forwardArray[i] !== 'N' && reverseArray[i] !== '-' && reverseArray[i] !== 'N' && forwardArray[i] !== reverseArray[i]) {
        return 'yellow';
    }
    return '';
  }), [forwardArray, reverseArray]);
  const forwardCells = useMemo(() => (
    forwardArray.map((base, id) => {
        let lowQuality = false;
        if (forwardSeq && forwardSeq.trace_file_path) {
            const currentPosition = forwardArray.slice(0, id + 1).join("").replaceAll("-", "").length;
            const forwardPosition = currentPosition === 0 ? forwardSeq.trim_start + currentPosition : forwardSeq.trim_start + currentPosition - 1;
            lowQuality = (forwardSeq.quality_scores[forwardPosition] < 20 && base !== "-") || base === "N";
        }
        return (
          <TableCell 
            padding={'none'} 
            sx={{textDecoration: lowQuality ? "underline" : "auto", color: lowQuality ? "dimgrey" : "black", backgroundColor: mismatches[id]}}  
            key={id} 
            className={JSON.stringify(id)} 
            id={id}>
            {base}
          </TableCell>
        );
    })
  ), [forwardArray]);

  const reverseCells = useMemo(() => (
    reverseArray.map((base, id) => {
       let lowQuality = false;
       if (reverseSeq && reverseSeq.trace_file_path) {
           const currentPosition = reverseArray.slice(id).join("").replaceAll("-", "").length;
           const reversePosition = currentPosition === 0 ? reverseSeq.trim_start + currentPosition : reverseSeq.trim_start + currentPosition - 1;
           lowQuality = (reverseSeq.quality_scores[reversePosition] < 20 && base !== "-") || base === "N";
       }
       return (
        <TableCell 
            padding={'none'} 
            key={id} 
            id={id} 
            sx={{textDecoration: lowQuality ? "underline" : "auto", color: lowQuality ? "dimgrey" : "black", backgroundColor: mismatches[id]}}>
            {base}
        </TableCell>
      );
    })
  ), [reverseArray]);

  const consensusCells = useMemo(() => (
    consensusArray.map((base, id) => (
        <CompositeItem 
            id={id} 
            key={id} 
            padding={'none'} 
            style={{color: baseColors[base], backgroundColor: mismatches[id], cursor: 'pointer'}}  
            render={<TableCell onClick={handleTrim} height='50px'></TableCell>} 
            ref={el => baseRefs.current[id] = el}>
            {base}
        </CompositeItem>
    ))
  ), [consensusArray]);

  if (!selectedSeq) {
    return "";
  }
  return(
        <ThemeProvider theme={buttonTheme}>
        <Box my={2}>   <CompositeProvider>
            <Stack direction={'row'} >

                <ThemeProvider theme={theme}>
            <TableContainer sx={{maxWidth:'20%', minWidth:'120px', paddingRight:1}}>
                 <Table>
                    <TableHead>
                        <TableRow>
                        <TableCell padding={'none'} sx={{fontFamily:'poppins', fontWeight:'400'}} >{selectedSeq.forward_display_name}</TableCell>  
                       
                        </TableRow>
                        <TableRow>
                        <TableCell padding={'none'} sx={{fontFamily:'poppins', fontWeight:'400', textWrap:'nowrap'}} >{selectedSeq.reverse_display_name}</TableCell>
                        
                        </TableRow>
                        <TableRow>
                        <TableCell sx={{fontFamily:'poppins', height:'50px'}} padding='none' >Consensus</TableCell>
                        </TableRow>
                    </TableHead>
                </Table>
            </TableContainer> 
            <TableContainer className="scrolling" sx={{overflowX:'auto'}}>
            
                    <Composite store={composite} autoFocus role='row'  aria-label='Consensus Trim' >
            <Table >
               
                          
                <TableHead>  
                
                    <TableRow className='consensus'>
                      {forwardCells} 
                    </TableRow>
                    <TableRow className='consensus'>
                      {reverseCells}
                    </TableRow>
                    <TableRow style={{overflowX: "auto"}} className='consensus'>
                      {consensusCells}
                    </TableRow>
                </TableHead> 
               
            </Table>
             </Composite>
             
                       
            
            </TableContainer>
            </ThemeProvider>
            <CssBaseline/>
           
             
            </Stack>
            <Stack direction={'row'} gap={2} justifyContent={'center'}>
             <Button 
             onClick={()=>composite.move(composite.first())} 
             variant='outlined'
             startIcon={<ArrowBackIos/>}
             size='small'
   
             >
              Start
              </Button>

            <Button 
            onClick={()=>composite.move(composite.last())} 
           
            variant='outlined'
            endIcon={<ArrowForwardIos/>}
            size='small'
            sx={{borderColor:blue, color:blue, fontFamily:'poppins'}}
            >
              End
            </Button>
            </Stack>
            </CompositeProvider>
               
                <Stack direction={{sm:'row', xs:'column'}} py={2} justifyContent={{sm:'space-between', xs:'left'}} rowGap={1}>  
                 
            <Stack direction={'column'} gap={'10px'}>
                <Stack direction='row' columnGap={1}  sx={{color:'black'}} >
                <Typography fontSize={'.9em'} fontWeight='500' lineHeight={2} >
                        Consensus Length:
                    </Typography>
                    <Typography fontSize={'.9em'} lineHeight={2}>
                        {consensusArray.length}&nbsp;bp
                    </Typography>
                </Stack>
	        {(leftTrim > 0 || rightTrim > 0) && <Stack direction='row' columnGap={1}   sx={{color:'black'}}>
                <Typography fontWeight='500' lineHeight={2} fontSize={'.9em'} textAlign={'left'} >
                        Trimmed Consensus Length: 
                    </Typography><Typography fontSize={'.9em'} lineHeight={2}>
                        {consensusArray.length - leftTrim - rightTrim}&nbsp;bp
                    </Typography>
                    
                </Stack>}
                <Stack direction={'row'}  sx={{color:'black'}} alignItems={'center'} textAlign={'left'}>
                    <Stack direction={'row'} columnGap={1} width={'160px'}>
                    <Typography fontSize={'.9em'} fontWeight='500' lineHeight={2}>
                        Left Trim:  
                    </Typography>
                    <Typography fontFamily={'poppins'} fontSize={'.9em'}  lineHeight={2}>
                        {leftTrim}
                    </Typography>
                    </Stack>
                    <Button size='small' disabled={leftTrim==0} variant="outlined" onClick={clearLeftTrim}>Clear</Button>
                </Stack>
                <Stack direction={'row'} sx={{color:'black'}} alignItems={'center'} textAlign={'left'}>
                <Stack direction={'row'} columnGap={1} width={'160px'}>
                    <Typography fontFamily={'poppins'} fontSize={'.9em'} fontWeight='500' lineHeight={2}> 
                        Right Trim:
                    </Typography>
                    <Typography fontFamily={'poppins'} fontSize={'.9em'} lineHeight={2}>
                        {rightTrim}
                    </Typography>
                </Stack>
                    <Button size='small' disabled={rightTrim==0}  variant="outlined"  onClick={clearRightTrim}>Clear</Button>
                </Stack> 
            </Stack>
            <Stack direction={'row'}>
                    {forwardSeq && forwardPosition !== null && (
                <ABIViewer key={`${forwardPosition}`} selectedData={forwardSeq} pos={forwardPosition} />
                )}
                {reverseSeq && reversePosition !== null && (
                <ABIViewer key={`${reversePosition}`} selectedData={reverseSeq} pos={reversePosition} reverse={true} />
                )}
                </Stack>
            <Box  justifyItems={'right'} textAlign={'right'} alignContent={'end'} >
	        {(selectedSeq?.trim_start > 0 || selectedSeq?.trim_end > 0) && (
                <Button
                  variant="outlined"
                  onClick={() => postData("undo_trim", {"pid": projectData?.project?.id, "file_id": selectedSeq?.file_id})}
                >
                  Undo Trim
                </Button>
                )}
                <Button
                  variant="contained"
                  sx={{backgroundColor:blue}}
                  onClick={() => postData("trim_sequence", {
                    pid: projectData?.project?.id,
                    file_id: selectedSeq?.file_id,
                    left_trim: leftTrim,
                    right_trim: rightTrim
                  })}
                >
                        Save
                </Button>
                        </Box>
            </Stack>  
        </Box>
        </ThemeProvider>
  );
}
