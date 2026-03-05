import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState, Fragment } from "react";
import { useSendFeedbackMutation } from "features/api/profileSlice.ts";
import { api } from "features/api/apiSlice.ts";
import { offWhite } from "./BlueLine/components/Colors";
import AppBarMui from "./AppBarMui";
import { Icon } from "./Icons";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";

export default function Feedback() {
  const [comments, setComments] = useState("");
  const [subject, setSubject] = useState("General");

  const [error, setError] = useState(false);
  const [helperText, setHelperText] = useState("");
  const profileQuery = api.endpoints.getProfile.useQueryState();

  const { email, username } = profileQuery?.data || {};

  const isLoading = profileQuery?.isLoading;

  const isGuest = !!username && !email;
  const isAnonymous = !username && !email;
  const isLoggedIn = !!username && !!email;

  const regex = /https?:|bit\.ly/i;

  const handleCommentsChange = (e) => {
    const val = e.target.value;
    setComments(val);

    if (regex.test(val)) {
      setError(true);
      setHelperText("Don't use links as the message won't send!");
      e.target.setCustomValidity(
        "Don't use links as the message won't send!"
      );
      e.target.reportValidity();
    } else {
      setError(false);
      setHelperText("");
      e.target.setCustomValidity("");
    }
  };

  const [sendFeedback] = useSendFeedbackMutation();
  const dispatch = useAppDispatch();
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await sendFeedback({
        subject,
        comments,
      }).unwrap();

      dispatch(
        showSnackbar("Feedback form submitted successfully.", "success")
      );

      setComments("");
      setSubject("General");
    } catch (err) {
      dispatch(
        showSnackbar(
          err?.data?.error || "Failed to send feedback",
          "error"
        )
      );
      console.error(err);
    }
  };

  if (isLoading || isAnonymous || isGuest) {
    return (
      <Fragment>
        <AppBarMui></AppBarMui>
        <Stack padding={2} sx={{ height: "100%" }}>
          <Stack
            gap={2}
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
            <Stack gap={1} px={1} pt={1} pb={1}>
              <Typography
                fontFamily={"poppins"}
                textAlign={{ md: "left" }}
                fontWeight={"600"}
                variant="h5"
              >
                Feedback
              </Typography>
              <Typography>{isLoading ? 'Loading profile...' : isAnonymous ? 'You must be logged in to send feedback.' : 'Guest accounts cannot send feedback.'}</Typography>
            </Stack>
          </Stack>
        </Stack>
      </Fragment>
    );
  }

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
          <Stack gap={1} px={1} pt={1} pb={1}>
            <Typography
              fontFamily={"poppins"}
              textAlign={{ md: "left" }}
              fontWeight={"600"}
              variant="h5"
            >
              Feedback
            </Typography>
            <Typography variant="body1" color="textPrimary">
              If you&apos;re reporting an issue or need help with something, please give enough details (nature of the problem, project number, etc) so we can help you better/faster. <strong>Messages with links will be blocked. If you need to send one, you can do so in an email once we send a reply.</strong>
            </Typography>
          </Stack>
          <TextField
            select
            label="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            fullWidth
            name="subject"
          >
            {[
              "General",
              "Site",
              "Content",
              "Technical",
              "Help",
              "Other",
            ].map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            id="comments"
            label="Comments"
            multiline
            minRows={4}
            fullWidth
            value={comments}
            onChange={handleCommentsChange}
            error={error}
            helperText={helperText}
          />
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
