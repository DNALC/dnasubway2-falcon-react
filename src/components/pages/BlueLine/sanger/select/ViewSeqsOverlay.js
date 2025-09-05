import { Close, Notes, SsidChart } from "@mui/icons-material";
import {
  Box,
  Dialog,
  IconButton,
  Stack,
  styled,
  ToggleButtonGroup,
  ToggleButton,
  Typography,
  FormHelperText,
  Button,
  DialogActions,
} from "@mui/material";
//import { toggleButtonGroupClasses } from "@mui/material";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";
import React, { Fragment, useContext, useState } from "react";
import ABIViewer from "../../components/ABIViewer";
import { blue } from "../../components/Colors";
import { Icon } from "components/pages/Icons";
import { sequences } from "features/api/apiSlice.ts";
import { useLazyGetAbiFileQuery } from "features/api/blueSlice.ts";

/**
 * Displays an overlay dialog for viewing sequence reads.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {Object} props.params - Parameters related to the selected sequence row.
 * @param {string|number} props.selectedId - The ID of the selected sequence.
 * @param {function} props.onClose - Callback function to close the overlay.
 * @param {boolean} props.isBelowMd - If true, the overlay is displayed in full screen (for small screens).
 * @param {...Object} [other] - Additional props passed to the overlay container.
 * @returns {JSX.Element} The rendered overlay component for viewing sequences.
 */
export function ViewSeqsOverlay(props) {
  const { params, selectedId, onClose, isBelowMd, ...other } = props;
  //const seqName=params?.row?.name

  return (
    <ViewSeqsOverlayContainer
      fullScreen={isBelowMd}
      onClose={onClose}
      {...other}
    >
      <DrawerHeader>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          width={"100%"}
        >
          <Typography
            textOverflow={"ellipsis"}
            alignContent={"center"}
            id="dialog-title"
          >
            View Sequence
          </Typography>
          <IconButton onClick={onClose} aria-label="close">
            <Close></Close>
          </IconButton>
        </Stack>
      </DrawerHeader>
      <OverlayContent selectedId={selectedId}></OverlayContent>
      <DialogActions>
        <Button variant="outlined" onClick={onClose} sx={{ mr: 2, mb: 2 }}>
          Close
        </Button>
      </DialogActions>
    </ViewSeqsOverlayContainer>
  );
}
const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  [`& .MuiToggleButtonGroup-grouped`]: {
    backgroundColor: "white",
    color: blue,
    py: 0,
  },
  [`& .MuiToggleButtonGroup-selected`]: {
    color: blue,
  },
}));
function OverlayContent(props) {
  const seqs = sequences();
  const { selectedId } = props;
  const selectedData = selectedId
    ? seqs?.find((itm) => itm.file_id === selectedId)
    : seqs[0];
  const newArray = selectedData ? Array.from(selectedData?.sequence) : [];
  const hasTrace = selectedData?.trace_file_path ? true : false;
  const [viewAbi, setViewAbi] = useState(false);

  return (
    <Fragment>
      <Stack sx={{ p: 2, overflow: "hidden", flexGrow: 1 }} gap={2}>
        <Stack
          direction={"row"}
          gap={2}
          sx={{
            justifyContent: "space-between",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <Stack sx={{ alignContent: "center" }}>
            <Typography
              variant="subtitle1"
              width="100%"
              sx={{ wordBreak: "break-all", flexWrap: "wrap" }}
            >
              {selectedData?.display_name}
            </Typography>
          </Stack>
          <Stack>
            <StyledToggleButtonGroup
              size="small"
              value={viewAbi}
              exclusive
              onChange={(e, val) => {
                if (val !== null) {
                  setViewAbi(val);
                }
              }}
              aria-label="View Toggle"
            >
              <ToggleButton value={false} aria-label="Text View">
                <Notes fontSize="small" sx={{ mr: 1 }} /> Text View
              </ToggleButton>
              <ToggleButton
                value={true}
                disabled={!hasTrace}
                aria-label="ABI View"
              >
                <SsidChart fontSize="small" sx={{ mr: 1 }} /> ABI View
              </ToggleButton>
            </StyledToggleButtonGroup>
            {!hasTrace && <FormHelperText>*ABI unavailable</FormHelperText>}
          </Stack>
        </Stack>
        {selectedData && (
          <Stack direction={"row"} gap={1} flexWrap={"wrap"}>
            <Button
              variant="outlined"
              size="small"
              onClick={(e) => {
                writeClipboardText(newArray.join(""));
                e.currentTarget.blur();
              }}
            >
              Copy to Clipboard
            </Button>
            <Button
              variant="outlined"
              size="small"
              onClick={(e) => {
                downloadFASTA(selectedData?.display_name, newArray.join(""));
                e.currentTarget.blur();
              }}
            >
              Download FASTA
            </Button>
            {selectedData?.trace_file_path && (
              <AbiDownloader
                filePath={selectedData?.trace_file_path}
                downloadName={selectedData?.display_name}
              />
            )}
          </Stack>
        )}
        {viewAbi ? (
          <ABIViewer
            selectedData={selectedData}
            show_trimmed={selectedData?.trim_start || selectedData?.trim_end}
          ></ABIViewer>
        ) : (
          <TextViewer
            selectedData={selectedData}
            newArray={newArray}
          ></TextViewer>
        )}
      </Stack>
    </Fragment>
  );
}

async function writeClipboardText(text) {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    }
  } catch (error) {
    console.error(error.message);
  }
}

function downloadFASTA(displayName, text) {
  displayName ||= "";
  const fastaContent = `>${displayName}\n${text}`;
  const blob = new Blob([fastaContent], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `${displayName}.fasta`;
  a.click();

  URL.revokeObjectURL(url);
}

function AbiDownloader({ filePath, downloadName }) {
  const [trigger] = useLazyGetAbiFileQuery();

  const handleDownload = async () => {
    try {
      const blob = await trigger(filePath).unwrap();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${downloadName}.abi`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (error) {
      console.error("Failed to download ABI:", error);
    }
  };

  return (
    <Button
      variant="outlined"
      size="small"
      onClick={(e) => {
        handleDownload();
        e.currentTarget.blur();
      }}
    >
      Download ABI
    </Button>
  );
}

function TextViewer(props) {
  const { selectedData, newArray } = props;
  return (
    <Fragment>
      <Box sx={{ overflow: "auto" }}>
        <Stack overflow={"auto"}>
          <Typography
            sx={{
              wordBreak: "break-all",
              textWrap: "wrap",
              overflow: "auto",
              textOverflow: "unset",
              fontSize: "1rem",
            }}
          >
            {selectedData
              ? newArray.map((element, id) => (
                  <span
                    style={{
                      paddingLeft: "2px",
                      paddingRight: "2px",

                      fontFamily: '"Courier", monospace',
                      color:
                        element === "A"
                          ? "green"
                          : element === "T"
                          ? "red"
                          : element === "C"
                          ? "blue"
                          : element === "G"
                          ? "black"
                          : "dimgrey",
                    }}
                    key={id}
                  >
                    {element}
                  </span>
                ))
              : []}
          </Typography>
        </Stack>
      </Box>
    </Fragment>
  );
}
function ViewSeqsOverlayContainer(props) {
  //container
  //const { children, anchor, width = 320, ...other } = props;
  const { children, anchor, ...other } = props;
  return (
    <Dialog
      {...other}
      closeAfterTransition={false}
      aria-labelledby="dialog-title"
      maxWidth="lg"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            fontFamily: "poppins",
            minHeight: "500px",
            overflow: "hidden",
          },
        },
      }}
    >
      {children}
    </Dialog>
  );
}
