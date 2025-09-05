import {
  Divider,
  Drawer,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import React, { Fragment, useState } from "react";
import { Icon } from "./Icons";
import { AutoStories } from "@mui/icons-material";

function DrawerContent(props) {
  const { children, title, setOpen, ...other } = props;
  return (
    <Fragment>
      <Stack pt={1} sx={{ overflowY: "auto" }}>
        <Stack sx={{ position: "sticky" }}>
          <Stack
            direction={"row"}
            sx={{
              pb: 1,
              justifyContent: "space-between",
              alignItems: "center",
              mx: 2,
              overflow: "hidden",
            }}
          >
            <Typography variant="subtitle1" fontWeight={500}>
              Further Information: {title}
            </Typography>

            <IconButton
              onClick={() => {
                setOpen(false);
              }}
              aria-label="close"
            >
              <Icon icon="close" />
            </IconButton>
          </Stack>
          <Divider></Divider>
        </Stack>
        <Stack sx={{ pt: 1, pb: 2, px: 2, overflowY: "auto" }}>
          {children}
        </Stack>
      </Stack>
    </Fragment>
  );
}
export function InfoHeader(props) {
  const { children, ...other } = props;
  return <Typography variant="h6">{children}</Typography>;
}

export function InfoSubheader(props) {
  const { children } = props;
  return (
    <Typography variant="subtitle1" fontWeight={600}>
      {children}
    </Typography>
  );
}
export function InfoTerm(props) {
  const { term, children } = props;
  return (
    <Fragment>
      <Typography variant="body1" flexWrap={"wrap"}>
        <span style={{ fontWeight: 600 }}>{term}:</span>&nbsp;{children}
      </Typography>
      {/* <Typography variant="body1" flexWrap={'wrap'}>{children}</Typography> */}
    </Fragment>
  );
}
export function InfoBody(props) {
  const { children } = props;
  return (
    <Typography variant="body1" flexWrap={"wrap"} sx={{ lineHeight: 1.8 }}>
      {children}
    </Typography>
  );
}
export function InfoDrawer(props) {
  const { ...other } = props;
  const [open, setOpen] = useState(false);
  const wideScreen = useMediaQuery((theme) => theme.breakpoints.up("sm"));
  return (
    <Fragment>
      <Tooltip title="Further Information">
        <IconButton aria-label="glossary" onClick={() => setOpen(true)}>
          <AutoStories fontSize="small" />
        </IconButton>
      </Tooltip>
      <Drawer
        anchor={wideScreen ? "right" : "bottom"}
        open={open}
        onClose={() => setOpen(false)}
        sx={{ zIndex: 3000 }}
        slotProps={{
          paper: {
            sx: {
              overflowY: "visible",
              minWidth: "330px",
              maxWidth: wideScreen ? "500px" : "100%",
              minHeight: "50%",
            },
          },
        }}
      >
        <DrawerContent open={open} setOpen={setOpen} {...props}></DrawerContent>
      </Drawer>
    </Fragment>
  );
}
