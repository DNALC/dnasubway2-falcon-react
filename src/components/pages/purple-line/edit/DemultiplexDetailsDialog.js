import {
  Button,
  Dialog,
  DialogActions,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { dynamicURL, useGetProjectQuery } from "features/api/apiSlice.ts";
import React, { useEffect, useState } from "react";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";
import { Close } from "@mui/icons-material";

const createView = (path: string) =>
  "https://view.qiime2.org/?src=" +
  encodeURIComponent(
    `${dynamicURL()}${path.startsWith("/") ? "" : "/"}${path}`,
  );

function waitForElm(selector: string) {
  return new Promise((resolve) => {
    if (document.querySelector(selector)) {
      return resolve(document.querySelector(selector));
    }

    const observer = new MutationObserver(() => {
      if (document.querySelector(selector)) {
        observer.disconnect();
        resolve(document.querySelector(selector));
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  });
}

export function DemuxDetailsDialog(props) {
  const { listView, onClose, ...other } = props;
  const { data } = useGetProjectQuery();
  const demux = data?.demux;

  const summaryHTML = demux?.results?.summary;
  const [header, setHeader] = useState("");

  useEffect(() => {
    if (demux) {
      setHeader("Demultiplex Results");
      waitForElm("iframe[title='demux-iframe']");
    }
  }, [demux, summaryHTML]);

  return (
    <DemuxDataGridOverlay fullScreen={listView} onClose={onClose} {...other}>
      <DrawerHeader>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", width: "100%" }}
        >
          <Typography id="dialog-title">{header}</Typography>
          <IconButton onClick={onClose} aria-label="close">
            <Close />
          </IconButton>
        </Stack>
      </DrawerHeader>

      {demux && summaryHTML && (
        <iframe
          width="100%"
          height="100%"
          title="demux-iframe"
          src={createView(summaryHTML)}
        />
      )}

      <DialogActions>
        <Button onClick={onClose} variant="outlined" sx={{ m: 2 }}>
          Close
        </Button>
      </DialogActions>
    </DemuxDataGridOverlay>
  );
}

export function DemuxDataGridOverlay(props) {
  const { children, anchor, ...other } = props;
  const isBottomDrawer = anchor === "bottom";
  const isTouch = useMediaQuery("(hover: none)");

  return (
    <Dialog
      {...other}
      closeAfterTransition={false}
      maxWidth="lg"
      fullWidth
      autoFocus
      aria-labelledby="dialog-title"
      sx={{ height: "100%" }}
      slotProps={{
        paper: {
          sx: { fontFamily: "poppins", height: "100%", overflow: "hidden" },
        },
      }}
    >
      {children}
    </Dialog>
  );
}
