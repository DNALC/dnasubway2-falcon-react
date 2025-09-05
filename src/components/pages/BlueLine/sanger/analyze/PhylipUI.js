import {
  Box,
  Button,
  ButtonGroup,
  FormControl,
  FormControlLabel,
  FormLabel,
  Menu,
  MenuItem,
  Stack,
  styled,
  SvgIcon,
  Switch,
  ToggleButton,
  Tooltip,
  Typography,
} from "@mui/material";
//import { Alert, FormControl, FormHelperText, InputLabel, Typography } from "@mui/material";
import React, { useRef, useEffect, useState } from "react";
//import { useLayoutEffect } from "react";
//import { phylotree } from 'phylotree';
import { blue, darkBlue, offWhite } from "../../components/Colors";
import "../../../../../../node_modules/phylotree/dist/phylotree.css";
import Select from "react-select";
import SelectLabel from "../../components/SelectLabel";
import { OpenInNew, SaveAlt, ZoomIn } from "@mui/icons-material";
//import { InfoOutlined } from "@mui/icons-material";
import InfoAlert from "../../components/InfoAlert";
import {
  usePhylipMLMutation,
  usePhylipNJMutation,
} from "features/api/blueSlice.ts";
import { Link as RouterLink } from "react-router-dom";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { ReactComponent as DragIcon } from "../../components/Icons/drag-pan.svg";
import { useAppDispatch } from "app/hooks.ts";
import { selection, zoom, zoomIdentity } from "d3";
import { Icon } from "components/pages/Icons";
import {
  api,
  selectProjectId,
  selectIsProjectOwner,
} from "features/api/apiSlice.ts";

function summarizeNewickForScreenReader(newickStr, type) {
  let connectionCounter = 0;

  function parseNewick(str) {
    let index = 0;

    function parseNode() {
      let node = {};
      if (str[index] === "(") {
        index++; // skip '('
        node.children = [];
        while (true) {
          node.children.push(parseNode());
          if (str[index] === ",") {
            index++;
          } else if (str[index] === ")") {
            index++;
            break;
          }
        }
      }

      // parse name
      let name = "";
      while (index < str.length && ![":", ",", ")", ";"].includes(str[index])) {
        name += str[index++];
      }
      if (name) node.name = name;

      // parse branch length
      if (str[index] === ":") {
        index++;
        let len = "";
        while (index < str.length && "0123456789.eE-+".includes(str[index])) {
          len += str[index++];
        }
        node.branchLength = parseFloat(len);
      }

      return node;
    }

    return parseNode();
  }

  const summaries = [];
  const connectionNames = new WeakMap();

  function traverse(node) {
    if (node.name && node.branchLength !== undefined) {
      summaries.push(
        `The leaf ${node.name} has a ${
          type === "ml" ? "branch distance" : "bootstrap value"
        } of ${node.branchLength}.`
      );
    }

    if (node.children && node.children.length > 0) {
      const childLabels = node.children.map((child) => traverse(child));

      const label = `Connection ${String.fromCharCode(
        65 + connectionCounter++
      )}`;
      connectionNames.set(node, label);

      if (node.branchLength !== undefined) {
        summaries.push(
          `There is a connection from ${childLabels.join(" to ")} which has a ${
            type === "ml" ? "branch distance" : "bootstrap value"
          } of ${node.branchLength}. This will be ${label}.`
        );
      } else {
        summaries.push(`${childLabels.join(" and ")} form a connection.`);
      }

      return label;
    }

    return `leaf ${node.name}`;
  }

  const tree = parseNewick(newickStr);
  traverse(tree);
  return summaries;
}

