import React, { useEffect } from "react";
import {
  Box,
  Button,
  Stack,
  ThemeProvider,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import IntroPage from "./IntroPage";
import { api } from "features/api/apiSlice.ts";
import IntroComponent from "./IntroComponent";
import { ArrowBackIos } from "@mui/icons-material";
import { blue, orange, purple, medGrey, offWhite } from "./Colors";
import { useNavigate } from "react-router-dom";

/**
 * Renders the main content for the Blue Line or Purple Line project introduction page.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {"blue"|"purple"|"orange"} props.type - The type of line to display ("blue" for Blue Line, "purple" for Purple Line, "orange" for Orange Line).
 * @returns {JSX.Element} The rendered page content, including navigation, introduction, and details based on the selected line type.
 */
function PageContent({ type }) {
  let navigate = useNavigate();
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Box
      sx={{
        bgcolor: offWhite,
        display: "inline-flex",
        flexDirection: "column",
        minHeight: "100dvh",
        width: "100%",
      }}
    >
      <ThemeProvider theme={theme}>
        {/* <AppBarMui /> */}
        {/* <Typography variant='h4' fontFamily={'poppins'}>Next Stop:</Typography> */}
        <Box>
          <Button
            startIcon={<ArrowBackIos />}
            size={"small"}
            sx={{
              m: { xs: 2, sm: 4 },
              color: type === "blue" ? blue : type === "orange" ? orange : type === "purple" ? purple : type,
              textTransform: "none",
              fontFamily: "poppins",
              position: matches ? "absolute" : "relative",
              fontWeight: "500",
            }}
            onClick={() => navigate("/dashboard")}
          >
            Back
          </Button>
        </Box>
        <Stack sx={{ height: "100%", width: "100%", alignItems: "center" }}>
          <Stack
            direction={{ sm: "column", md: "row" }}
            maxWidth={"1300px"}
            width={"100%"}
          >
            <Stack
              direction={"column"}
              p={matches ? 2 : 4}
              margin={{ sm: "2", md: "auto" }}
              sx={{ flex: 1, width: { sm: "100%", md: "60%" } }}
            >
              <Stack
                direction={"column"}
                gap={0.5}
                mb={3}
                textAlign={{ md: "left", sm: "center", xs: "center" }}
              >
                <Typography
                  variant={matches ? "h6" : "h5"}
                  sx={{
                    fontWeight: "bold",
                    fontFamily: "poppins",
                    color: type === "blue" ? blue : type === "purple" ? purple : type === "orange" ? orange : medGrey,
                  }}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)} Line{type === "purple" || type === "orange" ? " (Beta)" : ""}:
                </Typography>
                <Typography
                  variant={matches ? "subtitle1" : "h5"}
                  sx={{ fontFamily: "poppins", color: type === "blue" ? blue : type === "purple" ? purple : type === "orange" ? orange : medGrey }}
                >
                  { type === "blue" ? "Determine Sequence Relationships" : type === "purple" ? "Metabarcoding Analysis" : type === "orange" ? "Small Genome Assembly" : "" }
                </Typography>
              </Stack>
              <IntroComponent lineType={type} />
            </Stack>
            <Stack
              sx={{
                flex: 1,
                backgroundColor: medGrey,
                maxWidth: { lg: "800px" },
                p: matches ? 2 : 4,
                maxHeight: "100%",
                m: { sm: 0, md: "auto" },
                borderRadius: { sm: 0, md: 4 },
                height: matches ? "100%" : "unset",
              }}
            >
              <IntroPage matches={matches} lineType={type} />
            </Stack>
          </Stack>
        </Stack>
      </ThemeProvider>
    </Box>
  );
}
export default function ProjectIntro({ type }) {
  const profileState = api.endpoints.getProfile.useQueryState().isError;
  const navigate = useNavigate();

  useEffect(() => {
    if (profileState) {
      navigate("/sign-in");
    }
  }, [profileState, navigate]);
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        minHeight: "100dvh",
        width: "100%",
      }}
    >
      <PageContent type={type}></PageContent>
    </div>
  );
}
