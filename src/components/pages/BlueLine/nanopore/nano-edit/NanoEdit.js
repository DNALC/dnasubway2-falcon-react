import {
  Box,
  Typography,
  Stack,
  createTheme,
  ThemeProvider,
  Collapse,
  Button,
  Divider,
  FormHelperText,
  ButtonBase,
  Link,
  CssBaseline,
  useTheme,
} from "@mui/material";
import React, { useState } from "react";
import { Card } from "react-bootstrap";

import {
  FilterAlt,
  InfoOutlined,
  SaveAlt,
  ContentCopy,
} from "@mui/icons-material";
import { blue, textSecondary } from "../../components/Colors";
import { NanoEditDataGrid } from "./NanoEditDataGrid";
import { sequences } from "features/api/apiSlice.ts";
import NanoConsensusGrid from "./NanoConsensusGrid";

const processInfo = [
  {
    title: "Filter Reads",
    description:
      "Fastp is a software tool designed to streamline preprocessing and quality control of FastQ data.",
    tool: "Fastp",
    number: "1",
    url: "https://github.com/OpenGene/fastp",
  },
  {
    title: "Remove Adapters",
    description:
      "Porechop is a software tool that automates the alignment and removal of adapters from Nanopore reads.",
    tool: "Porechop",
    number: "2",
    url: "https://github.com/rrwick/Porechop",
  },
  {
    title: "Build Consensus",
    description:
      "Medaka is a software tool that builds consensus sequences from Nanopore data. These consensuses are then visualized using the Integrative Genomics Viewer (IGV).",
    tool: "Medaka",
    number: "3",
    url: "https://github.com/nanoporetech/medaka",
  },
];

//Accordions for each process in nanopore editing, each accordion can be expanded to show more information about the process (Fastp, Porechop, Medaka)

function Processes(props) {
  const { title, number, description, tool, url } = props;

  const [open, setOpen] = useState(false);

  const handleCollapse = () => {
    setOpen((prev) => !prev);
  };

  return (
    <Stack
      sx={{
        width: "100%",
        height: "100%",
        border: "1px lightgrey solid",
        borderRadius: 2,
      }}
    >
      <ButtonBase
        onClick={handleCollapse}
        focusVisibleClassName="process-focused"
        sx={{
          justifyContent: "space-between",
          alignContent: "start",
          px: 1,
          py: 1,
          borderRadius: 2,
          "&.Mui-focusVisible": {
            outline: `2px solid ${blue}`,
          },
        }}
      >
        <Stack direction={"row"} gap={1} width={"100%"}>
          <Typography
            variant="subtitle2"
            fontWeight={500}
            width={"20px"}
            textAlign={"center"}
            alignContent={"center"}
          >
            {number}
          </Typography>

          <Divider orientation="vertical" flexItem></Divider>
          <Stack justifyContent={"start"} width={"100%"}>
            <FormHelperText sx={{ mt: 0 }}>Process:</FormHelperText>
            <Typography
              variant="subtitle2"
              fontWeight={500}
              width={"100%"}
              alignContent={"center"}
              textAlign={"start"}
            >
              {title}
            </Typography>
          </Stack>
          <Divider orientation="vertical" flexItem></Divider>
          <Stack justifyContent={"start"}>
            <FormHelperText sx={{ mt: 0 }}>Tool:</FormHelperText>
            <Typography
              variant="subtitle2"
              fontWeight={500}
              minWidth={"68px"}
              alignContent={"center"}
              textAlign={"start"}
            >
              {tool}
            </Typography>
          </Stack>

          {/* <InfoOutlined></InfoOutlined> */}
        </Stack>
      </ButtonBase>
      <Collapse in={open} timeout={800} easing={{ enter: "800", exit: "800" }}>
        <Divider></Divider>
        <Stack gap={1} p={2}>
          <Typography variant="body2">{description}</Typography>

          <Link target="_blank" variant="body2" href={url}>
            {tool} documentation
          </Link>
        </Stack>
      </Collapse>
    </Stack>
  );
}
/**
 * NanoEdit is a React functional component for editing and viewing nanopore sequencing data.
 *
 * This component provides an interface for users to:
 * - View information about the nanopore editing process.
 * - Edit nanopore reads using tools such as Fastp, Porechop, and Medaka.
 * - Display and interact with consensus sequences, including copying sequences to the clipboard and downloading them as FASTA files.
 * - Toggle between different sequence samples and view their details.
 *
 * State Management:
 * - Manages selected sequences, toggle state for sequence selection, and drawer visibility.
 *
 * UI Components:
 * - Displays process information, editing tools, data grids, and consensus sequence viewers.
 *
 * @component
 * @returns {JSX.Element} The rendered NanoEdit component.
 */
