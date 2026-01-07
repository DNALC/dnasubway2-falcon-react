/**
 * ConsensusInfoDrawer component displays information about the consensus sequence and trimming guidelines
 * in an InfoDrawer layout.
 *
 * @component
 * @returns {JSX.Element} The rendered InfoDrawer with consensus information.
 */

/**
 * ConsensusViewerDialog component displays a dialog with the consensus sequence and download options.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {Array<string>} props.sequence - The consensus sequence as an array of bases.
 * @param {string} props.name - The display name of the consensus.
 * @param {boolean} props.open - Whether the dialog is open.
 * @param {function} props.onClose - Callback to close the dialog.
 * @param {boolean} props.isBelowMd - Whether the screen size is below the 'md' breakpoint.
 * @returns {JSX.Element} The rendered dialog for viewing consensus.
 */

/**
 * DownloadButton component provides a button and menu for downloading the consensus sequence
 * in different formats (FASTA or Text).
 *
 * @component
 * @param {Object} props - The component props.
 * @param {string} props.displayName - The display name for the downloaded file.
 * @param {string} props.text - The consensus sequence text to download.
 * @returns {JSX.Element} The rendered download button and menu.
 */

/**
 * ConsensusSelector component allows the user to select a consensus sequence from available options.
 *
 * @component
 * @returns {JSX.Element} The rendered selector for consensus sequences.
 */

/**
 * SelectOutput component displays additional information and actions for the selected consensus sequence,
 * including viewing, trimming, and composite visualization.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {string} props.value - The selected consensus sequence file ID.
 * @returns {JSX.Element|undefined} The rendered output for the selected consensus, or undefined if none selected.
 */

/**
 * ConsensusPicker is the main exported component that renders the consensus selection UI.
 *
 * @component
 * @returns {JSX.Element} The rendered consensus picker.
 */
import Flex from "components/common/Flex";
import React, { Fragment } from "react";

import Select from "react-select";
import { blue } from "./Colors";
import { useState } from "react";

import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";

import ConsensusComposite from "./ConsensusComposite";
import SelectLabel from "./SelectLabel";
import InfoAlert from "./InfoAlert";
import { ConsensusTour } from "./ConsensusTour";
import { useAppSelector } from "app/hooks.ts";
import { selectSequenceById, sequences } from "features/api/apiSlice.ts";
import {
  InfoBody,
  InfoDrawer,
  InfoHeader,
  InfoSubheader,
} from "components/pages/InfoDrawer";
import { downloadFASTA, downloadTextFile } from "helpers/downloadFasta";
import { AspectRatio, Close, ContentCopy, Info, SaveAlt } from "@mui/icons-material";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";

async function writeClipboardText(text) {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    }
  } catch (error) {
    console.error(error.message);
  }
}

function ConsensusInfoDrawer() {
  return (
    <InfoDrawer>
      <Stack gap={2}>
        <InfoHeader>Consenus</InfoHeader>
        <InfoBody>
          The consensus is a sequence that is generated from the paired
          sequences. It is used to represent the most common bases at each
          position across the paired sequences. The consensus can be trimmed by
          clicking on the base in the consensus row of the display that you
          would like to trim up to.
          <br />
        </InfoBody>
        <InfoSubheader>Guidelines for Consensus Trimming</InfoSubheader>
        <InfoBody></InfoBody>
      </Stack>
    </InfoDrawer>
  );
}

