import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { Close } from "@mui/icons-material";
import { dynamicURL, useGetProjectQuery } from "features/api/apiSlice.ts";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";

const createView = (path: string) =>
  `https://view.qiime2.org/?src=${encodeURIComponent(
    `${dynamicURL()}${path.startsWith("/") ? "" : "/"}${path}`,
  )}`;

function waitForElm(selector: string) {
  return new Promise((resolve) => {
    if (document.querySelector(selector)) return resolve(document.querySelector(selector));
    const observer = new MutationObserver(() => {
      const el = document.querySelector(selector);
      if (el) {
        observer.disconnect();
        resolve(el);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
}

export default function Qiime2ResultsDialog(props) {
  const { listView, onClose, jobType, jobIndex = 0, resultType, ...other } = props;
  const { data } = useGetProjectQuery();
  const [header, setHeader] = useState("");
  const [iframeSrc, setIframeSrc] = useState("");

  useEffect(() => {
    if (!data) return;

    let title = "";
    let path = "";

    switch (jobType) {
      case "demux": {
        const demux = data?.demux;
        const result = demux?.results?.[resultType];
        if (result) {
          title = `Demultiplexing - ${resultType}`;
          path = result;
        }
        break;
      }

      case "dada2":
      case "rarefaction":
      case "coremetrics":
      case "ancom":
      case "gneiss": {
        const section = data?.[jobType];

        const finishedJobs = section?.jobs?.filter((j) => j.status === "FINISHED") || [];

        const job = finishedJobs[jobIndex];
        const result = job?.results?.[resultType];

        if (result) {
          const prettyNames = {
            dada2: "DADA2",
            rarefaction: "Alpha Rarefaction",
            coremetrics: "Core Metrics",
            gneiss: "Gneiss",
            ancom: "Ancom",
          };
          const prettyName = prettyNames[jobType] || jobType;

          title = `${prettyName} - ${resultType}`;
          path = result;
        }
        break;
      }
      // Add other job types here:

      default:
        break;
    }

    if (path) {
      setHeader(title);
      setIframeSrc(createView(path));
      waitForElm("iframe[title='qiime2-iframe']");
    } else {
      setHeader("");
      setIframeSrc("");
    }
  }, [data, jobType, jobIndex, resultType]);

  return (
    <Qiime2DataGridOverlay fullScreen={listView} onClose={onClose} {...other}>
      <DrawerHeader>
        <Stack direction="row" sx={{ justifyContent: "space-between", width: "100%" }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", width: "100%" }} spacing={1} alignItems="center">
            <Typography textTransform={"capitalize"} id="dialog-title">{header || "No Results"}</Typography>
            {iframeSrc && (
              <a
                href={iframeSrc}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: "0.875rem" }}
              >
                Open in new tab
              </a>
            )}
          </Stack>
          <IconButton onClick={onClose} aria-label="close">
            <Close />
          </IconButton>
        </Stack>
      </DrawerHeader>

      {iframeSrc ? (
        <iframe
          width="100%"
          height="100%"
          title="qiime2-iframe"
          src={iframeSrc}
          style={{ border: 0 }}
        />
      ) : (
        <Stack alignItems="center" justifyContent="center" sx={{ height: "100%" }}>
          <Typography variant="body1" color="text.secondary">
            No {resultType} result available for this step.
          </Typography>
        </Stack>
      )}

      <DialogActions>
        <Button onClick={onClose} variant="outlined" sx={{ m: 2 }}>
          Close
        </Button>
      </DialogActions>
    </Qiime2DataGridOverlay>
  );
}

function Qiime2DataGridOverlay(props) {
  const { children, anchor, ...other } = props;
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