function attachAriaSummaryToSVG(svgElement, narrationArray) {
  // Remove old title/desc if any
  svgElement.querySelectorAll("title, desc").forEach((el) => el.remove());

  // Create <title> and <desc> elements
  const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
  title.textContent = "Phylogenetic Tree";

  const desc = document.createElementNS("http://www.w3.org/2000/svg", "desc");
  desc.textContent = narrationArray.join("\n"); // Combine all into one long string

  // Set ARIA attributes
  svgElement.setAttribute("tabindex", "0");
  svgElement.setAttribute("role", "application");
  svgElement.setAttribute("aria-labelledby", "tree-title tree-desc");
  title.setAttribute("id", "tree-title");
  desc.setAttribute("id", "tree-desc");

  // Prepend to SVG
  svgElement.prepend(desc);
  svgElement.prepend(title);
  const simulateMouseEvent = (type, deltaX = 0, deltaY = 0, deltaZ = 0) => {
    const evt = new WheelEvent(type, {
      bubbles: true,
      cancelable: true,
      deltaX,
      deltaY,
      deltaZ,
    });
    svgElement.dispatchEvent(evt);
  };

  svgElement.addEventListener("keydown", (e) => {
    if (document.activeElement !== svgElement) return;

    const zoomAmount = 100;

    switch (e.key) {
      case "+":
      case "=": // For '+' without shift
        simulateMouseEvent("wheel", 0, -zoomAmount);
        e.preventDefault();
        break;
      case "-":
        simulateMouseEvent("wheel", 0, zoomAmount);
        e.preventDefault();
        break;
    }
  });
}

const CustomToggle = styled(ToggleButton)(({ theme }) => ({
  color: blue,
  border: `solid 1px ${blue}`,
  "&.Mui-selected, &.Mui-selected:hover": {
    backgroundColor: blue,
    color: offWhite,
  },
}));
const CustomSwitch = styled(Switch)(({ theme }) => ({
  padding: 8,

  "& .MuiSwitch-track": {
    borderRadius: 22 / 2,
    "&::before, &::after": {
      content: '""',
      position: "absolute",
      top: "50%",
      transform: "translateY(-50%)",
      width: 14,
      height: 14,
    },
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "none",
    width: 14,
    height: 14,
    margin: 3,
  },
}));

/**
 * Renders an interactive phylogenetic tree visualization using the TidyTree library.
 * Provides options to toggle branch distances, enable/disable interactive zoom, and download the tree in SVG, PNG, or Newick formats.
 * Also allows opening the tree in the external TidyTree web app.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {string} props.newick - The Newick string representing the phylogenetic tree.
 * @param {number} props.totalSequences - The total number of sequences in the tree (used to set tree height).
 * @param {string} props.sampleRoot - The current outgroup or root sample name.
 * @param {string|number} props.phylipId - The unique identifier for the Phylip analysis (used for external links).
 * @param {function} props.setLoading - Callback to set the loading state during tree rendering.
 * @param {string} props.type - The type of tree (e.g., "nj" for neighbor-joining).
 *
 * @returns {JSX.Element|null} The rendered TidyTree chart UI, or null if no Newick data is provided.
 */
