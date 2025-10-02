import React, { Fragment, useRef, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  FormHelperText,
  Input,
  Stack,
  TextareaAutosize,
  //TextField,
  Typography,
} from "@mui/material";
import {
  api,
  useLazyValidateAccountQuery,
  useRequestEnhancedMutation,
  useVerifyEmailMutation,
} from "features/api/apiSlice.ts";
import {
  useUpdateProfileMutation,
} from "features/api/profileSlice.ts";
import AppBarMui from "../AppBarMui";
import { darkBlue } from "../BlueLine/components/Colors";
import { Check, Edit, Sync } from "@mui/icons-material";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import AdminMain from "../admin/AdminMain";
import { useUnsavedChanges } from "hooks/useUnsavedChanges";

/**
 * Account Settings
 *  -change username
 *  -change password
 *  -change email
 *  -delete account?
 *  -request enhanced permissions
 *
 */
/*const usernameValidator = (value) => {
  if (value.length < 1) return "Enter username";
  if (value.startsWith("guest_"))
    return "Usernames that start with 'guest_' are reserved for guest accounts";
  if (!/^[\w.@+-]+$/.test(value))
    return "Username can only contain alphanumeric, _, @, +, . and - characters";
  return false;
};
const emailValidator = (value) => {
  if (value.length < 1) return "Enter email";
  if (!/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(value))
    return "Invalid email format";
  return false;
};*/

function SettingsComponent(props) {
  const { label, content, editMode, errorMessage, validator, setter } = props;

  const displayLabel = label.includes("_") ? label.replace(/_/g, " ") : label;
  return (
    <Stack gap={1} sx={{ flex: editMode ? 1 : "unset" }}>
      <Typography
        variant="body1"
        textTransform={"capitalize"}
        fontWeight={600}
        sx={{ color: darkBlue }}
      >
        {displayLabel === "first"
          ? "First Name"
          : displayLabel === "last"
          ? "Last Name"
          : displayLabel}
      </Typography>
      {editMode ? (
        <Fragment>
          <Input
            id={label}
            error={errorMessage ? true : false}
            variant="standard"
            size="small"
            defaultValue={content}
            onChange={(e) => {
              if (setter) {
                setter(e.target.value);
              }
              if (validator) {
                validator(e);
              }
            }}
          />
          {errorMessage && errorMessage.length > 0 && (
            <FormHelperText error={true}>
              {errorMessage ? errorMessage : " "}
            </FormHelperText>
          )}
        </Fragment>
      ) : (
        <Typography variant="body1" sx={{ color: darkBlue }}>
          {content}
        </Typography>
      )}
    </Stack>
  );
}

