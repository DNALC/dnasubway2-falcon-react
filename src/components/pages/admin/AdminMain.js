/**
 * AdminMain component displays the admin dashboard for superusers.
 *
 * Features:
 * - Shows a welcome message and dashboard description.
 * - Lists pending user permission requests with options to approve or deny.
 * - Lists approved requests with status indicators.
 * - Uses MUI components for layout and styling.
 * - Handles permission updates via API mutations.
 *
 * @component
 * @returns {JSX.Element} The rendered admin dashboard UI.
 */
import {
  Box,
  Button,
  Chip,
  Divider,
  List,
  ListItem,
  Stack,
  Typography,
} from "@mui/material";
import {
  api,
  useAdminRequestListQuery,
  useAdminUpdatePermissionMutation,
} from "features/api/apiSlice.ts";
import React from "react";
import AppBarMui from "../AppBarMui";
import { offWhite } from "../BlueLine/components/Colors";
import { Check, CheckCircleOutline, Sync } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function AdminMain() {
  const navigate = useNavigate();
  const { superuser, ...other } =
    api?.endpoints?.getProfile?.useQueryState().data || {};
  const { requests } = useAdminRequestListQuery().data || { requests: [] };

  const [updatePermission, { ...updateOther }] =
    useAdminUpdatePermissionMutation();
  const handleApprove = async (token) => {
    try {
      await updatePermission({ token: token, action: "approve" }).unwrap();
    } catch (error) {
      console.error("Failed to approve permission:", error);
    }
  };
  const handleDeny = async (token) => {
    try {
      await updatePermission({ token: token, action: "deny" }).unwrap();
    } catch (error) {
      console.error("Failed to deny permission:", error);
    }
  };
  const pendingRequests =
    requests.filter((request) => request.status === "pending") || [];
  const approvedRequests =
    requests.filter((request) => request.status === "approved") || [];
  return (
    <div>
      {superuser && (
        <Stack
          gap={3}
          sx={{
            backgroundColor: offWhite,
            padding: 3,
            borderRadius: 2,
            maxWidth: "800px",
            marginX: "auto",
            marginY: 2,
          }}
        >
          {/* <AppBarMui/> */}
          <Box>
            <Button
              onClick={() => navigate("/latest-jobs")}
              size="medium"
              sx={{
                textTransform: "capitalize",
                textDecoration: "underline",
                fontFamily: "poppins",
              }}
            >
              Latest Tapis Jobs
            </Button>
          </Box>
          <Stack gap={1}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 500,
                color: "text.primary",
              }}
            >
              Admin Dashboard
            </Typography>
            <Typography variant="body1">
              Welcome to the admin dashboard. Here you can manage users,
              settings, and more.
            </Typography>
          </Stack>
          <Divider />

          <Stack pb={2}>
            <Stack
              direction="row"
              alignItems={"center"}
              gap={1}
              color={"info.main"}
            >
              <Sync />
              <Typography variant="h6" color="info">
                Pending Requests
              </Typography>
            </Stack>
            <List disablePadding>
              {pendingRequests.map((request, index) => (
                <ListItem
                  disablePadding
                  key={request.token}
                  divider
                  sx={{
                    maxWidth: "800px",
                  }}
                >
                  <Stack
                    width={"100%"}
                    maxWidth={"800px"}
                    flexWrap={"wrap"}
                    gap={1}
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    py={2}
                  >
                    <Stack gap={1}>
                      <Typography
                        variant="body1"
                        color="textPrimary"
                        fontWeight={500}
                      >
                        {request.email}
                      </Typography>
                      <Typography variant="body2" color="textPrimary">
                        Name: {request.first_name} {request.last_name}
                      </Typography>
                      <Typography variant="body2" color="textPrimary">
                        Institution: {request.institution || "Unknown"}
                      </Typography>
                      <Typography variant="body2" color="textPrimary">
                        Reason: {request.reason || "No reason provided"}
                      </Typography>
                    </Stack>

                    <Stack direction="row" gap={1}>
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => handleApprove(request.token)}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="outlined"
                        color="secondary"
                        onClick={() => handleDeny(request.token)}
                      >
                        Deny
                      </Button>
                    </Stack>
                  </Stack>
                </ListItem>
              ))}
            </List>
          </Stack>
          <Stack pb={2}>
            <Stack
              direction="row"
              alignItems={"center"}
              gap={1}
              color={"success.main"}
            >
              <CheckCircleOutline />
              <Typography variant="h6" color="success">
                Approved Requests
              </Typography>
            </Stack>
            <List disablePadding>
              {approvedRequests.map((request, index) => (
                <ListItem
                  disablePadding
                  key={request.token}
                  divider
                  sx={{
                    maxWidth: "800px",
                  }}
                >
                  <Stack
                    width={"100%"}
                    maxWidth={"800px"}
                    direction={"row"}
                    justifyContent="space-between"
                    alignItems="center"
                    py={2}
                    flexWrap={"wrap"}
                    gap={1}
                  >
                    <Stack gap={1}>
                      <Typography
                        variant="body1"
                        color="textPrimary"
                        fontWeight={500}
                        sx={{ overflowWrap: "anywhere" }}
                      >
                        {request.email}
                      </Typography>
                      <Typography variant="body2" color="textPrimary">
                        Name: {request.first_name} {request.last_name}
                      </Typography>
                      <Typography variant="body2" color="textPrimary">
                        Institution: {request.institution || "Unknown"}
                      </Typography>
                      <Typography variant="body2" color="textPrimary">
                        Reason: {request.reason || "No reason provided"}
                      </Typography>
                    </Stack>

                    <Box>
                      <Chip
                        label={request.status}
                        icon={<Check fontSize="small" />}
                        color={
                          request.status === "approved" ? "success" : "error"
                        }
                        sx={{ textTransform: "capitalize" }}
                      />
                    </Box>
                  </Stack>
                </ListItem>
              ))}
            </List>
          </Stack>
        </Stack>
      )}
    </div>
  );
}