const TidyTreeChart = (props) => {
  const { newick, totalSequences, sampleRoot, phylipId, setLoading, type } =
    props;
  const [vw, setVw] = useState(
    Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0)
  );
  const [zoomState, setZoomState] = useState(false);
  const [branchDistance, setBranchDistance] = useState(false);
  // Update vw when window is resized
  useEffect(() => {
    const handleResize = () => {
      setVw(
        Math.max(
          document.documentElement.clientWidth || 0,
          window.innerWidth || 0
        )
      );
    };

    window.addEventListener("resize", handleResize);

    // Cleanup listener on unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const treeContainerRef = useRef(null);

  /*const getRootNode = (node, rootName) => {
    let nodeData = node.__data__ ? node.__data__.data : node;
       
    if (nodeData.children.length === 0) {
      /*if (nodeData.id === rootName) {
        console.log(nodeData);
      }*/
  /*return nodeData.id === rootName;
    } else {
      return nodeData.children.every(getRootNode);
    }
  }*/

  useEffect(() => {
    let tidyTreeInstance = null;
    let tree = null;
    const observers = [];
    function stripTouchActionFromTree() {
      const svgs = window.d3?.selectAll(".phylip-tree > svg")?.nodes?.() || [];

      svgs.forEach((svg) => {
        const observer = new MutationObserver(() => {
          if (svg.style?.touchAction === "none") {
            svg.style.touchAction = "";
          }
        });

        observer.observe(svg, {
          attributes: true,
          attributeFilter: ["style"],
        });

        if (svg.style?.touchAction === "none") {
          svg.style.touchAction = "";
        }

        observers.push(observer);
      });
    }

    if (window.TidyTree && treeContainerRef.current) {
      setLoading(true);
      window.d3.select(treeContainerRef.current).selectAll("*");
      {
        !zoomState &&
          window.d3
            .selectAll(".phylip-tree > svg")
            .call(window.d3.zoom().filter(() => zoomState));
      }
      try {
        if (newick) {
          // window.d3.select(treeContainerRef.current).selectAll('*').remove();
          tree = new window.TidyTree(newick, {
            parent: treeContainerRef.current,
            leafLabels: true,
            branchDistances: branchDistance,
            layout: vw > 550 ? "horizontal" : "vertical",
            mode: "square",
            ruler: false,
            type: "weighted",
            hStretch: 0.8,
            animation: 0,
          });
          stripTouchActionFromTree();
          tidyTreeInstance = treeContainerRef.current;
          const narration = summarizeNewickForScreenReader(newick, type);
          attachAriaSummaryToSVG(tidyTreeInstance.firstElementChild, narration);
          {
            !zoomState &&
              window.d3
                .selectAll(".phylip-tree > svg")
                .call(window.d3.zoom().filter(() => zoomState));
          }

          if (sampleRoot) {
            //const nodeList = tidyTreeInstance.getNodeGUIDs(true, (node) => getRootNode(node, sampleRoot));
            /*console.log("NodeGUIDs");
              console.log(sampleRoot);
              console.log(nodeList);*/
            //tidyTreeInstance.setColorOptions({ nodeColorMode: "list", branchColorMode: "monophyletic", nodeList: nodeList, defaultNodeColor: "#4682B4", defaultBranchColor: "#cccccc", highlightColor: "#feb640" });
          }
        } else {
          console.error("Newick data is missing or invalid.");
        }
      } catch (error) {
        console.error("Error initializing TidyTree:", error);
      } finally {
        setLoading(false);
      }
    }
    // Cleanup function to remove TidyTree on unmount
    return () => {
      observers.forEach((observer) => observer.disconnect());
      if (tidyTreeInstance) {
        window.d3.select(tidyTreeInstance).selectAll("*").interrupt();

        //treeContainerRef.current.innerHTML = ''; // Remove the tree from the container
        tidyTreeInstance.textContent = ""; // Clean up any instance
      }
    };
  }, [newick, vw, type, sampleRoot, zoomState, branchDistance]);

  const cloneSVGToBlobURL = () => {
    const svgElement = treeContainerRef.current.firstElementChild;
    if (!svgElement) return;

    // Clone the SVG
    const clone = svgElement.cloneNode(true);

    // Ensure width/height/viewBox are set for full rendering
    const bbox = svgElement.getBBox();
    clone.setAttribute("width", "100%");
    clone.setAttribute("height", bbox.height);
    clone.setAttribute(
      "viewBox",
      `${bbox.x} ${bbox.y} ${bbox.width} ${bbox.height}`
    );
    // Serialize the SVG to a string
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(clone);
    // Add XML namespace if missing
    const svgWithNamespace = svgString.includes("xmlns")
      ? svgString
      : svgString.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');

    // Create a Blob from the SVG string
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    return url;
  };

  const downloadSVG = () => {
    const blobURL = cloneSVGToBlobURL();
    if (!blobURL) return;

    // Create a temporary download link
    const link = document.createElement("a");
    link.href = blobURL;
    link.download = "tree.svg";

    // Trigger the download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobURL);
  };

  const downloadPNG = () => {
    const scale = 1;
    const blobURL = cloneSVGToBlobURL();
    if (!blobURL) return;

    const svgElement = treeContainerRef.current.firstElementChild;

    // Get the bounding box of the SVG
    const width =
      svgElement.clientWidth || svgElement.getBoundingClientRect().width;
    const height =
      svgElement.clientHeight || svgElement.getBoundingClientRect().height;
    if (!width || !height) {
      console.error("SVG element must have defined dimensions (width/height)!");
      return;
    }

    // Create an image and a blob
    const img = new Image();

    img.onload = function () {
      // Create a canvas element
      const canvas = document.createElement("canvas");
      canvas.width = width * scale; // Scale up for better resolution
      canvas.height = height * scale;
      const context = canvas.getContext("2d");

      // Fill with white background
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);

      // Scale the context to ensure high resolution
      context.scale(scale, scale);

      // Draw the SVG onto the canvas
      context.drawImage(img, 0, 0, width, height);

      // Export the canvas content as a PNG
      const pngDataUrl = canvas.toDataURL("image/png");

      // Trigger the download
      const link = document.createElement("a");
      link.href = pngDataUrl;
      link.download = "tree.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up the object URL
      URL.revokeObjectURL(blobURL);
    };

    // Handle errors
    img.onerror = function () {
      console.error("Error loading SVG as image.");
      URL.revokeObjectURL(blobURL);
    };

    // Set the image source to the SVG Blob
    img.src = blobURL;
  };

  const downloadNewick = () => {
    const blob = new Blob([newick], { type: "text/x-nh;charset=utf-8" });
    const nwkObjectUrl = URL.createObjectURL(blob);

    // Trigger the download
    const link = document.createElement("a");
    link.href = nwkObjectUrl;
    link.download = "tree.nwk";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Clean up the object URL
    URL.revokeObjectURL(nwkObjectUrl);
  };
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };
  if (!newick) {
    return "";
  }
  return (
    <div>
      <Stack direction={"column"} justifyContent={"space-between"} gap={1}>
        <SelectLabel>Current outgroup: {sampleRoot}</SelectLabel>
        <Stack
          direction={"row"}
          gap={2}
          flexWrap={"wrap"}
          sx={{ justifyContent: "space-between" }}
        >
          <Stack
            direction={"row"}
            gap={2}
            sx={{ justifyContent: "space-between" }}
          >
            <FormControl>
              <FormLabel component="legend"> Tree Options</FormLabel>

              <FormControlLabel
                sx={{ m: 0 }}
                label={
                  <Typography
                    color="textPrimary"
                    variant="body2"
                    fontWeight={500}
                  >
                    {type === "nj" ? "Bootstrap Value" : "Branch Distance"}
                  </Typography>
                }
                control={
                  <CustomSwitch
                    checked={branchDistance}
                    onChange={() => setBranchDistance((prev) => !prev)}
                  />
                }
              />
              <FormControlLabel
                sx={{ m: 0 }}
                label={
                  <Typography
                    color="textPrimary"
                    variant="body2"
                    fontWeight={500}
                  >
                    Interactive Tree
                  </Typography>
                }
                control={
                  <CustomSwitch
                    checked={zoomState}
                    onChange={() => setZoomState((prev) => !prev)}
                  />
                }
              />
            </FormControl>
            {/* <Box>

            <Tooltip title='Enable/Disable tree interactions'>
              <CustomToggle
              value='zoom'
              size='small'
              selected={zoomState}
              onChange={()=>setZoomState((prevZoom)=>!prevZoom)}
          
              >
                <SvgIcon  component={DragIcon} inheritViewBox>
                  
                </SvgIcon>
                
              </CustomToggle>
          </Tooltip>
        </Box> */}
          </Stack>
          <Stack direction={"row"} gap={2}>
            <Box>
              <Button
                id="download-button"
                variant="outlined"
                size="small"
                aria-controls={open ? "download-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={open ? "true" : undefined}
                onClick={handleOpenMenu}
                startIcon={<SaveAlt />}
                sx={{ textWrap: "nowrap" }}
              >
                Download File
              </Button>
            </Box>
            <Menu
              id="download-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleCloseMenu}
              MenuListProps={{
                "aria-labelledby": "download-button",
              }}
            >
              <MenuItem onClick={downloadSVG}>SVG</MenuItem>
              <MenuItem onClick={downloadPNG}>PNG</MenuItem>
              <MenuItem onClick={downloadNewick}>Newick</MenuItem>
            </Menu>

            <Box>
              <Button
                size="small"
                variant="outlined"
                startIcon={<OpenInNew />}
                component={RouterLink}
                to={`https://cdcgov.github.io/TidyTree/app/?file=${encodeURIComponent(
                  `${document.location.origin}/backend/phylip/${phylipId}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ textWrap: "nowrap" }}
              >
                Open TidyTree
              </Button>
            </Box>
          </Stack>
        </Stack>
      </Stack>

      <div
        ref={treeContainerRef}
        className="phylip-tree"
        style={{
          height: `${totalSequences * 75}px`,
          cursor: zoomState ? "move" : "default",
        }}
      ></div>
      {/* <Button onClick={downloadSVG}>Download SVG</Button>
      <Button onClick={downloadPNG}>Download PNG</Button>
      <Button onClick={downloadNewick}>Download Newick</Button> */}
    </div>
  );
};

