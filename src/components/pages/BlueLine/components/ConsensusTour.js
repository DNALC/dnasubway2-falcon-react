import { Button, IconButton, Tooltip } from "@mui/material";
import { Icon } from "components/pages/Icons";
import React from "react";
import { useShepherd } from "react-shepherd";
import { offset } from "@floating-ui/react";
import { blue } from "./Colors";

const tourOptions = {
  defaultStepOptions: {
    cancelIcon: {
      enabled: true,
    },
  },
  tourName: "consensus-tour",
  useModalOverlay: true,
};

/**
 * ConsensusTour component provides an interactive guided tour for the consensus sequence editing interface.
 * Utilizes the Shepherd library to highlight and explain various UI elements and actions related to trimming and managing consensus sequences.
 * https://www.shepherdjs.dev/
 * @component
 * @param {Object} props - Component props.
 * @returns {JSX.Element} A button that starts the consensus tour when clicked.
 *
 * @example
 * <ConsensusTour />
 */
export function ConsensusTour(props) {
  const Shepherd = useShepherd();
  const tour = new Shepherd.Tour({
    ...tourOptions,
  });

  tour.addSteps([
    {
      id: "consensus1",
      attachTo: {
        element: ".cons-tour-trimmer",
        on: "top",
      },
      modalOverlayOpeningRadius: 8,
      modalOverlayOpeningPadding: 2,
      scrollTo: "block",
      title: "Consensus Tour",
      text: "This display shows the reads of the paired sequences and their consensus. Lowercase letters indicate low quality reads.",
      floatingUIOptions: {
        middleware: [offset({ mainAxis: 16, crossAxis: 0 })],
      },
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
      id: "consensus2",
      attachTo: {
        element: ".cons-tour-item-0",
        on: "top-start",
      },
      modalOverlayOpeningRadius: 0,
      modalOverlayOpeningPadding: 0,
      extraHighlights: [
        ".cons-tour-item-1",
        ".cons-tour-item-2",
        ".cons-tour-item-3",
        ".cons-tour-item-4",
      ],
      scrollTo: "block",
      floatingUIOptions: {
        middleware: [offset({ mainAxis: 16, crossAxis: 0 })],
      },
      title: "Consensus Tour",
      text: "You can trim your consensus by clicking on a base in the consensus row.",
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
      id: "consensus3",
      attachTo: {
        element: ".cons-tour-arrows",
        on: "auto",
      },
      extraHighlights: [".cons-tour-arrows2"],

      modalOverlayOpeningRadius: 4,
      modalOverlayOpeningPadding: 0,
      // scrollTo:'block',
      floatingUIOptions: {
        middleware: [offset({ mainAxis: 16, crossAxis: 0 })],
      },
      title: "Consensus Tour",
      text: "The arrows let you jump to the start and end of the sequence read.",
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
      id: "consensus4",
      attachTo: {
        element: ".cons-tour-length",
        on: "auto",
      },
      modalOverlayOpeningRadius: 4,
      modalOverlayOpeningPadding: 8,
      // scrollTo:'block',
      title: "Consensus Tour",
      text: "Trim length information can be viewed here.",
      floatingUIOptions: {
        middleware: [offset({ mainAxis: 16, crossAxis: 0 })],
      },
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
      id: "consensus5",
      attachTo: {
        element: ".cons-tour-clear",
        on: "auto",
      },
      text: "'Clear' will clear any trimming that has not been saved yet.",
      extraHighlights: [".cons-tour-clear2"],
      modalOverlayOpeningRadius: 4,
      modalOverlayOpeningPadding: 0,
      // scrollTo:'block',
      title: "Consensus Tour",
      floatingUIOptions: {
        middleware: [offset({ mainAxis: 16, crossAxis: 0 })],
      },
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
      id: "consensus6",
      attachTo: {
        element: ".cons-tour-revert",
        on: "auto",
      },
      modalOverlayOpeningRadius: 4,
      modalOverlayOpeningPadding: 0,
      // scrollTo:'block',
      title: "Consensus Tour",
      text: "'Revert to Original' will undo all trimming and return the consensus to its original state.",
      floatingUIOptions: {
        middleware: [offset({ mainAxis: 16, crossAxis: 0 })],
      },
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
      id: "consensus7",
      attachTo: {
        element: ".cons-tour-save",
        on: "auto",
      },
      modalOverlayOpeningRadius: 4,
      modalOverlayOpeningPadding: 0,
      // scrollTo:'block',
      title: "Consensus Tour",
      text: "'Save Trim' will save your current trim selection.",
      floatingUIOptions: {
        middleware: [offset({ mainAxis: 16, crossAxis: 0 })],
      },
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
      id: "consensus-abi",
      attachTo: {
        element: ".cons-tour-abi",
        on: "auto",
      },
      text: "If your paired sequences have ABI files, the ABI viewer will appear here.",
      title: "Consensus Tour",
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
    <Button
      aria-label="start consensus tour"
      variant="text"
      onClick={tour.start}
      size="small"
      startIcon={<Icon icon="liveHelp" size="small" />}
      sx={{ color: blue }}
    >
      Help
    </Button>
  );
}
