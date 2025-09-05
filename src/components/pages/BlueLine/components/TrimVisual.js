import Flex from "components/common/Flex";
import React, {
  createContext,
  Fragment,
  useContext,
  useEffect,
  useRef,
} from "react";

import Select from "react-select";

import { useState } from "react";
import {
  Typography,
  Divider,
  IconButton,
  Stack,
  Box,
  Button,
  buttonClasses,
  Tooltip,
} from "@mui/material";
import { set } from "react-hook-form";
import { blue, darkBlue, medGrey } from "./Colors.js";
import TrimComposite from "./TrimComposite.js";
import SelectLabel from "./SelectLabel.js";
import InfoAlert from "./InfoAlert.js";
import { Icon } from "components/pages/Icons.js";
import introJs from "intro.js";
import { Steps } from "intro.js-react";
import { useShepherd } from "react-shepherd";
import { offset } from "@floating-ui/react";
import { sequences, selectIsProjectOwner } from "features/api/apiSlice.ts";

const steps = [
  {
    element: ".trim-helper",
    intro: "Trim help",
  },
  {
    element: ".trim-tour-item",
    intro: "Click on a base to trim.",
  },
  {
    element: ".trim-tour-clear",
    intro: "Clear your current trim.",
  },
  {
    element: ".trim-tour-suggest",
    intro: "View the automatic trim suggestion for this read.",
  },
  {
    element: ".trim-tour-save",
    intro: "Save your trim.",
  },
];
const tourOptions = {
  defaultStepOptions: {
    cancelIcon: {
      enabled: true,
    },
  },
  tourName: "trimming",
  useModalOverlay: true,
};
const shepSteps = [
  {
    id: "trim1",
    attachTo: {
      element: ".trim-tour-item",
      on: "top",
    },
    modalOverlayOpeningRadius: 2,
    modalOverlayOpeningPadding: 0,
    extraHighlights: [".trim-tour-item"],
    title: "Trimming Tour",
    buttons: [
      {
        text: "Next",
      },
      {
        text: "Back",
        type: "back",
      },
    ],
  },
  {
    id: "trim2",
    attachTo: {
      element: ".trim-tour-item",
      on: "bottom",
    },
  },
];

