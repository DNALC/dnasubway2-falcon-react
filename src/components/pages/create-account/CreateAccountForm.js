import { Autocomplete, Box, Stack, TextField, createTheme, ThemeProvider, Button, Typography, MenuItem, useMediaQuery, DialogContent, Dialog, DialogTitle } from "@mui/material";
//import { ALL_US_COLLEGES } from "us-colleges";
//import { FormControl, InputLabel, OutlinedInput, FormHelperText, InputBase, Input } from "@mui/material";
import React, {useRef, useState} from "react";

import { AnimatePresence, motion } from "framer-motion";

//import { ArrowForward, ArrowForwardIos, ArrowRight } from "@mui/icons-material";

//import Logo from "components/common/Logo";
import country from "i18n-iso-countries";
import enLocale from 'i18n-iso-countries/langs/en.json'
import { blue, darkBlue } from "../BlueLine/components/Colors.js";
import { ArrowBackIos, NavigateNext } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import Logo from "components/common/Logo";
import { Icon } from "../Icons";
import { useCreateAccountMutation } from "features/api/profileSlice.ts";
import { api, useLazyValidateAccountQuery } from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";

const theme=createTheme({
   typography:{
        fontFamily:'poppins',
        textTransform:'none',
        button:{
          textTransform:'none',
          fontFamily:'poppins'
        }
    
      },
    components:{
        MuiButton:{
            defaultProps:{
                variant:'contained'
            },
            styleOverrides:{
              contained:{
                backgroundColor:darkBlue,
              },
              text:{
                color:darkBlue
              },
              outlined:{
                borderColor:darkBlue,
                color:darkBlue
              },
                root:{
                    boxShadow:'none',
                    fontFamily:'poppins',
                    textTransform:'none',
                 
                    fontSize:'16px'
                }
            }
        },
        MuiMenuItem:{
          styleOverrides:{
            root:{
              fontFamily:'poppins'
            }
          }
        },
        MuiTextField:{
            defaultProps:{
                fullWidth:true, 
                variant:'outlined',
               
                slotProps:{
                  select:{
                    MenuProps:{
                      sx:{
                        maxHeight:'50vh'
                      }
                    }
                  },
                    inputLabel:{
                        variant:'filled',
                        shrink:true,
                        sx:{
                            fontFamily:'poppins',
                            fontSize:'18px',
                           
                           
                            mb:'2px'
                        }
                    },
                    /*htmlInput:{
                        sx:{
                          paddingTop:'26px',
                          paddingBottom:'8px',
                          className:'form-control',
                          fontSize:'16px'
                        }
                    },*/
                    input:{
                        label:'',
                      
                        sx:{
                            fontFamily:'poppins',
                            fontSize:'16px'
                        }
                    },
                    formHelperText:{
                        sx:{
                            mx:'2px'
                        }
                    }
                }
            },
            styleOverrides:{
                root:{
                    
                }
            }
        }
    }
})


