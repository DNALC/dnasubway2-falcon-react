/***
 * create project page component when the user inputs project details
 */
import {
  Box,
  createTheme,
  FormControl,
  FormControlLabel,
  FormLabel,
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
  orange,
  darkBlue,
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
const StyledFormControlLabel = styled(FormControlLabel, {
  shouldForwardProp: (prop) => prop !== "lineType",
})(({ theme, lineType }) => ({
  borderRadius: "4px",
  paddingRight: "16px",
  marginLeft: 0,
  // border:`solid 2px ${blue}`,
  backgroundColor: offWhite,
  color: darkBlue,
  ".Mui-checked": {
    color: lineType === "purple" ? `${purple} !important` : lineType === "orange" ? `${orange} !important` : `${blue} !important`,
  },
  ":focus-within": {
    // backgroundColor:blue,
    // color:offWhite,
    outline: `solid 2px ${lineType === "purple" ? purple : lineType === "orange" ? orange : blue} !important`,
  },
  variants: [
    {
      props: { checked: true },

      style: {
        color: lineType === "purple" ? purple : lineType === "orange" ? orange : blue,
      },
    },
  ],
}));
function SequencingOptions({ lineType }) {
  const [seqType, setSeqType] = React.useState(
    lineType === "blue" ? "sanger" : lineType === "orange" ? "nanopore" : "illumina"
  );
  const [readType, setReadType] = React.useState("paired");
  const [annotationType, setAnnotationType] = React.useState("main_genome");

  const isPurple = lineType === "purple";
  const isOrange = lineType === "orange";
  const { username, superuser } = api?.endpoints?.getProfile?.useQueryState()?.data || {};
  const authorizedUsers = [
    "icohen1",
    "redida01",
    "skleinberger28",
    "sslaven28",
    "skqll",
    "rileymkemper",
    "pbelcastro27",
    "Stefan",
    "diannagobler",
    "abbyc_812",
    "lukeg27",
    "susan.bush",
    "jenny.ketterling@mines.edu",
    "AgDolphin",
    "MahiShukla",
    "addiegrace",
    "AaronNewman",
    "John_Poon",
    "Bingoismydog",
    "ianhendricks",
    "kaitlynmcd067",
    "lailarajpal",
    "Jacob11_",
    "TheoS12",
    "Jay_Kar",
    "dnalcethanb",
    "Angilena",
    "raiinbowpops",
    "sanjita",
    "Kier",
    "henger",
  ];
  const isAuthorized = superuser || authorizedUsers.includes(username);
  const isUnauthorizedPurple = !isAuthorized && isPurple;

  return (
    <Stack gap={2}>
      {/* Sequencing Type */}
      <FormControl>
        <FormLabel sx={{ color: darkBlue, "&.Mui-focused": { color: darkBlue } }}>
          Sequencing Type
        </FormLabel>

        <RadioGroup
          row
          name="sequencing-type-group"
          value={seqType}
          onChange={(e) => setSeqType(e.target.value)}
          sx={{ justifyContent: { md: "start", sm: "center", xs: "center" } }}
        >
          {/* Blue: Sanger | Purple: Illumina */}
	  {!isOrange && 
          <StyledFormControlLabel
            lineType={lineType}
            value={isPurple ? "illumina" : "sanger"}
            checked={seqType === (isPurple ? "illumina" : "sanger")}
            label={
              <Typography fontWeight={500} fontFamily="poppins">
                {isPurple ? "Illumina" : "Sanger"}
              </Typography>
            }
            control={<Radio disableRipple />}
          />}

          {/* Nanopore */}
          <StyledFormControlLabel
            lineType={lineType}
            value="nanopore"
            checked={seqType === "nanopore"}
            label={
              <Typography fontWeight={500} fontFamily="poppins">
                {isUnauthorizedPurple ? "Nanopore (coming soon)" : "Nanopore"}
              </Typography>
            }
            control={
              <Radio
                disableRipple
                disabled={isUnauthorizedPurple} // 🚫 disabled for purple
              />
            }
          />
        </RadioGroup>
      </FormControl>

      {/* Annotation Type (ONLY orange) */}
      {isOrange && (
        <FormControl>
          <FormLabel sx={{ color: darkBlue, "&.Mui-focused": { color: darkBlue } }}>
            Annotation Target
          </FormLabel>

          <RadioGroup
            row
            name="annotation-type-group"
            value={annotationType}
            onChange={(e) => setAnnotationType(e.target.value)}
            sx={{ justifyContent: { md: "start", sm: "center", xs: "center" } }}
          >
            <StyledFormControlLabel
              lineType="orange"
              value="main_genome"
              checked={annotationType === "main_genome"}
              label={
                <Typography fontWeight={500} fontFamily="poppins">
                  Main Genome
                </Typography>
              }
              control={<Radio disableRipple />}
            />

            <StyledFormControlLabel
              lineType="orange"
              value="plasmid"
              checked={annotationType === "plasmid"}
              label={
                <Typography fontWeight={500} fontFamily="poppins">
                  Plasmid
                </Typography>
              }
              control={<Radio disableRipple />}
            />
          </RadioGroup>
        </FormControl>
      )}
      {/* Read Type (ONLY purple) */}
      {isPurple && (
        <FormControl>
          <FormLabel sx={{ color: darkBlue, "&.Mui-focused": { color: darkBlue } }}>
            Read Type
          </FormLabel>

          <RadioGroup
            row
            name="read-type-group"
            value={readType}
            onChange={(e) => setReadType(e.target.value)}
            sx={{ justifyContent: { md: "start", sm: "center", xs: "center" } }}
          >
            <StyledFormControlLabel
              lineType="purple"
              value="single"
              checked={readType === "single"}
              label={
                <Typography fontWeight={500} fontFamily="poppins">
                  Single End Reads
                </Typography>
              }
              control={<Radio disableRipple />}
            />

            <StyledFormControlLabel
              lineType="purple"
              value="paired"
              checked={readType === "paired"}
              label={
                <Typography fontWeight={500} fontFamily="poppins">
                  Paired End Reads
                </Typography>
              }
              control={<Radio disableRipple />}
            />
          </RadioGroup>
        </FormControl>
      )}
    </Stack>
  );
}
const IntroPage = ({ lineType }) => {
  const navigate = useNavigate();
  const [create] = useCreateProjectMutation();
  const [error, setError] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "",
  });
  const projectsResponse = useGetUserProjectsQuery();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  useEffect(() => {
    const projectNames =
      projectsResponse?.data?.projects?.map((item) => item.title) || [];
    const match = projectNames.includes(formData.title);
    setError(match);
  }, [formData.title, projectsResponse?.data?.projects]);
  const dispatch = useAppDispatch();
  const projectTypeCodes = {
    blue: "PHY",
    green: "NGS",
    purple: "UB",
    orange: "SGA",
  };
  const handleCreate = async () => {
    const title = document.getElementById("title")?.value;
    const description = document.getElementById("description")?.value;
    const sequencing_type = document.querySelector(
      'input[name="sequencing-type-group"]:checked'
    )?.value;
    const read_type = document.querySelector(
      'input[name="read-type-group"]:checked'
    )?.value;
    const annotation_type = document.querySelector(
      'input[name="annotation-type-group"]:checked'
    )?.value;
    const data = {
      title: title,
      description: description,
      sequencing_type: sequencing_type,
      project_type: projectTypeCodes[lineType],
      ...(lineType === "purple" && { read_type }),
      ...(lineType === "orange" && { annotation_type }),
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
	  <SequencingOptions lineType={lineType} />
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