/**
 * PhylipUI is a React component for running and visualizing PHYLIP phylogenetic analyses (NJ and ML trees)
 * on MUSCLE-aligned sequence data. It dynamically loads D3.js and TidyTree libraries for tree visualization,
 * manages job submission and polling for PHYLIP analyses, and allows users to select outgroups for each method.
 *
 * Features:
 * - Loads external scripts for tree visualization (D3.js, TidyTree) only when needed.
 * - Handles PHYLIP NJ (Neighbor-Joining) and ML (Maximum Likelihood) job submission and status polling.
 * - Allows users to select outgroups for each analysis via dropdown menus.
 * - Displays loading indicators and disables actions while jobs are running or scripts are loading.
 * - Renders phylogenetic trees using the TidyTreeChart component once results are available.
 *
 * @component
 * @returns {JSX.Element} The rendered PHYLIP UI for analysis and visualization.
 */
export default function PhylipUI() {
  const [scriptsLoaded, setScriptsLoaded] = useState(false);
  const [mlLoading, setMlLoading] = useState(false);
  const [njLoading, setNjLoading] = useState(false);
  const { data, refetch } = api.endpoints.getProject.useQuery();
  const analysis = data?.analysis;
  const pid = selectProjectId();
  const isProjectOwner = selectIsProjectOwner();

  useEffect(() => {
    const loadScripts = async () => {
      // Check if D3.js is already loaded
      if (!window.d3) {
        const d3Script = document.createElement("script");
        d3Script.src = "https://d3js.org/d3.v5.min.js";
        d3Script.id = "d3script";

        d3Script.onerror = () => {
          console.error("Error loading D3.js script.");
        };

        document.body.appendChild(d3Script);
        await new Promise((resolve) => {
          d3Script.onload = () => {
            resolve();
          };
        });
      }

      // Check if TidyTree is already loaded
      if (!window.TidyTree) {
        const tidytreeScript = document.createElement("script");
        tidytreeScript.src =
          "https://unpkg.com/tidytree@0.7.0/dist/tidytree.min.js";
        tidytreeScript.id = "tidytreescript";

        tidytreeScript.onerror = () => {
          console.error("Error loading TidyTree script.");
        };

        document.body.appendChild(tidytreeScript);
        await new Promise((resolve) => {
          tidytreeScript.onload = () => {
            resolve();
          };
        });
      }

      setScriptsLoaded(true); // Mark scripts as loaded
    };

    loadScripts();

    return () => {
      // Cleanup: Remove scripts if necessary
      const d3ScriptElement = document.getElementById("d3script");
      const tidytreeScriptElement = document.getElementById("tidytreescript");
      if (d3ScriptElement) document.body.removeChild(d3ScriptElement);
      if (tidytreeScriptElement)
        document.body.removeChild(tidytreeScriptElement);
    };
  }, []);
  //const NJTreeContainer = useRef(null);
  //const MLTreeContainer = useRef(null);

  const muscleData = analysis?.muscleData;
  const phylipNJJob = analysis?.phylipNjJob;
  const phylipNJData = analysis?.phylipNjData;
  const phylipNJOutgroup = analysis?.phylipNjOutgroup;
  const phylipMLJob = analysis?.phylipMlJob;
  const phylipMLData = analysis?.phylipMlData;
  const phylipMLOutgroup = analysis?.phylipMlOutgroup;

  /*useLayoutEffect(() => {
        if (phylipNJData && NJTreeContainer.current) {
            const NJTree = new phylotree(phylipNJData.replaceAll("):", ")"));

            // Render the tree in the container
            NJTree.render({
                container: "#NJTreeContainer",
                'internal-names': true,
                'show-scale': true,
                'left-right-spacing': 'fit-to-size',
                'top-bottom-spacing': 'fit-to-size',
            });
            document.querySelector("#NJTreeContainer").innerText = "";
            document.querySelector("#NJTreeContainer").append(NJTree.display.show());
        }
        if (phylipMLData && MLTreeContainer.current) {
            const MLTree = new phylotree(phylipMLData.replaceAll("):", ")"));

            // Render the tree in the container
            MLTree.render({
                container: "#MLTreeContainer",
                'internal-names': true,
                'show-scale': true,
                'left-right-spacing': 'fit-to-size',
                'top-bottom-spacing': 'fit-to-size',
            });
            document.querySelector("#MLTreeContainer").innerText = "";
            document.querySelector("#MLTreeContainer").append(MLTree.display.show());
        }
  }, [phylipNJData, phylipMLData]);*/
  const [sequenceNameNJ, setSequenceNameNJ] = React.useState(phylipNJOutgroup);
  const [sequenceNameML, setSequenceNameML] = React.useState(phylipMLOutgroup);
  const phylipOptions = Object.keys(analysis?.muscleData?.sequences || {}).map(
    (item) => ({
      value: item,
      label: item,
    })
  );
  const handleChangeNJ = (selected) => {
    setSequenceNameNJ(selected.value);
  };
  const handleChangeML = (selected) => {
    setSequenceNameML(selected.value);
  };

  const [phylipNJ, { ...NJother }] = usePhylipNJMutation();
  const [phylipML, { ...MLother }] = usePhylipMLMutation();
  // Poll PHYLIP NJ status if job is running but data not yet available
  useEffect(() => {
    if (phylipNJJob && !phylipNJData) {
      const interval = setInterval(() => {
        refetch();
      }, 2000); // poll every 2 seconds

      return () => clearInterval(interval);
    }
  }, [phylipNJJob, phylipNJData]);

  // Poll PHYLIP ML status if job is running but data not yet available
  useEffect(() => {
    if (phylipMLJob && !phylipMLData) {
      const interval = setInterval(() => {
        refetch();
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [phylipMLJob, phylipMLData]);

  return (
    <Stack>
      <InfoAlert>
        MUSCLE alignment must be completed in order to run PHYLIP
      </InfoAlert>

      <Stack direction={"row"} gap={2} pt={1}></Stack>
      {muscleData && (
        <Stack direction={"column"} mt={1}>
          <Stack width="100%">
            <div className="h5 py-2">PHYLIP ML</div>

            {isProjectOwner && (
              <SelectLabel children={"Select ML outgroup"}></SelectLabel>
            )}
            {isProjectOwner && (
              <Stack direction={"row"} width={"100%"}>
                <Select
                  styles={{
                    container: (base) => ({
                      ...base,
                      fontFamily: "poppins",
                      width: "100%",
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
                  name="phylip ml"
                  options={phylipOptions}
                  onChange={handleChangeML}
                ></Select>
                <ButtonTooltip
                  onClick={() =>
                    phylipML({
                      pid: pid,
                      muscle_data_id: muscleData.id,
                      outgroup: sequenceNameML,
                    })
                  }
                  loading={
                    mlLoading ||
                    !scriptsLoaded ||
                    (phylipMLJob && !phylipMLData)
                      ? true
                      : false
                  }
                  buttonProps={{
                    sx: { mx: 2, minWidth: "85px" },
                  }}
                >
                  Submit
                </ButtonTooltip>
              </Stack>
            )}
            {/* </FormControl> */}
            {scriptsLoaded && (
              <TidyTreeChart
                newick={phylipMLData}
                type="ml"
                totalSequences={Object.keys(muscleData?.sequences)?.length}
                sampleRoot={phylipMLOutgroup}
                setLoading={setMlLoading}
                phylipId={`ml/${analysis?.phylipMlId}/`}
              />
            )}
          </Stack>

          <Stack width={"100%"}>
            <div className="h5 py-2">PHYLIP NJ</div>
            {/* <FormControl fullWidth> */}{" "}
            {isProjectOwner && (
              <Stack>
                <SelectLabel children={"Select NJ outgroup"}></SelectLabel>
                <Stack direction={"row"} width={"100%"}>
                  {/* <InputLabel id='select-sequence-phylip-nj-label'>Select Outgroup</InputLabel> */}
                  {/* <Select
           fullWidth
           labelId='select-sequence-phylip-nj-label'
           id='select-sequence-phylip-nj'
           value={sequenceNameNJ}
           onChange={handleChangeNJ}
           label='Select Outgroup'
        >
            {Object.keys(projectData?.project?.muscle_data?.sequences)?.map((outgroup)=>(
                <MenuItem key={outgroup} value={outgroup}>
                    {outgroup}
                </MenuItem>
            ))}
        </Select> */}

                  <Select
                    styles={{
                      container: (base) => ({
                        ...base,
                        fontFamily: "poppins",
                        width: "100%",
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
                    name="phylip nj"
                    options={phylipOptions}
                    onChange={handleChangeNJ}
                  ></Select>

                  <ButtonTooltip
                    loading={
                      njLoading ||
                      !scriptsLoaded ||
                      (phylipNJJob && !phylipNJData)
                    }
                    onClick={() =>
                      phylipNJ({
                        pid: pid,
                        muscle_data_id: muscleData.id,
                        outgroup: sequenceNameNJ,
                      })
                    }
                    buttonProps={{
                      sx: { mx: 2, minWidth: "85px" },
                    }}
                  >
                    Submit
                  </ButtonTooltip>
                </Stack>
              </Stack>
            )}
            {scriptsLoaded && (
              <Stack pt={2}>
                <Box>
                  <TidyTreeChart
                    newick={phylipNJData}
                    totalSequences={Object.keys(muscleData?.sequences)?.length}
                    type="nj"
                    sampleRoot={phylipNJOutgroup}
                    setLoading={setNjLoading}
                    phylipId={`nj/${analysis?.phylipNjId}/`}
                  />
                </Box>
              </Stack>
            )}
          </Stack>
        </Stack>
      )}
    </Stack>
  );
}
