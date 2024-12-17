import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { Collapse, IconButton, Box, Table, TableContainer, TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";

function CollapsibleRow(props){
    const {row}= props;
    const [open, setOpen]= React.useState(false);
    return (
        <React.Fragment>
            
                <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} >
                    <IconButton
                    aria-label="expand row"
                    size="small"
                    onClick={() => setOpen(!open)}
                  >
                    {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                    </IconButton>
                </TableCell>
                <TableRow>
                <TableCell align='left' >
                   forward read
                </TableCell>
               </TableRow>
               <TableRow>
                <Collapse in={open} timeout="auto" unmountOnExit>
                 <TableCell align='left'>
           
                
                    
                    
                        reverse read
                  
               </TableCell>
            
                    </Collapse></TableRow>
            
            
        </React.Fragment>
    )
}
export default function CollapsibleTable(){
    return(
        
        <TableContainer component={Box}>
            <Table size='small' aria-label='pairing table'>
                <TableCell align='left'></TableCell>
                <TableCell align='left'>Sequence</TableCell>
                <TableBody>
                    <TableRow>
                    <CollapsibleRow></CollapsibleRow>
                    </TableRow>
                </TableBody>
            </Table>
        </TableContainer>
    )
}