import { Alert, Button, Snackbar } from "@mui/material";
import React from "react";

export default function AlertSnackbar(props){
  const {severity, children, open, setOpen, keyValue}=props
//severity options are success, warning, error, info
    // const [open, setOpen] = React.useState(false);

//   const handleClick = () => {
//     setOpen(true);
//   };
  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };

  return(
    <div>
        {/* <Button onClick={handleClick}>Alert Example</Button> */}
        <Snackbar open={open}  onClose={handleClose} autoHideDuration={7000} anchorOrigin={{vertical:'top', horizontal:'center'}} sx={{top:{xs:'70px', sm:'90px'}}}>
            <Alert 
            key={keyValue}
            variant="filled"
            onClose={handleClose}
            severity={severity}
            sx={{width:'100%'}}>
                {children}
            </Alert>
        </Snackbar>
    </div>
  )
}