//Button to start tour of the trimming interface
function ShepherdButton(props) {
  const { selectedData } = props;
  const Shepherd = useShepherd();
  const tour = new Shepherd.Tour({
    ...tourOptions,
  });
  tour.addSteps([
    {
      id: "trim1",
      attachTo: {
        element: ".trim-helper",
        on: "top",
      },
      modalOverlayOpeningRadius: 10,
      modalOverlayOpeningPadding: 10,
      scrollTo: "block",
      title: "Trim Tour",
      text: "This display shows the read of the sequence that you selected. Lowercase letters indicate low quality reads.",
      buttons: [
        {
          classes: buttonClasses.colorPrimary,
          text: "Back",
          secondary: true,
          action: () => tour.back(),
        },
        {
          text: "Next",
          action: () => tour.next(),
        },
      ],
    },
    {
      id: "trim2",
      attachTo: {
        element: ".trim-tour-item-3",
        on: "auto",
      },
      advanceOn: {
        event: "click",
        selector: ".trim-tour-selector",
      },
      text: "You can trim by clicking on a base.",
      title: "Trim Tour",
      modalOverlayOpeningRadius: 0,
      modalOverlayOpeningPadding: 0,
      floatingUIOptions: {
        middleware: [offset({ mainAxis: 8, crossAxis: 0 })],
      },
      scrollTo: "block",
      extraHighlights: [
        ".trim-tour-item-0",
        ".trim-tour-item-1",
        ".trim-tour-item-2",
      ],
      buttons: [
        {
          text: "Back",
          secondary: true,

          action: () => tour.back(),
        },
        {
          text: "Next",
          action: () => tour.next(),
        },
      ],
    },

    {
      id: "trim8",
      attachTo: {
        element: ".trim-tour-arrows",
        on: "bottom",
      },
      extraHighlights: [".trim-tour-arrows2"],
      text: "The arrows will jump to the start and end of the sequence read.",
      title: "Trim Tour",
      modalOverlayOpeningRadius: 4,
      modalOverlayOpeningPadding: 0,

      floatingUIOptions: {
        middleware: [offset({ mainAxis: 16, crossAxis: 0 })],
      },
      // scrollTo:'block',
      buttons: [
        {
          text: "Back",
          secondary: true,

          action: () => tour.back(),
        },
        {
          text: "Next",
          action: () => tour.next(),
        },
      ],
    },
    {
      id: "trim5",
      attachTo: {
        element: ".trim-tour-suggest",
        on: "bottom",
      },
      text: "'View Suggested' will show you the auto-trim suggestion for the sequence.",
      title: "Trim Tour",
      modalOverlayOpeningRadius: 4,
      modalOverlayOpeningPadding: 0,
      floatingUIOptions: {
        middleware: [offset({ mainAxis: 16, crossAxis: 0 })],
      },

      // scrollTo:'block',
      buttons: [
        {
          text: "Back",
          secondary: true,

          action: () => tour.back(),
        },
        {
          text: "Next",
          action: () => tour.next(),
        },
      ],
    },
    {
      id: "trim6",
      attachTo: {
        element: ".trim-tour-undo",
        on: "bottom",
      },
      text: "'Revert to Original' will undo all trimming and return the sequence to its original state.",
      title: "Trim Tour",
      modalOverlayOpeningRadius: 4,
      modalOverlayOpeningPadding: 0,

      floatingUIOptions: {
        middleware: [offset({ mainAxis: 16, crossAxis: 0 })],
      },
      // scrollTo:'block',
      buttons: [
        {
          text: "Back",
          secondary: true,

          action: () => tour.back(),
        },
        {
          text: "Next",
          action: () => tour.next(),
        },
      ],
    },
    {
      id: "trim4",
      attachTo: {
        element: ".trim-tour-clear",
        on: "bottom",
      },
      text: "'Clear Selection' will clear any trimming that has not been saved yet.",
      title: "Trim Tour",
      modalOverlayOpeningRadius: 4,
      modalOverlayOpeningPadding: 0,
      floatingUIOptions: {
        middleware: [offset({ mainAxis: 16, crossAxis: 0 })],
      },

      // scrollTo:'block',

      buttons: [
        {
          text: "Back",
          secondary: true,

          action: () => tour.back(),
        },
        {
          text: "Next",
          action: () => tour.next(),
        },
      ],
    },

    {
      id: "trim7",
      attachTo: {
        element: ".trim-tour-save",
        on: "bottom",
      },
      text: "'Save Trim' will save your current trim selection.",
      title: "Trim Tour",
      modalOverlayOpeningRadius: 4,
      modalOverlayOpeningPadding: 0,

      floatingUIOptions: {
        middleware: [offset({ mainAxis: 16, crossAxis: 0 })],
      },
      // scrollTo:'block',

      buttons: [
        {
          text: "Back",
          secondary: true,

          action: () => tour.back(),
        },
        {
          text: "Next",
          action: () => tour.next(),
        },
      ],
    },

    {
      id: "trim3",
      attachTo: {
        element: ".trim-tour-abi",
        on: "auto",
      },
      text: "If your selected sequence has an ABI file, the ABI viewer will appear here.",
      title: "Trim Tour",
      modalOverlayOpeningRadius: 8,
      modalOverlayOpeningPadding: 8,
      floatingUIOptions: {
        middleware: [offset({ mainAxis: 16, crossAxis: 0 })],
      },

      // scrollTo:'block',

      buttons: [
        {
          text: "Back",
          secondary: true,

          action: () => tour.back(),
        },
        {
          text: "Exit",
          action: () => tour.complete(),
        },
      ],
    },
  ]);

  return (
    <Tooltip title="Help">
      <IconButton
        aria-label="start trim tour"
        onClick={tour.start}
        sx={{ color: blue }}
      >
        <Icon icon="liveHelp"></Icon>
      </IconButton>
    </Tooltip>
  );
}
/**
 * TrimVisual is a React component that provides a UI for selecting and trimming DNA sequences.
 *
 * Contains the select sequences dropdown (SequencePicker.js) and the sequence display area (TrimComposite.js).
 *
 * It allows users to:
 * - Select a sequence from grouped options (Imported, Uploaded, Sample) using a styled Select dropdown.
 * - View information and controls for the selected sequence.
 * - Interact with visual components to trim the sequence by clicking on bases.
 *
 * State management includes:
 * - Tracking the selected sequence.
 * - Handling hover and click events for trimming.
 * - Managing UI state for color, key, and indices.
 *
 * @component
 * @returns {JSX.Element} The rendered TrimVisual component.
 */