const atLeastMinimumLength = (password) => new RegExp(/(?=.{8,})/).test(password);
const atLeastOneUppercaseLetter = (password) => new RegExp(/(?=.*?[A-Z])/).test(password);
const atLeastOneLowercaseLetter = (password) => new RegExp(/(?=.*?[a-z])/).test(password);
const atLeastOneNumber = (password) => new RegExp(/(?=.*?[0-9])/).test(password);
const atLeastOneSpecialChar = (password) => new RegExp(/(?=.*?[!@#$%^&*()/\\[\]\-,.?;:{}|<>_+=~`'])/).test(password); 
const hearAboutUs = {
  'fr': 'Friend', 
  'sd': 'Student',
  'is': 'Instructor',
  'cl': 'Colleague',
  'ws': 'Workshop',
  'cv': 'Convention',
  'de': 'Direct Email',
  'se': 'Search Engine',
  'in': 'Internet',
  'gb': 'UCSC Genome Browser',
  'sm': 'Social Media',
  'oo': 'Other',
  'np': 'Not Provided'
};
const statuses = {
  'ss': 'K-12 Student',
  'st': 'K-12 Teacher',
  'us': 'Undergraduate Student',
  'gs': 'Graduate Student',
  'pd': 'Postdoctorate',
  'cf': 'University/College Faculty',
  'cs': 'University/College Staff',
  'iu': 'Industrial User',
  'gu': 'Government User',
  'uu': 'Unaffiliated User',
  'nu': 'Nonprofit User',
  'oo': 'Other',
  'np': 'Not Provided'
};
const races = {
  'na': 'American Indian or Alaska Native',
  'as': 'Asian',
  'aa': 'Black or African American',
  'me': 'Middle Eastern or North African',
  'pi': 'Native Hawaiian or other Pacific Islander',
  'wh': 'White',
  'oo': 'Other',
  'pn': 'Prefer not to share'
};

country.registerLocale(enLocale)
const countries = country.getNames("en", { select: "official" });

const { US, ...restCountries } = countries;
const countryOptions = US ? { US, ...restCountries } : restCountries;
  
const ValidatedTextField = ({ label, validator, onChange, id, type, pattern, maxLength }) => {

    const [value, setValue] = useState("");
    const [error, setError] = useState(false);
    const handleChange = e => {
      const newValue = e.target.value;
      const errorMessage = validator(newValue);
      setValue(newValue);
      setError(errorMessage);
      onChange(!errorMessage);
    };
    
    return (
        <TextField
        fullWidth
        label={label}
        slotProps={{
          htmlInput: {
            pattern: pattern || "^.+$",
            maxLength: maxLength || "",
          }
        }}
        required={true}
        value={value}
        id={id}
        name={id}
        type={type || 'text'}
        onChange={handleChange}
        error={!!error}
        helperText={label==='Last Name'|| label==='First Name'?'':error}
        />
      );
    }; 
  const emailValidator = value => {
    // Simple regex
    //if (!/^[a-zA-Z0-9._:$!%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]+$/.test(value)) return "Invalid email address";
    // More complex regex
    //if (!/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/.test(value)) return "Invalid email address";
    if (value.length<1) return "Enter Email";
    // Less complex regex
    //if(!/^[^@]+@[^@]+\.[^@]+$/.test(value)) return "Invalid email address";
    return false;
  };
  const usernameValidator = value => {
    if (value.length<1) return "Enter username";
    if (value.startsWith('guest_')) return "Usernames that start with 'guest_' are reserved for guest accounts";
    if (!/^[\w.@+-]+$/.test(value)) return "Username can only contain alphanumeric, _, @, +, . and - characters";
    return false;
  };
  const firstNameValidator = value => {
    if (value.length<1) return "Enter First Name";
    return false;
  };
  const lastNameValidator= value => {
    if (value.length<1) return "Enter Last Name";
    return false;
  };
  const passwordValidator= value => {
    if (!atLeastMinimumLength(value)) return "Password must be at least 8 characters";
    if (!atLeastOneUppercaseLetter(value)) return "Password must contain at least one uppercase letter";
    if (!atLeastOneLowercaseLetter(value)) return "Password must contain at least one lowercase letter";
    if (!atLeastOneNumber(value)) return "Password must contain at least one number";
    if (!atLeastOneSpecialChar(value)) return "Password must contain at least one special character";
    if (value.length<1) return "Enter Password";
    return false;
  };
  /*const verifyValidator=value=>{
    return "Passwords do not match";
    return false
  }*/

  function Completed(){
    let navigate=useNavigate();
    return(
      <DialogContent>
      <Stack gap={2}>
        <Typography variant='h6'>
          Account created! 
        </Typography>
     <Typography variant='body1'>
      Select a page to get started:
     </Typography>
        <Button
        onClick={()=>navigate('/dashboard')}
        endIcon={<Icon icon='next'></Icon>}
        >
          View Dashboard
        </Button>
        <Button
        onClick={()=>navigate('/create/blue')}
        endIcon={<Icon icon='next'></Icon>}

        >
          Create Blue Line Project
        </Button>
        <Button
        onClick={()=>navigate('/create/purple')}
        endIcon={<Icon icon='next'></Icon>}

        >
          Create Purple Line Project
        </Button>
      </Stack>
      </DialogContent>
    )
  }
  function Form2({setCurrent, current}){
    const [value, setValue] = useState("");
    const [inputValue, setInputValue] = useState("");

    // Always filter (no min length restriction)
    /*const allCollegesArray = Object.values(ALL_US_COLLEGES);
    const allCollegesArrayWithLabel = allCollegesArray.map(college => ({
      ...college,
      label: college.name,  // add `label` field
    }));

    const filteredOptions = allCollegesArrayWithLabel.filter((college) =>
      college.label.toLowerCase().includes(inputValue.toLowerCase())
    );*/
    const [multiple, setMultiple]=useState([]);
    const [open, setOpen]=useState(false)
    const [createAccount, {...other}]=useCreateAccountMutation();
    const [trigger, result, lastPromiseInfo] = useLazyValidateAccountQuery({});
    const [errorMessage, setErrorMessage]=useState('')
    const handleValidateUsername=async(e)=>{
      const username=e.target.value;
      if (username.length<6) return;
      await trigger({'username':username}).unwrap()
      .then((data)=>{
        if (data.registered){
          setErrorMessage('This username is already taken.');
        } else {
          setErrorMessage('');
        }
      })
      .catch((error)=>{
        console.error(error);
      });
    }
    const dispatch=useAppDispatch();
    let navigate=useNavigate();
    const handleOpen=()=>{
      setOpen(true)
    }
    const handleClose=()=>{
      setOpen(false)
    }
    const handleMultiple=(e)=>{
      const{
        target:{value},

      }=e;
      setMultiple(typeof value === 'string' ? value.split(',') : value,)
    }
    const handleSubmit = (e) => {
      e.preventDefault();
      const form1Data = new FormData(document.querySelector("form#form1"));
      const form2Data = new FormData(document.querySelector("form#form2"));

      // Extract form data entries from FormData objects
      const form1DataObj = Object.fromEntries(form1Data);
      const form2DataObj = Object.fromEntries(form2Data);

      // Create the final combined object
      const combinedData = {
        ...form1DataObj,
        ...form2DataObj,
        ethnicity: ["pn"] // Replace ethnicity with an array with "pn"
        //ethnicity: multiple // Replace ethnicity with the array from "multiple"
      };
      if (!e.target.checkValidity()) {
          e.target.reportValidity();
          return;
      }
      createAccount(combinedData)
      .unwrap()
      .then((payload)=>dispatch(api.endpoints.getProfile.initiate()))
      .then(()=>handleOpen())
      .catch((error)=>dispatch(showSnackbar(error?.data?.error||'An unknown error has occurred.', 'error')))
      ;

    };
    return(
       <Stack sx={{display: current !== 'form2' ? 'none' : 'flex'}} direction={'column'} width={'100%'} maxWidth={600} margin={'auto'} gap={2} component={'form'} id='form2' noValidate onSubmit={handleSubmit}>
              <Typography variant='p'>
  Just one more thing! Tell us about yourself to complete your account.
</Typography>
            <TextField id='hear-about' name='source' label='How did you hear about us?' select required defaultValue="">
              {Object.keys(hearAboutUs).map((item, i)=>
              <MenuItem key={i} value={item}>{hearAboutUs[item]}</MenuItem>
              )}
            </TextField>  
            <TextField  id='select-status' name='occupation' label='Status/Occupation' select required defaultValue="">
            {Object.keys(statuses).map((item, i)=>
              <MenuItem key={i} value={item}>{statuses[item]}</MenuItem>
              )}

            </TextField>
            <TextField id="select-country" name='country' label="Country" select required defaultValue="">
              {Object.keys(countryOptions).map((item, i)=>
              <MenuItem key={i} value={item}>{countryOptions[item]}</MenuItem>
              )}
            </TextField>
            <TextField  id='zip-code' name='zip' label='Zip Code' required slotProps={{htmlInput: { maxLength: '12' }}}>

            </TextField>
            <TextField id='institution' name='institution' label='Your School/Institution' slotProps={{htmlInput: { maxLength: '64' }}} />
	    {false && <Autocomplete
              freeSolo
              id="institution"
              //options={filteredOptions}
              value={value}
              onChange={(event, newValue) => setValue(newValue)}
              inputValue={inputValue}
              onInputChange={(event, newInputValue) => { setInputValue(newInputValue); console.log(newInputValue) }}
              filterOptions={(x) => x} // disable built-in filter
              getOptionLabel={(option) =>
                typeof option === "string" ? option : option.label
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  name="institution"
                  label="Your School/Institution"
                  inputProps={{
                    ...params.inputProps,
                    maxLength: 64, // merge with MUI input props
                  }}
                />
              )}
            />}
            <TextField id="select-gender" name='gender' label="Gender" select defaultValue="-" hidden>
            <MenuItem value="m">Male</MenuItem>
            <MenuItem value="f">Female</MenuItem>
            <MenuItem value="n">Non-Binary/Other</MenuItem>
            <MenuItem value='-'>I prefer not to share</MenuItem>
            </TextField>
            <TextField 
            id="select-race" 
            label="Race" 
            name="ethnicity" 
            value={["pn"]}
            //value={multiple}
            //onChange={handleMultiple}
            hidden
            select 
            slotProps={{select:{multiple:true}}}
            >
            {Object.keys(races).map((item, i)=>
              <MenuItem key={i} value={item}>{races[item]}</MenuItem>
              )}
            </TextField>
            <Stack direction='row' sx={{justifyContent:'space-between'}}>
             <Box textAlign={'end'} pt={2}  >
            <Button
            fullWidth
            variant="text"
            size="large"
            onClick={()=>setCurrent('form1')}
             startIcon={<Icon icon='before'></Icon>}
             >
                Back
            </Button>
            </Box>
             <Box textAlign={'end'} pt={2} >

            <Button
            size="large"
            variant="contained"
            fullWidth
            type="submit"
            endIcon={<Icon icon='next'></Icon>}
            >
              Finish

            </Button>
            </Box>
            </Stack>
            <Dialog
            closeAfterTransition={false}
            maxWidth='sm'
            open={open}
            onClose={handleClose}
            
            >

              <Completed></Completed>
            </Dialog>
        </Stack>
    )
  }
  function Form1({setCurrent, current}){
     const formValid = useRef({ email: false , firstName:false, lastName:false, username:false, password:false, verifyPassword:false});
    //const [passwordValue, setPasswordValue]=useState('')
    const handleSubmit = e => {
        e.preventDefault();
        /*const password = document.querySelector("#password");
        const verify = document.querySelector("#verify-password");
        if (password.value !== verify.value) {
            verify.setCustomValidity("Passwords do not match");
        } else {
            verify.setCustomValidity("");
        }
        if (!e.target.checkValidity()) {
            e.target.reportValidity();
            return;
        }*/
        setCurrent('form2')
        // if (Object.values(formValid.current).every(isValid => isValid)) {
        //   alert("Form is valid! Submitting the form...");
        // } else {
        //   alert("Form is invalid! Please check the fields...");
        // }
      };
       let navigate=useNavigate();
        const matches=useMediaQuery(theme.breakpoints.down('md'));
  
      return(
        <Stack sx={{display: current !== 'form1' ? 'none' : 'flex'}} direction={'column'} width={'100%'} maxWidth={600} margin={'auto'} gap={2} component={'form'} id='form1' noValidate onSubmit={handleSubmit}>
         <Typography variant='p'>
  Welcome to DNA Subway! Enter your details below to get started.
</Typography>
<Stack direction={{md:'column', lg:'row'}} gap={2}  width={'100%'} alignItems={'center'}>
        {/* <TextField 
        fullWidth
        required
        id="first-name"
        // onChange={(event)=>setFirstName(event.target.value)}
        label="First Name"
      
        >
        </TextField>
        <TextField
        fullWidth
        required
        id='last-name'
        label='Last Name'
        > 

        </TextField> */}
        <ValidatedTextField
        label='First Name'
        id='first'
        validator={firstNameValidator}
        onChange={isValid=>(formValid.current.firstName=isValid)}
        maxLength="150"
        />
        <ValidatedTextField
        label='Last Name'
        id='last'
        validator={lastNameValidator}
        onChange={isValid=>(formValid.current.lastName=isValid)}
        maxLength="150"
        />
     </Stack>
     <Stack alignItems={'center'}gap={2}>
        <ValidatedTextField
        label='Email'
        id='email'
        type='email'
        validator={emailValidator}
        onChange={isValid=>(formValid.current.email=isValid)}
        maxLength="254"
        />
         
        <ValidatedTextField
        id='username'
        label='Username'
        maxLength="150"
        validator={usernameValidator}
        onChange={isValid=>(formValid.current.username=isValid)}
        />
        
        <ValidatedTextField
        label='Password'
        id='password'
        pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*\(\)\/\\\[\]\-,.?;:\{\}\|<>_+=~`'])[A-Za-z\d!@#$%^&*\(\)\/\\\[\]\-,.?;:\{\}\|<>_+=~`']{8,}$"
        type='password'
        validator={passwordValidator}
        onChange={isValid=>(formValid.current.password=isValid)}
        />
      
        <TextField
    
        id='verify-password'
        name='verify'
        type='password'
        label='Verify Password'
        onChange={(e)=>e.target.value}
        />
        
    </Stack>
    <Stack direction='row' sx={{justifyContent:'space-between'}}>
      <Box textAlign={'end'} pt={2}  >

      <Button
      sx={{
        display:matches?'':'none'
      }}
       fullWidth
       variant='text'
       size="large"
       onClick={()=>navigate('/')}
       startIcon={<Icon icon='before'></Icon>}
        >
            Back
        </Button>
    </Box>
    <Box textAlign={'end'} pt={2}  >

        <Button
       fullWidth
       variant='contained'
       size="large"
       type="submit"
       endIcon={<NavigateNext/>}
        >
            Continue
        </Button>
    </Box>
        </Stack>
    </Stack>
      )
    
}
export default function CreateAccountForm(){
const [current, setCurrent]=useState('form1')
const matches=useMediaQuery(theme.breakpoints.down('md'));
 
//const [isVisible, setVisible]=useState([true, false]);
   
    return(
        <ThemeProvider theme={theme}> 
             
                <Stack direction={'column'} width={'100%'} maxWidth={600} marginX={'auto'} maxHeight={'100dvh'}  justifyContent={'center'}>


{/* <Button
          startIcon={<ArrowBackIos/>}
          size='small'
          variant='text'
          sx={{
            m:{xs:2, sm:4},
            color:blue,
            textTransform:'none',
            fontFamily:'poppins',
            display:matches?'':'none',
            fontWeight:'500',
           

          }}
        onClick={()=>navigate('/')} >
          Back 
        </Button> */}
<Typography fontFamily={'poppins'} textAlign={{sm:'center', md:'left'}} fontWeight={'600'} variant="h5" >
  Set up your account
</Typography>

   </Stack>
   <Box >
    <AnimatePresence mode="popLayout">
               <motion.div
               style={{width:'100%'}}
               key='form1'
               initial={{ opacity: 0 }}
               animate={{ opacity: 1}}
               exit={{ opacity: 0 }}>
               
               <Form1 current={current} setCurrent={setCurrent}></Form1>
               </motion.div>
               <motion.div
               style={{width:'100%'}}
               key='form2'
               initial={{ opacity: 0, }}
               animate={{ opacity: 1, }}
               exit={{ opacity: 0,  }}>
               <Form2 setCurrent={setCurrent} current={current}></Form2>
               </motion.div>
             </AnimatePresence>   
         </Box>

            </ThemeProvider>   
    )
  


}
