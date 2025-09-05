import {
  Box,
  Button,
  Dialog,
  DialogActions,
  Drawer,
  IconButton,
  Stack,
  SwipeableDrawer,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { dynamicURL } from "features/api/apiSlice.ts";
import React, { useEffect, useState } from "react";
import igv from "igv/dist/igv.esm.min.js";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";
import { Close } from "@mui/icons-material";

const fixup = (path) =>
  `${dynamicURL()}${path.startsWith("/") ? "" : "/"}${path}`;

function waitForElm(selector) {
  return new Promise((resolve) => {
    if (document.querySelector(selector)) {
      return resolve(document.querySelector(selector));
    }

    const observer = new MutationObserver((mutations) => {
      if (document.querySelector(selector)) {
        observer.disconnect();
        resolve(document.querySelector(selector));
      }
    });

    // If you get "parameter 1 is not of type 'Node'" error, see https://stackoverflow.com/a/77855838/492336
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  });
}

async function loadIGV(medakaOutputDir) {
  const igvDiv = document.getElementById("igv-div");

  if (!medakaOutputDir || !igvDiv) {
    return;
  }
  const fullMedakaOutputDir = fixup(medakaOutputDir);
  const options = {
    reference: {
      fastaURL: `${fullMedakaOutputDir}/poa.fasta`,
      indexURL: `${fullMedakaOutputDir}/poa.fasta.fai`,
      tracks: [
        {
          name: "IGV",
          type: "alignment",
          url: `${fullMedakaOutputDir}/subreads_to_spoa.bam`,
          indexURL: `${fullMedakaOutputDir}/subreads_to_spoa.bam.bai`,
          height: 550,
        },
      ],
    },
    //minimumBases: 10
  };
  igvDiv.innerText = "";
  const browser = await igv.createBrowser(igvDiv, options);
  /*const searchInput = browser.$searchInput[0];
  searchInput.value = "amp:172";
  const searchIcon = searchInput.nextElementSibling;
  searchIcon.click();
  setTimeout(() => {
      browser.zoomIn();
      browser.zoomIn();
  }, 100);*/
}

// const headers={
//   'medaka':'Medaka IGV',
//   'porechop':'Porechop Viewer',
//   'fastp':'Fastp Viewer'

// }
const onLoadPorechop = (ev) => {
  console.log(ev.target);
  const body = ev.target.contentDocument?.querySelector("body");
  const iframe = ev.target.contentDocument;

  body.style.color = "#333";
  body.style.backgroundColor = "white";
  const blacks =
    ev.target.contentDocument?.querySelectorAll(".body_foreground");
  blacks.style.color = "#000000";
  const background = iframe.querySelectorAll(".body_background");
  background.style.backgroundColor = "#FFFFFF";
  iframe.querySelectorAll(".ansi31").style.fontFamily = "Courier";
  const greens = ev.target.contentDocument?.querySelectorAll(".ansi32");
  const reds = ev.target.contentDocument?.querySelectorAll(".ansi31");

  greens?.forEach((green) => (green.style.color = "lightgreen"));
  reds?.forEach((red) => (red.style.color = "lightcoral"));
  const preElement = ev.target.contentDocument?.querySelector("pre");
  if (preElement) {
    preElement.childNodes?.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        // Split the text content by new lines, filter out lines with %, and join them back
        const filteredText = node.nodeValue
          .split("\n")
          .filter((line) => !line.includes("%"))
          .map((line) => line.replace("/var/www/vhosts/dnasubway2-django/", ""))
          .join("\n");

        node.nodeValue = filteredText; // Replace text node content with filtered text
      }
    });
  }
};
/**
 * Displays a dialog pop-up with detailed information and viewers for a selected Nanopore sequencing result.
 *
 * Depending on the `viewer` prop, this dialog can show:
 * - Medaka IGV viewer
 * - Fastp HTML report
 * - Porechop HTML report
 *
 * @param {Object} props - Component props.
 * @param {Object} props.params - Parameters containing row data for the selected item.
 * @param {string|number} props.selectedId - The ID of the selected item.
 * @param {boolean} props.listView - Whether the dialog should be displayed in full screen (list view).
 * @param {Function} props.onClose - Callback function to close the dialog.
 * @param {'medaka'|'fastp'|'porechop'} props.viewer - Determines which viewer to display.
 * @returns {JSX.Element} The NanoDetailsDialog component.
 */
export function NanoDetailsDialog(props) {
  const { params, selectedId, listView, onClose, viewer, ...other } = props;

  const seqName = params?.row?.name;
  const medakaOutoutDir = params?.row?.medakaResult?.medaka_output_dir;
  const fastpHTML = params?.row?.fastpResult?.html_file;
  const porechopHTML = params?.row?.porechopResult?.html_file;
  const [header, setHeader] = useState("");
  useEffect(() => {
    if (viewer === "medaka") {
      setHeader("Medaka IGV");
      setTimeout(() => loadIGV(medakaOutoutDir), 500);
    }
    if (viewer === "fastp") {
      setHeader("Fastp Viewer");
      waitForElm("iframe[title='fastp-iframe']").then((elm) => {
        elm.addEventListener("load", (ev) => {
          const summary =
            ev?.target?.contentDocument?.querySelector("div#summary");
          const tables = summary?.querySelectorAll("table");
          tables?.forEach((table) => (table.style.maxWidth = "100%"));
        });
      });
    }
    if (viewer === "porechop") {
      setHeader("Porechop Viewer");
      waitForElm("iframe[title='porechop-iframe']").then((elm) => {
        elm.addEventListener("load", onLoadPorechop, { passive: true });
        return () => {
          elm.removeEventListener("load", onLoadPorechop);
        };
      });
    }
  }, [viewer, fastpHTML, medakaOutoutDir]);

  return (
    <NanoDataGridOverlay fullScreen={listView} onClose={onClose} {...other}>
      <DrawerHeader>
        <Stack
          direction={"row"}
          sx={{ justifyContent: "space-between", width: "100%" }}
        >
          <Stack direction={"row"} gap={1}>
            <Typography alignContent={"center"} id="dialog-title">
              {header}: {seqName}
            </Typography>
          </Stack>
          <IconButton onClick={onClose} aria-label="close">
            <Close></Close>
          </IconButton>
        </Stack>
      </DrawerHeader>

      {params && viewer === "medaka" && (
        <Box sx={{ overflow: "auto", height: "100%" }}>
          <div
            id="igv-div"
            style={{ overflow: "hidden", height: "100%" }}
          ></div>
        </Box>
      )}
      {params && viewer === "fastp" && (
        <iframe
          width="100%"
          height="100%"
          title="fastp-iframe"
          src={fixup(fastpHTML)}
        ></iframe>
      )}
      {params && viewer === "porechop" && (
        <iframe
          width="100%"
          height="100%"
          title="porechop-iframe"
          src={fixup(porechopHTML)}
        ></iframe>
      )}

      <DialogActions>
        <Button onClick={onClose} variant="outlined" sx={{ m: 2 }}>
          Close
        </Button>
      </DialogActions>
    </NanoDataGridOverlay>
  );
}

export function NanoDataGridOverlay(props) {
  const { children, anchor, width = 320, ...other } = props;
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
