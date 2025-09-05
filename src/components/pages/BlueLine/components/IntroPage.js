/***
 * create project page component when the user inputs project details
 */
import {
  Box,
  Button,
  ButtonBase,
  createTheme,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Input,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  ThemeProvider,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import {
  blue,
  purple,
  darkBlue,
  darkPurple,
  medGrey,
  offWhite,
} from "./Colors";
import { Icon } from "components/pages/Icons";
import {
  api,
  useCreateProjectMutation,
  useGetUserProjectsQuery,
} from "features/api/apiSlice.ts";
import { useNavigate } from "react-router-dom";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { responsiveFontSizes, styled } from "@mui/material/styles";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
let theme = createTheme({
  typography: {
    fontFamily: "poppins",
    textTranform: "none",

    button: {
      textTransform: "none",
      fontFamily: "poppins",
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        variant: "contained",
      },
      styleOverrides: {
        contained: {
          backgroundColor: darkBlue,
        },
        outlined: {
          borderColor: darkBlue,
          color: darkBlue,
        },
        root: {
          boxShadow: "none",
          fontFamily: "poppins",
          textTransform: "none",

          fontSize: "16px",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontFamily: "poppins",
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        fullWidth: true,
        variant: "outlined",

        slotProps: {
          select: {
            MenuProps: {
              sx: {
                maxHeight: "50vh",
              },
            },
          },
          inputLabel: {
            variant: "filled",
            shrink: true,
            sx: {
              fontFamily: "poppins",
              fontSize: "18px",
              color: darkBlue,

              mb: "2px",
            },
          },
          htmlInput: {
            sx: {
              paddingTop: "26px",
              paddingBottom: "8px",
              className: "form-control",
              fontSize: "16px",
            },
          },
          input: {
            label: "",

            sx: {
              fontFamily: "poppins",
              fontSize: "16px",
              background: offWhite,
            },
          },
          formHelperText: {
            sx: {
              mx: "2px",
            },
          },
        },
      },
      styleOverrides: {
        root: {},
      },
    },
  },
});
theme = responsiveFontSizes(theme);
const StyledFormControlLabel = styled((props) => (
  <FormControlLabel {...props} />
))(({ theme, lineType }) => ({
  borderRadius: "4px",
  paddingRight: "16px",
  marginLeft: 0,
  // border:`solid 2px ${blue}`,
  backgroundColor: offWhite,
  color: darkBlue,
  ".Mui-checked": {
    color: lineType === "purple" ? purple : blue,
  },
  ":focus-within": {
    // backgroundColor:blue,
    // color:offWhite,
    outline: `solid 2px ${lineType === "purple" ? purple : blue}`,
  },
  variants: [
    {
      props: { checked: true },

      style: {
        color: lineType === "purple" ? purple : blue,
      },
    },
  ],
}));
function TypePurpleRadio() {
  const [value, setValue] = React.useState("paired");

  const handleChange = (event) => {
    setValue(event.target.value);
  };
  return (
    <FormControl>
      <FormLabel
        id="project-type-label"
        sx={{ color: darkBlue, "&.Mui-focused": { color: darkBlue } }}
      >
        Project Type
      </FormLabel>
      <RadioGroup
        row
        id="projectType"
        aria-labelledby="project-type-label"
        name="project-type-group"
        value={value}
        onChange={handleChange}
        sx={{
          justifyContent: { md: "start", sm: "center", xs: "center" },
        }}
      >
        <StyledFormControlLabel
          lineType="purple"
          checked={value === "single"}
          label={
            <Typography fontWeight={500} fontFamily={"poppins"}>
              Single End Reads
            </Typography>
          }
          value="single"
          control={
            <Radio
              disableFocusRipple={true}
              disableRipple={true}
              sx={{
                paddingY: 0,

                "&.Mui-checked": {
                  color: purple,
                },
              }}
            />
          }
        ></StyledFormControlLabel>
        <StyledFormControlLabel
          lineType="purple"
          checked={value === "paired"}
          label={
            <Typography fontWeight={500} fontFamily={"poppins"}>
              Paired End Reads
            </Typography>
          }
          value="paired"
          control={
            <Radio
              disableFocusRipple={true}
              disableRipple={true}
              sx={{
                "&.Mui-checked": {
                  color: purple,
                },
              }}
            />
          }
        ></StyledFormControlLabel>
      </RadioGroup>
    </FormControl>
  );
}
function TypeRadio() {
  const [value, setValue] = React.useState("sanger");

  const handleChange = (event) => {
    setValue(event.target.value);
  };
  return (
    <FormControl>
      <FormLabel
        id="sequencing-type-label"
        sx={{ color: darkBlue, "&.Mui-focused": { color: darkBlue } }}
      >
        Sequencing Type
      </FormLabel>
      <RadioGroup
        row
        id="seqType"
        aria-labelledby="sequencing-type-label"
        name="sequencing-type-group"
        value={value}
        onChange={handleChange}
        sx={{
          justifyContent: { md: "start", sm: "center", xs: "center" },
        }}
      >
        <StyledFormControlLabel
          checked={value === "sanger"}
          label={
            <Typography fontWeight={500} fontFamily={"poppins"}>
              Sanger
            </Typography>
          }
          value="sanger"
          control={
            <Radio
              disableFocusRipple={true}
              disableRipple={true}
              sx={{
                paddingY: 0,

                "&.Mui-checked": {
                  color: blue,
                },
              }}
            />
          }
        ></StyledFormControlLabel>
        <StyledFormControlLabel
          checked={value === "nanopore"}
          label={
            <Typography fontWeight={500} fontFamily={"poppins"}>
              Nanopore
            </Typography>
          }
          value="nanopore"
          control={
            <Radio
              disableFocusRipple={true}
              disableRipple={true}
              sx={{
                "&.Mui-checked": {
                  color: blue,
                },
              }}
            />
          }
        ></StyledFormControlLabel>
      </RadioGroup>
    </FormControl>
  );
}
const IntroPage = ({ lineType }) => {
  const navigate = useNavigate();
  const [create, { ...createOther }] = useCreateProjectMutation();
  const [error, setError] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "",
  });
  const projectsResponse = useGetUserProjectsQuery();
  const projectNames =
    projectsResponse?.data?.projects?.map((item) => item.title) || [];
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleToggle = (e, newType) => {
    setFormData({
      ...formData,
      type: newType,
    });
  };
  useEffect(() => {
    const match = projectNames.includes(formData.title);
    setError(match);
  }, [formData.title]);
  const dispatch = useAppDispatch();
  const projectTypeCodes = {
    blue: "PHY",
    green: "NGS",
    purple: "UB",
  };
  const handleCreate = async () => {
    const title = document.getElementById("title")?.value;
    const description = document.getElementById("description")?.value;
    const sequencing_type = document.querySelector(
      'input[name="sequencing-type-group"]:checked'
    )?.value;
    const data = {
      title: title,
      description: description,
      sequencing_type: sequencing_type,
      project_type: projectTypeCodes[lineType],
    };
    let resp;
    try {
      resp = await create(data).unwrap();
      navigate(resp.redirect);
      console.log(resp);
    } catch (err) {
      dispatch(showSnackbar(err.data.error, "error"));
      console.error(err);
    }
  };
  return (
    <ThemeProvider theme={theme}>
      <div style={{ height: { sm: "100%", md: "" } }}>
        <Stack
          direction="column"
          bgcolor={medGrey}
          color={darkBlue}
          gap={2}
          textAlign={{ md: "left", sm: "center", xs: "center" }}
        >
          {/*   
    <Typography  fontFamily='poppins'  variant={'h6'} sx={{ py:1}}>
       Start a new project</Typography> */}
          <Stack gap={2}>
            <Typography
              variant="h5"
              fontWeight={500}
              color="textPrimary"
              sx={{ alignSelf: "center", py: 1 }}
            >
              Create Project
            </Typography>

            <TextField
              autoFocus
              id="title"
              value={formData.title}
              onChange={handleChange}
              name="title"
              label="Project Title"
              error={error}
              helperText={
                error ? "A project with this title already exists." : undefined
              }
            ></TextField>
            <TextField
              multiline
              minRows={2}
              id="description"
              value={formData.description}
              onChange={handleChange}
              name="description"
              label="Description (optional)"
            ></TextField>
          </Stack>

          {/* <TextField id="title" required label="Project Title" variant="filled" sx={{backgroundColor:'white', borderRadius:1, fontFamily:'poppins'}}></TextField> */}
          {lineType === "blue" && <TypeRadio></TypeRadio>}
          {lineType === "purple" && <TypePurpleRadio />}
        </Stack>
        <Box mt={2}>
          <ButtonTooltip
            enableConditions
            onClick={handleCreate}
            loading={false}
            conditionTest={!error}
            tooltipProps={{
              title: "Invalid Project Title",
            }}
            buttonProps={{
              size: "medium",
              endIcon: <Icon icon="next" />,
              sx: {
                width: "100%",
              },
            }}
          >
            Create Project
          </ButtonTooltip>
          {/* <Button endIcon={<Icon icon='next'/>}
 fullWidth
 size='medium' 
 variant='contained'
 sx={{mb:2, backgroundColor:darkBlue,boxShadow:'none', color:offWhite, textTransform:'none',  fontFamily:'poppins'}} 
 onClick={()=>handleCreate()}>Start Project</Button> */}
        </Box>
      </div>
    </ThemeProvider>
  );
};

export default IntroPage;