export default function SettingsMain() {
  return (
    <Fragment>
      <AppBarMui />
      {/* <Prompt
        when={editMode.all}
        message="You have unsaved changes, are you sure you want to leave?"
      /> */}
      <Stack
        gap={2}
        sx={{
          backgroundColor: "white",
          padding: 3,
          borderRadius: 2,
          maxWidth: "800px",
          margin: "auto",
          marginTop: 4,
        }}
      >
        <Stack gap={1}>
          <Typography variant="h5" fontWeight={600} sx={{ color: darkBlue }}>
            Settings
          </Typography>
          <Typography variant="subtitle1">
            Manage your account settings here.
          </Typography>
        </Stack>
        <Divider />
        <SettingsAccount />
      </Stack>
      <AdminMain />
    </Fragment>
  );
}
function SettingsAccount() {
  const {
    //source,
    //occupation,
    //id,
    //gender,
    verified,
    //ethnicity,
    elevated_access,
    //country,
    //zip,
    email,
    first,
    last,
    username,
    pending_access_request,
    institution,
  } = api?.endpoints?.getProfile?.useQueryState()?.data || {};
  /*const loading =
    api?.endpoints?.getProfile?.useQueryState()?.isLoading || true;*/
  api?.endpoints?.getProfile?.useQueryState();
  const [open, setOpen] = useState(false);
  const [verifyEmail] = useVerifyEmailMutation();
  const [updateProfile] = useUpdateProfileMutation();
  const [pending, setPending] = useState(false);
  const [currentUsername, setCurrentUsername] = useState(username);
  const [currentEmail, setCurrentEmail] = useState(email);
  const [currentFirst, setCurrentFirst] = useState(first);
  const [currentLast, setCurrentLast] = useState(last);
  const [currentInstitution, setCurrentInstitution] = useState(institution);

  const [editMode, setEditMode] = useState({
    username: false,
    email: false,
    first: false,
    last: false,
    institution: false,
    all: false,
  });
  const [trigger] = useLazyValidateAccountQuery({});
  const [errorMessage, setErrorMessage] = useState({
    username: "",
    email: "",
  });
  const [originalContent, setOriginalContent] = useState({
    username: "",
    email: "",
    first: "",
    last: "",
    institution: "",
  });

  const handleValidateUsername = async (e) => {
    const username = e.target.value;
    if (originalContent.username === username) return;
    if (username.length < 6) {
      setErrorMessage((prev) => ({
        ...prev,
        username: "Username must be at least 6 characters long.",
      }));
      return;
    }
    if (username.startsWith("guest_")) {
      setErrorMessage((prev) => ({
        ...prev,
        username:
          "Usernames that start with 'guest_' are reserved for guest accounts",
      }));
      return;
    }
    if (!/^[\w.@+-]+$/.test(username)) {
      setErrorMessage((prev) => ({
        ...prev,
        username:
          "Username can only contain alphanumeric, _, @, +, . and - characters",
      }));
      return;
    }
    await trigger({ username: username })
      .unwrap()
      .then((data) => {
        if (data.registered) {
          setErrorMessage((prev) => ({
            ...prev,
            username: "This username is already taken.",
          }));
        } else {
          setErrorMessage((prev) => ({
            ...prev,
            username: "",
          }));
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const handleValidateEmail = async (e) => {
    const email = e.target.value;
    if (originalContent.email === email) return;
    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorMessage((prev) => ({
        ...prev,
        email: "Email address is invalid.",
      }));
      return;
    }
    await trigger({ email: email })
      .unwrap()
      .then((data) => {
        if (data.registered) {
          setErrorMessage((prev) => ({
            ...prev,
            email: "This email is already taken.",
          }));
        } else {
          setErrorMessage((prev) => ({
            ...prev,
            email: "",
          }));
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };
  const dispatch = useAppDispatch();
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const handleVerifyEmail = async () => {
    try {
      await verifyEmail().unwrap();
      dispatch(
        showSnackbar("Email verification sent successfully!", "success")
      );
    } catch (error) {
      console.error("Failed to verify email:", error);
    }
  };

  const handleEditModeStart = () => {
    setEditMode((prev) => {
      if (prev.all) {
        updateProfile({username: currentUsername, email: currentEmail, first: currentFirst, last: currentLast, institution: currentInstitution});
      }
      return {
        ...prev,
        all: !prev.all,
      };
    });
    setOriginalContent({
      username: username,
      email: email,
      first: first,
      last: last,
      institution: institution,
    });
  };
  /*const handleEditModeStop = () => {
    setEditMode((prev) => ({
      ...prev,
      all: false,
    }));
    setErrorMessage({
      username: "",
      email: "",
    });
  };*/

  useUnsavedChanges(
    editMode.all,
    "You have unsaved changes, are you sure you want to leave?"
  );

  return (
    <div className="settings-main">
      {email ? (
        <Stack gap={2}>
          <Stack
            direction="row"
            alignItems="center"
            gap={1}
            justifyContent="space-between"
          >
            <Typography variant="h6">Account Information</Typography>
            <Button
              onClick={handleEditModeStart}
              variant="contained"
              size={"small"}
              disabled={
                errorMessage.username.length > 0 ||
                errorMessage.email.length > 0
              }
              color={editMode.all ? "success" : "primary"}
              startIcon={editMode.all ? <Check /> : <Edit />}
            >
              {editMode.all ? "Save" : "Edit"}
            </Button>
          </Stack>

          {username && (
            <SettingsComponent
              label="username"
              content={username}
              setter={setCurrentUsername}
              editMode={editMode.all}
              errorMessage={errorMessage.username}
              validator={handleValidateUsername}
            />
          )}
          {email && (
            <Stack
              direction={"row"}
              alignItems={"end"}
              gap={1}
              columnGap={2}
              flexWrap={"wrap"}
            >
              <SettingsComponent
                label="email"
                content={email}
                editMode={editMode.all}
                setter={setCurrentEmail}
                validator={handleValidateEmail}
                errorMessage={errorMessage.email}
              />
              {!editMode.all &&
                (verified ? (
                  <Stack direction="row" alignItems="center" gap={1}>
                    <Chip
                      icon={<Check fontSize="small" />}
                      label="Verified"
                      color="success"
                      variant="outlined"
                    />
                  </Stack>
                ) : (
                  <Box>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={handleVerifyEmail}
                    >
                      Verify
                    </Button>
                  </Box>
                ))}
            </Stack>
          )}
          <Stack
            direction={"row"}
            alignItems={"center"}
            gap={1}
            columnGap={5}
            flexWrap={"wrap"}
          >
            {first && (
              <SettingsComponent
                label="first"
                content={first}
                setter={setCurrentFirst}
                editMode={editMode.all}
              />
            )}
            {last && (
              <SettingsComponent
                label="last"
                content={last}
                setter={setCurrentLast}
                editMode={editMode.all}
              />
            )}
          </Stack>
          {institution?.length >= 0 && (
            <SettingsComponent
              label="institution"
              content={institution}
              setter={setCurrentInstitution}
              editMode={editMode.all}
            />
          )}
          <Divider />
          {elevated_access === false ? (
            <Stack gap={1}>
              <Typography
                variant="body1"
                textTransform={"capitalize"}
                fontWeight={600}
                sx={{ color: darkBlue }}
              >
                Enhanced Permissions
              </Typography>
              <Typography variant="body1">
                Enhanced permissions allow you to access additional features
                such as basecalling and exporting to GenBank.
              </Typography>
              <Box>
                {pending_access_request || pending ? (
                  <Stack gap={1}>
                    <Box py={2}>
                      <Chip
                        icon={<Sync fontSize="small" />}
                        label="Request Pending"
                        color="info"
                        variant="outlined"
                        sx={{ fontWeight: 500 }}
                      />
                    </Box>
                    <Typography variant="body2">
                      Our team will review your request and notify you once it
                      has been processed.
                    </Typography>
                  </Stack>
                ) : (
                  <Button
                    sx={{ my: 2 }}
                    variant="contained"
                    disabled={!verified}
                    onClick={handleClickOpen}
                  >
                    Request Enhanced Permissions
                  </Button>
                )}
              </Box>
              {!verified && (
                <Typography variant="body2">
                  Your email must be verified to request enhanced permissions.
                </Typography>
              )}
            </Stack>
          ) : (
            <Stack gap={1}>
              <Typography
                variant="body1"
                textTransform={"capitalize"}
                fontWeight={600}
                sx={{ color: darkBlue }}
              >
                Enhanced Permissions
              </Typography>
              <Typography variant="body1">
                You have been granted enhanced permissions, allowing you to
                access additional features such as basecalling and exporting to
                GenBank.
              </Typography>
              <Box>
                <Chip
                  icon={<Check fontSize="small" />}
                  label="Permissions Granted"
                  color="success"
                  variant="outlined"
                />
              </Box>
            </Stack>
          )}
        </Stack>
      ) : username ? (
        <Stack gap={2}>
          <Typography variant={"body1"} color="textPrimary" fontWeight={500}>
            Guest accounts do not have access to settings.
          </Typography>
        </Stack>
      ) : (
        <Typography variant="body1" color="textPrimary" fontWeight={500}>
          Loading account information...
        </Typography>
      )}

      <RequestEnhancedPermissions
        open={open}
        onClose={handleClose}
        setPending={setPending}
      />
    </div>
  );
}

function RequestEnhancedPermissions(props) {
  const textRef = useRef(null);
  const [requestEnhanced] = useRequestEnhancedMutation();
  const dispatch = useAppDispatch();
  const { onClose, setPending, ...otherProps } = props;

  const handleSubmit = async (e) => {
    const value = textRef.current.value ? textRef.current.value : "";
    try {
      await requestEnhanced({ reason: value }).unwrap();
      dispatch(showSnackbar("Request submitted successfully.", "success"));
      setPending(true);
      onClose();
    } catch (error) {
      console.error("Failed to submit request:", error);
      dispatch(
        showSnackbar(`Failed to submit request. ${error.data.error}.`, "error")
      );
    }
  };
  const handleCancel = () => {
    onClose();
  };
  return (
    <Dialog {...otherProps} onClose={onClose} closeAfterTransition={false}>
      <DialogTitle>Request Enhanced Permissions</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Please provide a brief explanation of why you would like to request
          enhanced permissions.
        </DialogContentText>
        <TextareaAutosize
          ref={textRef}
          id="reason"
          autoFocus
          minRows={3}
          placeholder="Ex. 'I would like to use the basecalling tool for my project.'"
          style={{
            width: "100%",
            marginTop: "8px",
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        ></TextareaAutosize>
        <DialogActions>
          <Button onClick={handleCancel} color="primary">
            Cancel
          </Button>
          <Button onClick={handleSubmit} color="primary" variant="contained">
            Submit
          </Button>
        </DialogActions>
      </DialogContent>
    </Dialog>
  );
}