export default function TrimVisual() {
  const [selectedSeq, setSelectedSeq] = useState("");
  const seqs = sequences() || [];
  const selectedData = seqs?.find((itm) => itm.file_id === selectedSeq);
  const isProjectOwner = selectIsProjectOwner();

  const [hovered, setHovered] = useState(false);
  const [key, setKey] = useState();
  const [color, setColor] = useState(null);
  const [indexClick, setIndexClick] = useState([0]);
  const [indexClick2, setIndexClick2] = useState([10000]);
  const handleMouseEnter = (e) => {
    e.target.style.textDecoration = "line-through";
  };
  const handleChange = (trimSelected) => {
    setSelectedSeq(trimSelected.value);
  };

  function TrimManualDisplay(props) {
    const scrollRef = useRef();

    // selectedData?.sequence?.forEach((element) => <span>{element}</span>)
    return (
      <Stack direction={"column"} px={0}>
        {selectedSeq && isProjectOwner && (
          <Stack direction={"row"} justifyContent={"space-between"}>
            <InfoAlert>
              Start trimming by clicking on the base that you would like to trim
              up to
            </InfoAlert>
            <Box alignContent={"center"}>
              <ShepherdButton selectedData={selectedData}></ShepherdButton>
            </Box>
          </Stack>
        )}

        <div>
          <TrimComposite selectedData={selectedData}></TrimComposite>
        </div>
      </Stack>
    );
  }
  const filteredSequences = seqs?.filter(
    (seq) => seq.read_type === "F" || seq.read_type === "R"
  );
  const trimOptions = filteredSequences?.map((item) => ({
    value: item.file_id,
    label: item.display_name,
    source: item.source,
    lowQuality: item.low_quality,
  }));
  const refOptions = trimOptions?.filter((item) => item.source === "reference");
  const sampleOptions = trimOptions?.filter((item) => item.source === "sample");
  const importOptions = trimOptions?.filter((item) => item.source === "import");
  const uploadOptions = trimOptions?.filter((item) => item.source === "upload");

  const groupedOptions = [
    { label: "Imported", options: importOptions },
    { label: "Uploaded", options: uploadOptions },
    { label: "Sample", options: sampleOptions },
  ];

  function TrimPicker() {
    return (
      <Stack textAlign={"start"}>
        <SelectLabel>{`Select a sequence${isProjectOwner ? " to trim" : ""}`}</SelectLabel>
        <Select
          styles={{
            container: (base) => ({
              ...base,
              fontFamily: "poppins",
              width: "100%",
              color: darkBlue,
            }),
            control: (base) => ({
              ...base,
              height: "44px",
            }),
            placeholder: (base) => ({
              ...base,
            }),
            valueContainer: (base) => ({
              ...base,
              maxWidth: "50dvw",
              overflow: "hidden",
              height: "100%",
            }),
            groupHeading: (base) => ({
              ...base,
              color: darkBlue,
              background: medGrey,
              fontSize: "14px",
              marginTop: 0,
              paddingTop: "6px",
              paddingBottom: "6px",
            }),
          }}
          theme={(theme) => ({
            ...theme,
            colors: {
              ...theme.colors,
              primary: darkBlue,
            },
          })}
          options={groupedOptions}
          name="trim"
          onChange={handleChange}
          getOptionLabel={(option) => (
            <Stack direction="row" gap={1} alignItems={"center"}>
              <Typography>{option.label}</Typography>
              {option.lowQuality && (
                <Icon icon="warning" color="warning"></Icon>
              )}
            </Stack>
          )}
          value={trimOptions.find((opt) => opt.value === selectedSeq)}
        ></Select>

        {/* <FormControl fullWidth>
        <InputLabel>Select a Sequence</InputLabel>
       <Select
       fullWidth
       label='Select a Sequence'
       value={selectedSeq}
       onChange={handleSelect}
      
       >
      
   {(projectData?.project?.sequences?.filter((seq) => seq.read_type === "F" || seq.read_type === "R")?.map((sequence, i) => 
((<MenuItem value={sequence.file_id} key={sequence.file_id}>{sequence.display_name}</MenuItem>))
))}
       </Select>
       </FormControl> */}
      </Stack>
    );
  }
  return (
    <>
      <TrimPicker></TrimPicker>
      <TrimManualDisplay></TrimManualDisplay>
    </>
  );
}
