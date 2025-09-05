import {
  Box,
  Button,
  debounce,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Fragment, useEffect, useState } from "react";
import AppBarMui from "./AppBarMui";
import { useNavigate, useParams } from "react-router-dom";
import { offWhite } from "./BlueLine/components/Colors";
import {
  useResetPasswordInfoQuery,
  useResetPasswordMutation,
} from "features/api/apiSlice.ts";
import { KeyboardArrowRight } from "@mui/icons-material";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
const atLeastMinimumLength = (password) =>
  new RegExp(/(?=.{8,})/).test(password);
const atLeastOneUppercaseLetter = (password) =>
  new RegExp(/(?=.*?[A-Z])/).test(password);
const atLeastOneLowercaseLetter = (password) =>
  new RegExp(/(?=.*?[a-z])/).test(password);
const atLeastOneNumber = (password) =>
  new RegExp(/(?=.*?[0-9])/).test(password);
const atLeastOneSpecialChar = (password) =>
  new RegExp(/(?=.*?[!@#$%^&*()/\\[\]\-,.?;:{}|<>_+=~`'])/).test(password);
const verify = (password) => {
  return (
    atLeastMinimumLength(password) &&
    atLeastOneUppercaseLetter(password) &&
    atLeastOneLowercaseLetter(password) &&
    atLeastOneNumber(password) &&
    atLeastOneSpecialChar(password)
  );
};
const passwordValidator = (value) => {
  if (!atLeastMinimumLength(value))
    return "Password must be at least 8 characters";
  if (!atLeastOneUppercaseLetter(value))
    return "Password must contain at least one uppercase letter";
  if (!atLeastOneLowercaseLetter(value))
    return "Password must contain at least one lowercase letter";
  if (!atLeastOneNumber(value))
    return "Password must contain at least one number";
  if (!atLeastOneSpecialChar(value))
    return "Password must contain at least one special character";
  if (value.length > 1) return "";
  return false;
};
function SuccessDisplay() {
  const navigate = useNavigate();
  return (
    <Stack gap={2} px={1} sx={{ textAlign: "center", fontWeight: 500 }}>
      <Typography variant="subtitle1" color="textPrimary">
        Password has been successfully reset.
      </Typography>
      <Box>
        <Button
          variant="contained"
          endIcon={<KeyboardArrowRight />}
          onClick={() => navigate("/sign-in")}
        >
          Continue to Sign In
        </Button>
      </Box>
    </Stack>
  );
}

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { data, isError, isSuccess, error } = useResetPasswordInfoQuery({
    token,
  });
  const dispatch = useAppDispatch();
  const [resetPassword, { isLoading, isSuccess: isResetSuccess }] =
    useResetPasswordMutation();
  const [confirmMatch, setConfirmMatch] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [passwords, setPasswords] = useState({
    resetPassword: "",
    confirmPassword: "",
  });
  // console.log(token, data, error);
  const handleSubmit = async () => {
    if (errorMessage.length > 0 || confirmMatch) {
      dispatch(
        showSnackbar("Please fix the errors before submitting.", "error")
      );
      return;
    }
    try {
      await resetPassword({
        code: token,
        password: passwords.resetPassword,
        verify: passwords.confirmPassword,
      }).unwrap();
    } catch (error) {
      dispatch(
        showSnackbar("Failed to reset password. Please try again.", "error")
      );
      console.error(error);
    }
  };

  const validatePasswordsMatch = () => {
    setConfirmMatch(
      passwords.confirmPassword.length > 0 &&
        passwords.resetPassword !== passwords.confirmPassword
    );
    return;
  };
  // token_user({token})
  const debounceValidate = debounce(() => {
    validatePasswordsMatch();
    if (passwords.resetPassword.length === 0) {
      setErrorMessage("");
      return;
    }
    setErrorMessage(passwordValidator(passwords.resetPassword));
  }, 500);
  useEffect(() => {
    debounceValidate();
  }, [passwords.resetPassword, passwords.confirmPassword]);
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  // console.log(passwords, confirmMatch);
  return (
    <Fragment>
      <AppBarMui />

      <Stack
        sx={{
          padding: 2,
          maxWidth: "600px",
          minWidth: "200px",
          mx: "auto",
          minHeight: "200px",
          justifyContent: "center",
          mt: 2,
          width: "100%",
          backgroundColor: "white",
          borderRadius: 2,
          p: 2,
        }}
      >
        {isSuccess && !isResetSuccess ? (
          <Stack gap={2} component={"form"} noValidate>
            <Stack gap={1} px={1}>
              <Typography
                fontFamily={"poppins"}
                textAlign={{ md: "left" }}
                fontWeight={"600"}
                variant="h5"
              >
                Reset Password
              </Typography>
              <Typography variant="body1" color="textPrimary">
                Enter a new password for your account below.
              </Typography>
            </Stack>

            {/* hidden input to supply browser autocomplete with the email that goes with the new password */}
            <input
              readOnly
              type="email"
              name="username"
              autoComplete="username"
              value={data?.email || ""}
              style={{ display: "none" }}
            />
            <TextField
              error={confirmMatch || errorMessage.length > 0}
              value={passwords.resetPassword}
              helperText={errorMessage.length > 0 ? errorMessage : ""}
              onChange={handlePasswordChange}
              type="password"
              id="resetPassword"
              name="resetPassword"
              label="New Password"
              autoComplete="new-password"
            />

            <TextField
              error={confirmMatch}
              value={passwords.confirmPassword}
              helperText={confirmMatch ? "Passwords do not match" : ""}
              onChange={handlePasswordChange}
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              label="Confirm New Password"
              autoComplete="new-password"
            />
            <Stack px={1}>
              <Typography variant="body2" color="textSecondary">
                Password must meet the following criteria:
              </Typography>
              <ul>
                <li>
                  <Typography variant="body2" color="textSecondary">
                    At least 8 characters long
                  </Typography>
                </li>
                <li>
                  <Typography variant="body2" color="textSecondary">
                    At least one uppercase letter
                  </Typography>
                </li>
                <li>
                  <Typography variant="body2" color="textSecondary">
                    At least one lowercase letter
                  </Typography>
                </li>
                <li>
                  <Typography variant="body2" color="textSecondary">
                    At least one number
                  </Typography>
                </li>
                <li>
                  <Typography variant="body2" color="textSecondary">
                    At least one special character
                  </Typography>
                </li>
              </ul>
            </Stack>

            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit}
              disabled={
                isLoading ||
                passwords.resetPassword.length === 0 ||
                passwords.confirmPassword.length === 0
              }
            >
              Submit
            </Button>
          </Stack>
        ) : isError ? (
          <Stack
            gap={2}
            sx={{
              textAlign: "center",
            }}
          >
            <Typography
              variant="body1"
              color="textPrimary"
              sx={{ px: 1, pb: 2 }}
            >
              Your request has expired or is invalid.
            </Typography>
            <Box>
              <Button
                variant="contained"
                endIcon={<KeyboardArrowRight />}
                onClick={() => navigate("/forgot")}
              >
                Request a new password reset link
              </Button>
            </Box>
          </Stack>
        ) : isResetSuccess ? (
          <SuccessDisplay />
        ) : (
          <Stack>
            <Typography>Loading...</Typography>
          </Stack>
        )}
      </Stack>
    </Fragment>
  );
}
