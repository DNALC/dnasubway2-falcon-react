import React, { Fragment } from "react";

import whiteSubwayMap from "assets/img/white-subway-map.jpeg";
import studentNanopore from "assets/img/student-nanopore.png";
import gloveNanopore from "assets/img/nanopore-glove.webp";

import { useNavigate } from "react-router-dom";
//import { Link, useRoutes } from 'react-router-dom';

//import { createTheme, Divider, Popover, ThemeProvider } from '@mui/material';
import {
  Box,
  Button,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

//import { blue, grey } from '../BlueLine/components/Colors.js';
import {
  darkBlue,
  //medGrey,
  offWhite,
  textSecondary,
} from "../BlueLine/components/Colors.js";
import { motion } from "framer-motion";
//import { ArrowForward, ArrowForwardIos } from '@mui/icons-material';
import { DescriptionSection } from "./DescriptionSection";
import { api } from "features/api/apiSlice.ts";
import {
  useGuestLoginMutation,
  useLogoutMutation,
} from "features/api/profileSlice.ts";

//Top section of landing page with intro text and buttons to create project/sign in

const Buttons = (props) => {
  const { id, itemVariants } = props;
  const navigate = useNavigate();
  const profileState = api.endpoints.getProfile.useQueryState().isError;
  const [guestLogin] = useGuestLoginMutation();
  const [logout] = useLogoutMutation();

  const yesProfileButtons = (
    <Fragment>
      <Button
        aria-describedby={id}
        onClick={() => navigate("/create/blue")}
        size="medium"
        sx={{
          textTransform: "capitalize",
          textDecoration: "underline",
          fontFamily: "poppins",
        }}
      >
        Create Project
      </Button>
      <Button
        onClick={logout}
        size="medium"
        sx={{
          textTransform: "capitalize",
          textDecoration: "underline",
          fontFamily: "poppins",
        }}
      >
        Sign Out
      </Button>
    </Fragment>
  );

  const noProfileButtons = (
    <Fragment>
      <Button
        onClick={() => {
          guestLogin()
            .unwrap()
            .then(() => navigate("/dashboard"));
        }}
        size="medium"
        sx={{
          textTransform: "capitalize",
          fontFamily: "poppins",
          textDecoration: "underline",
        }}
      >
        Continue as Guest
      </Button>
      <Button
        size="medium"
        sx={{
          textTransform: "capitalize",
          fontFamily: "poppins",
          textDecoration: "underline",
        }}
        onClick={() => navigate("/create-account")}
      >
        Create Account
      </Button>
      <Button
        // endIcon={<ArrowForward/>}
        size="medium"
        sx={{
          textTransform: "capitalize",
          fontFamily: "poppins",
          textDecoration: "underline",
        }}
        onClick={() => navigate("/sign-in")}
      >
        Sign In
      </Button>
    </Fragment>
  );

  return (
    <Stack
      component={motion.div}
      variants={itemVariants}
      direction={"row"}
      sx={{ flexWrap: "wrap", py: 2, gap: 2, justifyContent: "center" }}
    >
      {profileState ? noProfileButtons : yesProfileButtons}
    </Stack>
  );
};

/*function Section2(){
  return(
    <Stack 
    sx={{minHeight:'400px', background:darkBlue, py:6, px:4}}
    >
     <Typography variant='subtitle1' sx={{fontWeight:400, maxWidth:'600px', lineHeight:2, color:offWhite}}>
     DNA Subway 2.0 ties together powerful bioinformatics tools and databases to bring you the ability to assemble gene models, investigate genomes, work with phylogenetic trees, and analyze DNA barcodes.

     </Typography>
    </Stack>
  )
}*/
export function Hero() {
  const theme = useTheme();
  const smallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  //const navigate = useNavigate();
  const profileInfo = api.endpoints.getProfile.useQueryState().data;

  console.log(profileInfo);
  //const [data, setData] = useState(null);
  //const [signedIn, setSignedIn] = useState(false);

  /*const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const container=document.querySelector('main')*/
  //const open = Boolean(anchorEl);
  const loading = api.endpoints.getProfile.useQueryState().isLoading;
  const open = null;
  const id = open ? "create-popover" : undefined;
  const visible = { opacity: 1, y: 0, transition: { duration: 1 } };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible,
  };

  return (
    <Stack direction={"column"} sx={{ width: "100%" }}>
      <Box
        sx={{
          display: "flex",

          backgroundImage: `linear-gradient(to left, ${offWhite}60, ${offWhite}60),url(${whiteSubwayMap})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "bottom",
        }}
      >
        <Stack
          sx={{
            width: "100%",
          }}
        >
          <Stack
            direction={"column"}
            sx={{
              p: { sm: 8, xs: 5 },
              minHeight: "88dvh",
              justifyContent: "center",
              textAlign: "center",
              alignItems: "center",
              background: `radial-gradient(ellipse at center, ${offWhite} 40%, transparent 100% )`,
            }}
          >
            {!loading && (
              <Stack
                component={motion.div}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, transition: { duration: 1 } }}
                variants={{
                  visible: { transition: { staggerChildren: 0.5, delay: 0.3 } },
                }}
                sx={{ fontFamily: "poppins", gap: 3, maxWidth: "860px" }}
              >
                <Box component={motion.div} variants={itemVariants}>
                  <Typography
                    variant={smallScreen ? "h6" : "h4"}
                    sx={{
                      fontFamily: "poppins",
                      fontWeight: "700",
                      lineHeight: "2",
                      color: darkBlue,
                    }}
                  >
                    <span style={{ fontWeight: "600" }}>
                      {" "}
                      Simple & Powerful
                    </span>
                    <br /> Bioinformatics Workflow
                  </Typography>
                </Box>
                <Box component={motion.div} variants={itemVariants}>
                  <Typography
                    variant={"body1"}
                    sx={{
                      color: textSecondary,
                      fontWeight: "400",
                      lineHeight: "1.75",
                      fontSize: smallScreen ? ".9rem" : "1rem",
                      textWrap: "pretty",
                    }}
                  >
                    DNA Subway 2.0 is an educational platform that leverages
                    research-grade bioinformatics tools and high performance
                    computing to create an intuitive experience for both
                    students and educators.
                  </Typography>
                </Box>

                <Buttons id={id} itemVariants={itemVariants}></Buttons>
              </Stack>
            )}
          </Stack>
        </Stack>
      </Box>
      {/* <Divider sx={{borderColor:'white'}} /> */}

      {/* <Box width={'100%'} maxHeight={'600px'}>
         <img src={bg1} style={{ width:"100%"}} alt='Nanopore Sequencing computer visual'></img>
          </Box> */}
      <Stack
        sx={{
          backgroundColor: offWhite,
          py: smallScreen ? 5 : 12,
          px: smallScreen ? 4 : 7,
          gap: smallScreen ? 3 : 10,
        }}
      >
        <Stack
          component={motion.div}
          initial={itemVariants.hidden}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
          viewport={{ amount: 0.4, once: true }}
          sx={{
            columnGap: 10,
            rowGap: 3,
          }}
          direction={{
            md: "row-reverse",
            lg: "row-reverse",
            xl: "row-reverse",
          }}
        >
          <Stack sx={{ width: "100%", gap: 3 }}>
            <Typography
              variant="h5"
              sx={{ color: darkBlue, textWrap: "pretty", fontWeight: 600 }}
            >
              TODAY! <em>DNA Subway 2.0</em> Educator Webinar
            </Typography>
            <Typography variant="body1" sx={{ color: darkBlue, lineHeight: 2 }}>
              Join Jason Williams on Tuesday, February 24<sup>th</sup> for a virtual demonstration of <em>DNA Subway 2.0</em>, with a walk-through of the new interface, enhanced Blue Line analysis tools, and more. This is your chance to ask questions, troubleshoot, and receive personalized guidance on how to integrate <em>DNA Subway 2.0</em> into your teaching.
            </Typography>
            <Box><Button href="https://cshl-dnalc.zoom.us/webinar/register/WN_31dQAQ_qSFKkdhZO4Gi9hA#/registration" target="_blank" variant="contained">REGISTER</Button></Box>
          </Stack>

          <Box
            sx={{
              width: "100%",
              maxHeight: "280px",
              minHeight: "200px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                display: "contents",
                width: "100%",
              }}
            >
              <img
                style={{
                  width: "100%",
                  maxHeight: "100%",
                  objectFit: "cover",
                  borderRadius: "4px",
                }}
                alt="student doing nanopore sequencing"
                src="https://dnalc.cshl.edu/assets/images/feature-DNA-Subway-2.jpg"
              />
            </Box>
          </Box>
        </Stack>
        <Stack
          component={motion.div}
          initial={itemVariants.hidden}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
          viewport={{ amount: 0.2, once: true }}
          sx={{
            columnGap: 10,
            rowGap: 3,
            marginBottom: 2,
          }}
          direction={{ md: "row", lg: "row", xl: "row" }}
        >
          <Stack sx={{ width: "100%", gap: 3 }}>
            <Typography
              variant="h5"
              sx={{ color: darkBlue, textWrap: "pretty", fontWeight: 600 }}
            >
              Developed with Education in Mind
            </Typography>
            <Typography variant="body1" sx={{ color: darkBlue, lineHeight: 2 }}>
              DNA Subway is built to be a helpful utility to educators who would
              like to introduce their students to complex DNA analysis concepts
              and processes. With this tool, students can engage in their own
              learning and bring to life concepts in molecular biology and
              genetics.
            </Typography>
          </Stack>
          <Box
            sx={{
              width: "100%",
              maxHeight: "280px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                display: "contents",
                width: "100%",
              }}
            >
              <img
                style={{
                  width: "100%",
                  maxHeight: "100%",
                  objectFit: "cover",
                  borderRadius: "4px",
                }}
                alt="student doing nanopore sequencing"
                src={`${studentNanopore}`}
              />
            </Box>
          </Box>
        </Stack>
        <Stack
          component={motion.div}
          initial={itemVariants.hidden}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
          viewport={{ amount: 0.4, once: true }}
          sx={{
            columnGap: 10,
            rowGap: 3,
          }}
          direction={{
            md: "row-reverse",
            lg: "row-reverse",
            xl: "row-reverse",
          }}
        >
          <Stack sx={{ width: "100%", gap: 3 }}>
            <Typography
              variant="h5"
              sx={{ color: darkBlue, textWrap: "pretty", fontWeight: 600 }}
            >
              Integrated with the Latest Technologies
            </Typography>
            <Typography variant="body1" sx={{ color: darkBlue, lineHeight: 2 }}>
              DNA Subway incorporates many of the latest open source
              bioinformatics software tools into its workflows. This iteration
              of DNA Subway debuts a brand new support for nanopore sequence
              analysis in the{" "}
              <em>Blue Line: Determine Sequence Relationships</em> workflow.
            </Typography>
          </Stack>

          <Box
            sx={{
              width: "100%",
              maxHeight: "280px",
              minHeight: "200px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                display: "contents",
                width: "100%",
              }}
            >
              <img
                style={{
                  width: "100%",
                  maxHeight: "100%",
                  objectFit: "cover",
                  borderRadius: "4px",
                }}
                alt="student doing nanopore sequencing"
                src={`${gloveNanopore}`}
              />
            </Box>
          </Box>
        </Stack>
      </Stack>
      <DescriptionSection></DescriptionSection>
    </Stack>
  );
}