export function NanoEdit() {
  const mainTheme = useTheme();
  const theme = createTheme(mainTheme, {
    palette: {
      primary: {
        main: blue,
      },
    },

    components: {
      ...mainTheme.components,

      MuiCssBaseline: {
        styleOverrides: `
           div::-webkit-scrollbar{
              padding-top: 4px;
              
                width: 6px;
                
              },
              
           div::-webkit-scrollbar-thumb{
                border-radius: 4px;
                background-color: rgba(0,0,0,.8);
                -webkit-box-shadow: 0 0 1px rgba(255,255,255,.5);
              
            }
            }`,
      },
      MuiTableContainer: {
        styleOverrides: {
          root: {
            "&::-webkit-scrollbar": {
              webkitAppearance: "none",
              width: "12px",
              height: "8px",
            },
            "&::-webkit-scrollbar-thumb": {
              borderRadius: "4px",
              backgroundColor: "rgba(0,0,0,.8)",
              WebkitBoxShadow: "0 0 1px rgba(255,255,255,.5)",
            },
          },
        },
      },
    },
  });

  const seqs = sequences() || [];

  const [index, setIndex] = useState();
  const selectedData = seqs?.find((itm) => itm.file_id === "");

  async function writeClipboardText(text) {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
    } catch (error) {
      console.error(error.message);
    }
  }
  function SequenceView() {
    const newArray = selectedData ? Array.from(selectedData?.sequence) : [];
    const newTitle = selectedData ? selectedData.display_name : "";
    const handleDownload = () => {
      const content = `>${selectedData?.display_name.replace(
        /[^\w.-]/g,
        "_"
      )}\n${selectedData?.sequence}`;
      const blob = new Blob([content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${selectedData?.display_name.replace(
        /[^\w.-]/g,
        "_"
      )}.fasta`;
      a.click();
      URL.revokeObjectURL(url);
    };
    return (
      <Stack p={1} m={1} pt={0} mt={0}>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          flexWrap={"wrap"}
        >
          <Typography
            alignContent={"center"}
            color="textPrimary"
            textTransform={"capitalize"}
          >
            {newTitle}
          </Typography>
          <Stack direction={"row"} spacing={1}>
            <Button
              size="small"
              startIcon={<ContentCopy />}
              onClick={(e) => {
                writeClipboardText(newArray.join(""));
                e.currentTarget.blur();
              }}
              sx={{
                textWrap: "nowrap",
              }}
            >
              Copy to Clipboard
            </Button>
            <Button
              startIcon={<SaveAlt />}
              size="small"
              onClick={handleDownload}
              sx={{
                textWrap: "nowrap",
              }}
            >
              Download File
            </Button>
          </Stack>
        </Stack>
        <Box
          display="flex"
          flexWrap={"wrap"}
          overflow={"auto"}
          maxHeight={"25dvh"}
        >
          {selectedData
            ? newArray.map((element, idx) => (
                <Typography
                  key={idx}
                  px={0.25}
                  fontFamily={'"Courier", monospace'}
                  color={
                    element === "A"
                      ? "green"
                      : element === "T"
                      ? "red"
                      : element === "C"
                      ? "blue"
                      : element === "G"
                      ? "black"
                      : "grey"
                  }
                >
                  {element}
                </Typography>
              ))
            : []}
        </Box>
      </Stack>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Stack gap={2} py={2}>
        <Stack gap={2}>
          <Card
            className="justify-content-start align-content-end text-start"
            style={{ boxShadow: "none" }}
          >
            <Stack sx={{ p: 2 }}>
              <Stack direction={"row"}>
                <Stack>
                  <Stack gap={1} direction={"row"} alignItems={"center"}>
                    <InfoOutlined />
                    <Typography variant="subtitle1" fontWeight={500}>
                      Editing Info
                    </Typography>
                  </Stack>

                  <Typography
                    variant="body2"
                    p={1}
                    sx={{ color: textSecondary }}
                  >
                    Nanopore editing consists of 3 processes that reformat
                    nanopore data so that it can be used for analysis. These
                    processes are listed below in the order that they must be
                    executed and with the software tools that they utilize.
                    <span style={{ fontWeight: 500 }}>
                      Click on a process to learn more.
                    </span>
                  </Typography>
                </Stack>
              </Stack>
              {/* <Typography variant="subtitle1" fontWeight={500}><FilterAlt/>  Filter Reads</Typography>
              <Typography variant="subtitle1" fontWeight={500}><PorechopIcon/>  Remove Adapters</Typography>
              <Typography variant="subtitle1" fontWeight={500}><MedakaIcon/> Build Consensus</Typography> */}
              <Stack direction={{ md: "row" }} columnGap={2} rowGap={1} mt={1}>
                <Processes {...processInfo[0]} />
                {/* <Divider orientation="vertical" variant="middle" flexItem ></Divider> */}
                <Processes {...processInfo[1]} />
                {/* <Divider orientation="vertical"  variant="middle" flexItem ></Divider> */}
                <Processes {...processInfo[2]} />
              </Stack>
            </Stack>
          </Card>
          <Card
            className=" justify-content-start align-content-end text-start"
            style={{ boxShadow: "none" }}
          >
            <Stack sx={{ p: 2, pb: 0 }}>
              <Typography variant="h6">Edit Samples</Typography>
              <Typography variant="subtitle1">
                Edit nanopore reads by running Fastp, Porechop, and Medaka.
              </Typography>
            </Stack>

            <Stack sx={{ px: { sm: 0, md: 2 } }}>
              <NanoEditDataGrid />
            </Stack>
          </Card>
        </Stack>

        {seqs.length !== 0 && (
          <Card
            className=" justify-content-start align-content-end text-start"
            style={{ boxShadow: "none" }}
          >
            <Card.Header>
              <div className="h5">Consensus Sequences</div>
              <NanoConsensusGrid />
              {/* <Box mt={3}>
                <ToggleButtonGroup
                  value={toggle}
                  exclusive
                  onChange={handleToggleChange}
                  size="small"
                  sx={{ flexWrap: "wrap" }}
                >
                  {seqs
                    ?.filter((seqs) => seqs.is_reference === false)
                    .map((set, index) => {
                      return (
                        <ToggleButton
                          sx={{ textTransform: "none" }}
                          key={set.file_id}
                          value={set.file_id}
                        >
                          {set.display_name}
                        </ToggleButton>
                        // <Chip clickable variant='outlined' sx={{mr:.5, color:blue, border:`2px solid ${blue}`}} key={set.file_id
                        //     } value={set.file_id} label={set.display_name} onClick={()=>(setIndex(index))} icon={<InfoOutlined color={blue}/>}>

                        // </Chip>
                      );
                    })}
                </ToggleButtonGroup>
              </Box> */}
            </Card.Header>
            <Collapse
              in={false}
              timeout={800}
              easing={{ enter: "800", exit: "800" }}
            >
              <Box minHeight={"25vh"}>
                <SequenceView index={index} />
              </Box>
            </Collapse>
          </Card>
        )}
        {/* <Drawer open={open} onClose={toggleDrawer(false)} anchor="bottom">
                <Box display={'flex'}>
                    
                    View sequence
                    <Box>
                     {projectData?.project?.sequences?.find((set)=>(set.file_id===selected))}
                     </Box>
                </Box>
            </Drawer> */}
      </Stack>
    </ThemeProvider>
  );
}
