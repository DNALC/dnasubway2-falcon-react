import { Alert, Snackbar } from "@mui/material";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import { clearSnackbar } from "features/api/snackbarActions";
import { useDispatch } from "react-redux";
import AlertSnackbar from "./BlueLine/components/AlertSnackbar";
import { useSelector } from "react-redux";

export default function SuccessSnackbar(){
    const dispatch=useAppDispatch();
    const { snackbarMessage, snackbarOpen, snackbarSeverity } = useSelector(
        state => state.snackbar
      );
      function handleClose() {
        dispatch(clearSnackbar());
      }
return(
    <Snackbar
     open={snackbarOpen}  
     onClose={handleClose} 
     autoHideDuration={5000} 
     anchorOrigin={{vertical:'top', horizontal:'center'}} 
     sx={{top:{xs:'70px', sm:'90px'}}}
    
    >
        <Alert
        key={new Date().getTime()}
        variant="filled"
        onClose={handleClose}
        severity={snackbarSeverity}
        sx={{width:'100%'}}
        >
          {Array.isArray(snackbarMessage)
            ? snackbarMessage.map((msg, idx) => <div key={idx}>{msg}</div>)
            : snackbarMessage}
        </Alert>
    </Snackbar>
    

)    
}