function ConsensusViewerDialog(props) {
  const { sequence, name, open, onClose, isBelowMd, ...other } = props;
  // console.log(params?.row)

  // console.log(newArray)

  return (
    <Dialog
      closeAfterTransition={false}
      open={open}
      onClose={onClose}
      aria-labelledby="dialog-title"
      maxWidth="md"
      fullScreen={isBelowMd}
    >
      <DrawerHeader>
        <Stack
          direction={"row"}
          sx={{ justifyContent: "space-between", width: "100%" }}
        >
          <Typography variant="h6" id="dialog-title" sx={{ lineHeight: 2 }}>
            View Consensus
          </Typography>
          <IconButton aria-label="close" onClick={onClose}>
            <Close />
          </IconButton>
        </Stack>
      </DrawerHeader>
      <DialogContent>
        <Stack gap={1}>
          <Stack
            direction={"row"}
            rowGap={2}
            justifyContent={"space-between"}
            alignItems={"center"}
            flexWrap={"wrap-reverse"}
          >
            <Typography>Consensus: {name}</Typography>
            <Stack direction={"row"} spacing={1}>
              <Button
                size="small"
                startIcon={<ContentCopy />}
                onClick={(e) => {
                  writeClipboardText(sequence.join(""));
                  e.currentTarget.blur();
                }}
                sx={{
                  textWrap: "nowrap",
                }}
              >
                Copy to Clipboard
              </Button>
              <DownloadButton
                displayName={name}
                text={sequence.join("")}
              ></DownloadButton>
            </Stack>
          </Stack>

          <Box display="flex" flexWrap={"wrap"} overflow={"auto"}>
            {sequence?.map((element, id) => (
              <Typography
                px={0.25}
                fontFamily={'"Courier", monospace'}
                key={id}
                color={
                  element === "A"
                    ? "green"
                    : element === "T"
                    ? "red"
                    : element === "C"
                    ? "blue"
                    : element === "G"
                    ? "black"
                    : "dimgrey"
                }
              >
                {element}
              </Typography>
            ))}
          </Box>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

function DownloadButton(props) {
  const { displayName, text } = props;
  const [anchorEl, setAnchorEl] = useState(null);

  const open = Boolean(anchorEl);
  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };
  return (
    <Box>
      <Button
        id="download-cons-button"
        variant="text"
        size="small"
        aria-controls={open ? "download-cons-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleOpenMenu}
        startIcon={<SaveAlt />}
        sx={{ textWrap: "nowrap" }}
      >
        Download File
      </Button>
      <Menu
        id="download-cons-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleCloseMenu}
        slotProps={{
          list: {
            "aria-labelledby": "download-cons-button",
          },
        }}
      >
        <MenuItem onClick={() => downloadFASTA(displayName, text)}>
          FASTA
        </MenuItem>

        <MenuItem onClick={() => downloadTextFile(displayName, text)}>
          Text
        </MenuItem>
      </Menu>
    </Box>
  );
}

function ConsensusSelector() {
  const [value, setValue] = useState("");
  const seqs = sequences();

  const handleChange = (selected) => {
    setValue(selected.value);
  };

  const noOptionsMessage = () => {
    return (
      <Typography color="textPrimary" variant="body2">
        *Create pairs to view consensus*
      </Typography>
    );
  };
  const selected = useAppSelector((state) => selectSequenceById(state, value));

  const consensusSequences = seqs?.filter((seq) => seq.read_type === "C");
  const consensusOptions = consensusSequences?.map((item) => ({
    value: item.file_id,
    label: item.display_name,
  }));
  const SelectOutputMemo = React.useMemo(() => {
    return <SelectOutput value={value}></SelectOutput>;
  }, [value]);
  return (
    <Box width={"100%"} justifyContent={"start"}>
      {/* <FormControl fullWidth>
            <InputLabel id='select-pair-label'>Select Pair</InputLabel>
    <Select labelId='select-pair-label' id='select-pair' fullWidth value={value} label='Select Pair' onChange={e => setValue(e.target.value)}>

{consensusSequences?.map((seq) => (
    <MenuItem key={seq.file_id} value={seq.file_id}>{seq.display_name}</MenuItem>
))}
    </Select>
    </FormControl> */}
      <SelectLabel children="Select a pair to view consensus"></SelectLabel>
      <Select
        styles={{
          container: (base) => ({
            ...base,
            fontFamily: "poppins",
            paddingBottom: "10px",
          }),
          control: (base) => ({
            ...base,
            height: "44px",
          }),
          placeholder: (base) => ({
            ...base,
          }),
        }}
        theme={(theme) => ({
          ...theme,
          colors: {
            ...theme.colors,
            primary: blue,
          },
        })}
        name="consensus"
        options={consensusOptions}
        onChange={handleChange}
        noOptionsMessage={noOptionsMessage}
        menuShouldScrollIntoView={true}
      ></Select>
      {SelectOutputMemo}
    </Box>
  );
}
function SelectOutput(props) {
  const { value } = props;
  const seqs = sequences();
  const [dialogOpen, setDialogOpen] = useState(false);
  const handleDialogOpen = () => {
    setDialogOpen(true);
  };
  const handleDialogClose = () => {
    setDialogOpen(false);
  };
  const isBelowMd = useMediaQuery((theme) => theme.breakpoints.down("md"));
  if (value && value !== "") {
    const selectedSeq = seqs?.find((seq) => seq.file_id === value);
    const selectedArray = Array.from(selectedSeq?.sequence || []);
    const displayName = selectedSeq?.display_name || "";
    const text = selectedArray.join("");

    return (
      <Box>
        <Stack direction={"row"} justifyContent={"space-between"}>
          <InfoAlert>
            To trim the consensus, click on the base in the consensus row of the
            display that you would like to trim up to
          </InfoAlert>
          <Box alignContent={"center"}>
            <ConsensusTour />
          </Box>
        </Stack>
        <Box
          sx={{
            justifySelf: "end",
            mt: 1,
          }}
        >
          <Button
            variant="outlined"
            size="small"
            onClick={handleDialogOpen}
            sx={{ textWrap: "nowrap" }}
            startIcon={<Info />}
          >
            View Consensus
          </Button>
        </Box>
        <ConsensusViewerDialog
          sequence={selectedArray}
          name={displayName}
          open={dialogOpen}
          onClose={handleDialogClose}
          isBelowMd={isBelowMd}
        ></ConsensusViewerDialog>
        <ConsensusComposite selectedSeq={selectedSeq}></ConsensusComposite>
      </Box>
    );
  }
}
export default function ConsensusPicker() {
  //const [selectedSeq, setSelectedSeq] = useState(null);
  return (
    <Flex
      className="mx-0 px-0 justify-content-start align-items-start"
      direction="column"
      style={{ textAlign: "start" }}
    >
      <ConsensusSelector />
    </Flex>
  );
}
