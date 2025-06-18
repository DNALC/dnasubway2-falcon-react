import { Button, createTheme, ThemeProvider, Tooltip } from "@mui/material";
//import { Box, styled, useThemeProps } from "@mui/material";
import React, { forwardRef, useEffect, useRef, useState } from "react";
import PropTypes from 'prop-types';
import { blue, darkBlue } from "./BlueLine/components/Colors";
//import { Edit } from "@mui/icons-material";


const theme=createTheme({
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
        MuiButtonBase:{
            styleOverrides:{
            
                root:{
                    
                    
                    
                }
            }
        },
        MuiButton:{
            defaultProps:{
                variant:'contained',
                size:'medium',
                disableElevation:true,
                disableFocusRipple:true

            },
            styleOverrides:{
                root:{
                    '&:focus-within':{
                         outline:`2px solid black`,
                         backgroundColor:darkBlue
                    }
                   ,
              
                }
                
            }
        },
        MuiTooltip:{
            defaultProps:{
                arrow:true,
                disableHoverListener:true,
                disableFocusListener:true,
                disableTouchListener:true,
                describeChild:true
            },
          
        }
    }
})

const CustomTooltip=forwardRef((props, ref)=>{
    //const {children, title='Provide title prop', open, onOpen, onClose, sx, ...other}=props
    const { children, title='Provide title prop', open, onOpen, onClose, sx } = props;
    
 
    return(
        <Tooltip
        slotProps={{
            popper:{
              sx:{
                textAlign:'center'
              }
            }
          }}
        title={title}
        open={open}
        onOpen={onOpen}
        onClose={onClose}
        sx={sx}
        ref={ref} 
        {...props}>
            {children}
        </Tooltip>
    )
});
const CustomButton=forwardRef((props, ref)=>{
    //const {children, sx, onClick, loading, label, ...other}=props
    const { children, sx, onClick, loading, label } = props;
    const actionRef=useRef();
    return(
        <Button 
        action={actionRef}
        onClick={onClick}
        loading={loading}
        aria-label={label}
        sx={sx}
        {...props}
        ref={ref}>
          {children}
        </Button>
    )

});


const ButtonTipComponent=forwardRef(function ButtonTipComponent(props, ref){
   
    const {
        children, 
        buttonProps, 
        tooltipProps, 
        onClick,
        enableConditions,
        conditionTest, 
        loading,
        loadingTime=2000,
          ...other 
        }=props;
    const [open, setOpen]=useState(false);
    const [initLoading, setInitLoading]=useState(false);
    const [loadingState, setLoadingState]=useState(false);
    const [conditionMet, setConditionMet]=useState(true);
    const [label, setLabel]=useState(children)
    
    useEffect(()=>{
        if (enableConditions){
            const boolean= Boolean(conditionTest)
            setConditionMet(boolean.valueOf())
        }else{
            setConditionMet(true)
        }
    }, [enableConditions, conditionTest])
  
    const handleOpen=()=>{
        setOpen(true);
    };
    const handleClose=()=>{
        setOpen(false);
     };     
    let loadingTimeout
   const handleLoading=()=>{
      setInitLoading(true)
      clearTimeout(loadingTimeout)
      loadingTimeout= setTimeout(()=>{
            setInitLoading(false)
        }, loadingTime);
        
    }
    const handleClick=()=>{
       
        if (conditionMet){
            setOpen(false);
            onClick();
            handleLoading();
            setLabel(children)
        }else{
            setLabel(undefined)
            setOpen(true);
        }
    }
    useEffect(() => {
        const timeout = setTimeout(() => {
          setOpen(false)
        }, 2500);
        return () => clearTimeout(timeout);
      });

    
    useEffect(()=>{
      
        
    if (loading || initLoading){
        setLoadingState(true);

    }else{
        setLoadingState(false)
    }
   }, [loading, initLoading]);
    return(
        <ThemeProvider theme={theme}> 
        <CustomTooltip ref={ref} {...other} {...tooltipProps} open={open} onClose={handleClose} onOpen={handleOpen}>
            <CustomButton ref={ref} {...other} {...buttonProps} label={label} onClick={handleClick} loading={loadingState}>
                {children}
            </CustomButton>
        </CustomTooltip>
        </ThemeProvider>
    )
});

export function ButtonTooltip(props){
    //const {children, ...other}=props
    const { children } = props;
    return(
        <ButtonTipComponent {...props}>{children}</ButtonTipComponent>
    )

};
ButtonTooltip.propTypes={
    enableConditions: PropTypes.bool,
    conditionTest: PropTypes.oneOfType([
        PropTypes.bool,
        PropTypes.func
    ]),
    onClick: PropTypes.func,
    tooltipProps: PropTypes.object,
    loading:PropTypes.bool,
    buttonProps: PropTypes.object,
    children: PropTypes.node.isRequired,


};
/*function ButtonTooltipExample(){
    const example=4
    const conditionTest=example>2;
    
     return(
        <div>
<ButtonTipComponent

tooltipProps={{title:"Need a bigger number"}} 
buttonProps={{variant:'contained'}}
enableConditions
conditionTest={conditionTest}
onClick={()=>console.log(example)}
>
    Message
    </ButtonTipComponent>
            
        </div>
        
     )
};*/
