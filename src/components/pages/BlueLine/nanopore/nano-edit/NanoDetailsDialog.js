import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { dynamicURL } from "features/api/apiSlice.ts";
import igv from "igv/dist/igv.esm.min.js";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";
import { Close } from "@mui/icons-material";


const fixup = (path) =>
  `${dynamicURL()}${path.startsWith("/") ? "" : "/"}${path}`;

function waitForElm(selector, root = document) {
  return new Promise((resolve) => {
    const found = root.querySelector(selector);
    if (found) {
      return resolve(found);
    }

    const observer = new MutationObserver((mutations) => {
      const el = root.querySelector(selector);
      if (el) {
        observer.disconnect();
        resolve(el);
      }
    });

    // If you get "parameter 1 is not of type 'Node'" error, see https://stackoverflow.com/a/77855838/492336
    observer.observe(root, {
      childList: true,
      subtree: true,
    });
  });
}

async function loadIGV(medakaOutputDir, igvRef, referenceSequence) {
  if (!medakaOutputDir || !igvRef.current) {
    return;
  }
  const fullMedakaOutputDir = fixup(medakaOutputDir);
  const referenceFastaUrl = referenceSequence ? fixup(referenceSequence) : undefined;
  const legacyBamUrl = `${fullMedakaOutputDir}/subreads_to_spoa.bam`;
  let isLegacy = false;
  try {
    const response = await fetch(legacyBamUrl, { method: 'HEAD' });
    isLegacy = response.ok;
  } catch (err) {
    console.warn("Reference probe failed, defaulting to new logic", err);
  }
  let options;
  if (isLegacy) {
    options = {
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
  } else if (
    [
      "/mtdna-control-region.fasta",
      "/TAS2R_reference.fasta",
    ].some(suffix => referenceFastaUrl?.endsWith(suffix))
  ) {
    options = {
      reference: {
        fastaURL: referenceFastaUrl,
        indexURL: `${referenceFastaUrl}.fai`,
      },
      tracks: [
        {
          name: "Medaka Consensus Alignments",
          type: "alignment",
          url: `${fullMedakaOutputDir}/calls_to_draft.bam`,
          indexURL: `${fullMedakaOutputDir}/calls_to_draft.bam.bai`,
          height: 550,
        },
        {
          name: "Consensus",
          type: "sequence",
          format: "fasta",
          url: `${fullMedakaOutputDir}/consensus.fasta`,
          indexURL: `${fullMedakaOutputDir}/consensus.fasta.fai`,
          displayMode: "EXPANDED"
        }
      ]
    };
  } else {
    const consensusBamUrl = `${fullMedakaOutputDir}/calls_to_consensus.bam`;
    let hasConsensusBam = false;
    try {
      const response = await fetch(consensusBamUrl, { method: 'HEAD' });
      hasConsensusBam = response.ok;
    } catch (err) {
      console.warn("Consensus BAM probe failed, falling back to draft BAM", err);
    }
    const targetBamFilename = hasConsensusBam ? "calls_to_consensus.bam" : "calls_to_draft.bam";
    options = {
      reference: {
        fastaURL: `${fullMedakaOutputDir}/consensus.fasta`,
        indexURL: `${fullMedakaOutputDir}/consensus.fasta.fai`,
      },
      tracks: [
        {
          name: "Medaka Consensus Alignments",
          type: "alignment",
          url: `${fullMedakaOutputDir}/${targetBamFilename}`,
          indexURL: `${fullMedakaOutputDir}/${targetBamFilename}.bai`,
          height: 550,
        },
        ...(referenceFastaUrl ? [{
          name: "Reference Sequence",
          type: "sequence",
          format: "fasta",
          url: referenceFastaUrl,
          indexURL: `${referenceFastaUrl}.fai`,
          displayMode: "EXPANDED"
        }] : [])
      ]
    };
  }
  igvRef.current.innerText = "";
  igv.createBrowser(igvRef.current, options);
}

// const headers={
//   'medaka':'Medaka IGV',
//   'porechop':'Porechop Viewer',
//   'fastp':'Fastp Viewer'

// }
const onLoadPorechop = (ev) => {
  const iframe = ev.target.contentDocument;
  if (!iframe) return;
  const body = iframe.querySelector("body");
  if (body) {
    body.style.color = "#333";
    body.style.backgroundColor = "white";
  }
  const blacks = iframe.querySelectorAll(".body_foreground");
  const background = iframe.querySelectorAll(".body_background");
  const greens = iframe.querySelectorAll(".ansi32");
  const reds = iframe.querySelectorAll(".ansi31");
  blacks.forEach((el) => (el.style.color = "#000000"));
  background.forEach((el) => (el.style.backgroundColor = "#FFFFFF"));
  greens.forEach((green) => (green.style.color = "lightgreen"));
  reds.forEach((red) => {
    red.style.fontFamily = "Courier";
    red.style.color = "lightcoral"
  });

  const preElement = iframe.querySelector("pre");
  if (preElement) {
    preElement.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        // Split the text content by new lines, filter out lines with %, and join them back
        const filteredText = (node.nodeValue || "")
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
  const medakaOutputDir = params?.row?.medakaResult?.medaka_output_dir;
  const referenceSequence = params?.row?.medakaResult?.reference_sequence;
  const fastpHTML = params?.row?.fastpResult?.html_file;
  const porechopHTML = params?.row?.porechopResult?.html_file;
  const [header, setHeader] = useState("");
  const igvRef = useRef(null);

  useEffect(() => {
    if (viewer === "medaka") {
      setHeader("Medaka IGV");
      setTimeout(() => loadIGV(medakaOutputDir, igvRef, referenceSequence), 500);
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
  }, [viewer, fastpHTML, medakaOutputDir, referenceSequence]);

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
            ref={igvRef}
            id="igv-div"
            style={{ overflowX: "hidden", height: "100%" }}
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
  const { children, anchor, ...other } = props;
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
