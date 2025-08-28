import {
  Box,
  Button,
  createTheme,
  FormHelperText,
  Stack,
  TextField,
  ThemeProvider,
  Typography,
} from "@mui/material";
import React, { Fragment } from "react";
import { Link, useNavigate } from "react-router-dom";
import paths from "routes/paths";
import { useForgotPasswordMutation } from "features/api/profileSlice.ts";
import {
  backgroundGrey,
  darkBlue,
  offWhite,
} from "./BlueLine/components/Colors";
import AppBarMui from "./AppBarMui";
import { Icon } from "./Icons";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { KeyboardArrowLeft } from "@mui/icons-material";

export default function ForgotPassword() {
  const [forgotPassword, { ...forgotOther }] = useForgotPasswordMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const formDataObj = Object.fromEntries(formData);
    if (!e.target.checkValidity()) {
      e.target.reportValidity();
      return;
    }
    let resp;
    try {
      resp = await forgotPassword(formDataObj).unwrap();
      dispatch(
        showSnackbar("Password reset link sent to your email.", "success")
      );
    } catch (err) {
      dispatch(showSnackbar(err.data.error, "error"));
      console.error(err);
      return;
    }
  };
  return (
    <Fragment>
      <AppBarMui></AppBarMui>

      <Stack padding={2} sx={{ height: "100%" }}>
        <Stack
          gap={2}
          component={"form"}
          noValidate
          onSubmit={handleSubmit}
          sx={{
            padding: 1,
            maxWidth: "600px",
            minWidth: "200px",
            mx: "auto",
            width: "100%",
            backgroundColor: offWhite,
            borderRadius: 2,

            p: 3,
          }}
        >
          <Box>
            <Button
              startIcon={<KeyboardArrowLeft />}
              size="small"
              onClick={() => navigate(paths.signIn)}
            >
              Return to Sign In
            </Button>
          </Box>
          <Stack gap={1} px={1} pt={1} pb={1}>
            <Typography
              fontFamily={"poppins"}
              textAlign={{ md: "left" }}
              fontWeight={"600"}
              variant="h5"
            >
              Forgot Password?
            </Typography>
            <Typography variant="body1" color="textPrimary">
              Submit your email to receive a password reset link.
            </Typography>
          </Stack>
          {/* <ThemeProvider theme={theme}> */}
          <TextField type="email" id="email" name="email" label="Email" />
          {/* </ThemeProvider> */}
          <Stack
            rowGap={2}
            sx={{
              mt: 1,
              mb: 2,
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
            }}
          >
            <Button
              sx={{ width: "100%" }}
              variant={"contained"}
              type="submit"
              endIcon={<Icon icon="next"></Icon>}
            >
              Submit
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </Fragment>
  );
}
