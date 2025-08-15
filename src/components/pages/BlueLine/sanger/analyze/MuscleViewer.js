import React, { useRef, useState } from "react";
import "./muscle.css";
import { Table } from "react-bootstrap";
import {
  Box,
  Button,
  IconButton,
  Grid,
  SvgIcon,
  Typography,
  Tooltip,
  Stack,
  Collapse,
} from "@mui/material";
//import AddIcon from '@mui/icons-material/Add';  // Import Add icon for +
//import RemoveIcon from '@mui/icons-material/Remove';  // Import Remove icon for -
import ContentCutIcon from "@mui/icons-material/ContentCut";
import { SaveAlt } from "@mui/icons-material";
//import UndoIcon from '@mui/icons-material/Undo';
import { blue } from "../../components/Colors";
//import { TableChart, TableChartOutlined, Undo } from '@mui/icons-material';
import {
  KeyboardArrowLeft,
  KeyboardArrowRight,
  Undo,
  ZoomIn,
  ZoomOut,
} from "@mui/icons-material";
import { Icon } from "components/pages/Icons";
import {
  useTrimMuscleMutation,
  useUndoMuscleTrimMutation,
} from "features/api/blueSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import html2canvas from "html2canvas";

function DNAIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 36 24" sx={{ width: 36, height: 24 }}>
      {/* Black Bars */}
      <rect x="2" y="2" width="2" height="20" />
      {/* White space */}
      {/* Red Bars */}
      <rect x="6" y="2" width="4" height="20" />
      {/* White space */}
      {/* Blue Bars */}
      <rect x="12" y="2" width="3" height="20" />
      {/* White space */}
      {/* Green Bars */}
      <rect x="16" y="2" width="2" height="20" />
      {/* White space */}
      {/* Black Bars */}
      <rect x="18" y="2" width="2" height="20" />
      {/* White space */}
      {/* Red Bars */}
      <rect x="22" y="2" width="2" height="20" />
      {/* White space */}
      {/* Blue Bars */}
      <rect x="26" y="2" width="2" height="20" />
      {/* White space */}
      {/* Green Bars */}
      <rect x="30" y="2" width="4" height="20" />
      {/* White space */}
      {/* Black Bars */}
    </SvgIcon>
  );
}

function DNASequenceIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 36 24" sx={{ width: 36, height: 24 }}>
      <text x="0" y="15" fontSize="12" fontWeight={600} fontFamily="Arial">
        A
      </text>{" "}
      {/* A in green */}
      <text x="9" y="15" fontSize="12" fontWeight={600} fontFamily="Arial">
        T
      </text>{" "}
      {/* T in red */}
      <text x="18" y="15" fontSize="12" fontWeight={600} fontFamily="Arial">
        C
      </text>{" "}
      {/* C in blue */}
      <text x="27" y="15" fontSize="12" fontWeight={600} fontFamily="Arial">
        G
      </text>{" "}
      {/* G in black */}
    </SvgIcon>
  );
}

export default function MuscleViewer(props) {
  const { data, job } = props;

  // State for bar width
  const [barWidth, setBarWidth] = useState(1);
  const [removeBg, setRemoveBg] = useState(false);

  const [trimStart, setTrimStart] = useState(
    data.left_trim ? data.left_trim : -1
  );
  const [trimEnd, setTrimEnd] = useState(
    data.right_trim ? data.right_trim : -1
  );
  // Function to handle the + button click
  const increaseBarWidth = () => {
    if (barWidth === 12) {
      setRemoveBg(true); // remove background color when width is 12px
    } else {
      setBarWidth((prevWidth) => Math.min(prevWidth * 2, 12)); // Double the width up to 12px
    }
  };

  const decreaseBarWidth = () => {
    if (barWidth === 1) {
      return; // Don't reduce the width below 1px
    }
    if (!removeBg) {
      setBarWidth((prevWidth) => Math.max(prevWidth / 2, 1)); // Halve the width down to 1px
    }

    // Restore background color if the width is less than 12px
    if (barWidth <= 12) {
      setRemoveBg(false);
    }
  };

  const minimizeBarWidth = () => {
    if (barWidth === 1) {
      return; // Don't reduce the width below 1px
    }
    setBarWidth(1);
    setRemoveBg(false);
  };
  const maximizeBarWidth = () => {
    setBarWidth(12);
    setRemoveBg(true);
  };
  const dispatch = useAppDispatch();
  const [trimMuscleSave, { ...trimOther }] = useTrimMuscleMutation();
  const [undoTrim, { ...undoOther }] = useUndoMuscleTrimMutation();
  const sequenceData = data?.sequences;
  const trimMuscle = async () => {
    let firstIndex = -1;
    let lastIndex = -1;
    const keys = Object.keys(sequenceData);
    const length = sequenceData[keys[0]].length;
    if (trimStart === -1 && trimEnd === -1) {
      for (let i = 0; i < length; i++) {
        if (keys.every((key) => sequenceData[key][i] !== "-")) {
          if (firstIndex === -1) firstIndex = i; // Set firstIndex
          lastIndex = i; // Update lastIndex
        }
      }
      if (firstIndex > -1) {
        setTrimStart(firstIndex);
      }
      if (lastIndex > -1) {
        setTrimEnd(length - lastIndex - 1);
      }
    } else {
      setTrimStart(-1);
      setTrimEnd(-1);
    }
    let resp;
    if (firstIndex > 0 || lastIndex > 0) {
      try {
        resp = await trimMuscleSave({
          left_trim: firstIndex,
          right_trim: length - lastIndex - 1,
          muscle_data_id: data.id,
        });
        dispatch(showSnackbar("MUSCLE successfully trimmed."));
      } catch (err) {
        dispatch(showSnackbar("Failed: An error occurred.", "error"));
      }
    } else {
      try {
        resp = await undoTrim({ muscle_data_id: data.id });
        dispatch(showSnackbar("MUSCLE trim has been undone."));
      } catch (err) {
        dispatch(showSnackbar("Failed: An error occurred.", "error"));
      }
    }
  };

  function adjustSequenceReads(sequenceReads, trimStart, trimEnd) {
    return sequenceReads.map((read) => {
      const start = trimStart > -1 ? trimStart : 0;
      const end = trimEnd > -1 ? read.length - trimEnd : read.length;
      return read.slice(start, end);
    });
  }
  const scrollRef = useRef(null);
  const sequenceNames = Object.keys(sequenceData);
  const sequenceReads = adjustSequenceReads(
    Object.values(sequenceData),
    trimStart,
    trimEnd
  );
  const conservations = data?.conservations.slice();
  const variations = data?.variations.slice();
  const consensus = data?.consensus.split("");
  const start = trimStart > -1 ? trimStart : 0;
  const end = trimEnd > -1 ? consensus?.length - trimEnd : consensus?.length;
  if (trimStart > -1 || trimEnd > -1) {
    consensus?.splice(end);
    consensus?.splice(0, start);
    conservations?.splice(end);
    conservations?.splice(0, start);
    variations?.splice(end);
    variations?.splice(0, start);
  }
  const similarity = data?.similarity;
  const disabledStyles = {
    border: "1px solid grey",
    color: "grey",
    borderRadius: 1,
  };
  const enabledStyles = {
    border: `1px solid ${blue}`,
    color: blue,
    borderRadius: 1,
    "&:hover": { backgroundColor: blue, color: "white" },
  };
  const activeStyles = {
    backgroundColor: blue,
    color: "white",
    borderRadius: 1,
    border: `1px solid ${blue}`,
    "&:hover": { backgroundColor: blue, color: "white" },
  };
  const [collapsed, setCollapsed] = useState(false);
  const handleCollapse = () => {
    setCollapsed((prev) => !prev);
  };
  if (trimStart === -1 && trimEnd === -1) {
    //let trimIcon=<ContentCutIcon />
  }
  if (trimStart !== -1 || trimEnd !== -1) {
    //let trimIcon=<UndoIcon />
  }

  if (job && !data) {
    return "";
  } else if (!data) {
    return "";
  }
  function joinWithAnd(arr) {
    if (arr.length === 1) return arr[0];
    if (arr.length === 2) return `${arr[0]} and ${arr[1]}`;
    return `${arr.slice(0, -1).join(", ")}, and ${arr[arr.length - 1]}`;
  }

  function describeSeqValue(seqValue, names, conservation) {
    const count = names.length;
    const joined = joinWithAnd(names);
    switch (seqValue) {
      case "":
        return null;
      case "-":
        return `No read${count === 1 ? "" : "s"} for ${joined}`;
      default:
        return `${joined} ${count === 1 ? "is" : "are"} ${seqValue}`;
    }
  }
  const positionDescriptions = consensus.map((consensusLetter, i) => {
    const seqValues = {};

    for (let j = 0; j < sequenceReads.length; j++) {
      const base = sequenceReads[j][i];
      (seqValues[base] ??= []).push(sequenceNames[j]);
    }

    const parts = [];
    for (const seqValue of ["", "-", "A", "C", "T", "G", "N"]) {
      const names = seqValues[seqValue];
      if (!names) continue;
      const desc = describeSeqValue(seqValue, names, conservations[i]);
      if (desc) parts.push(desc);
    }

    return parts.length > 0 ? parts.join("; ") + "." : "";
  });

  const handleCapture = () => {
    const element = document.querySelector("#muscle-viewer");
    if (element) {
      html2canvas(element, { scale: 2 }).then((canvas) => {
        const dataUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = "alignment.png";
        link.click();
      });
    }
  };

  return (
    <Box display={"inline-block"} className="w-100">
      <Stack direction="row" gap={1} sx={{ justifyContent: "end" }}>
        <Tooltip title="Min. Zoom">
          <IconButton
            onClick={minimizeBarWidth}
            color="primary"
            aria-label="Minimum Zoom"
            sx={barWidth === 1 ? { ...activeStyles } : { ...enabledStyles }}
            size="small"
          >
            <DNAIcon />
          </IconButton>
        </Tooltip>
        <IconButton
          onClick={decreaseBarWidth}
          disabled={barWidth === 1}
          color="primary"
          aria-label="decrease zoom"
          size="small"
          sx={barWidth === 1 ? { ...disabledStyles } : { ...enabledStyles }}
        >
          <ZoomOut />
        </IconButton>
        <IconButton
          onClick={increaseBarWidth}
          disabled={removeBg}
          color="primary"
          aria-label="increase zoom"
          size="small"
          sx={removeBg ? { ...disabledStyles } : { ...enabledStyles }}
        >
          <ZoomIn />
        </IconButton>
        <Tooltip title="Max. Zoom">
          <IconButton
            onClick={maximizeBarWidth}
            size="small"
            aria-label="Max. Zoom"
            sx={removeBg ? { ...activeStyles } : { ...enabledStyles }}
          >
            <DNASequenceIcon />
          </IconButton>
        </Tooltip>
      </Stack>
      <Stack direction="row" gap={1} sx={{ justifyContent: "end", mt: 2 }}>
        <Button
          id="download-button"
          variant="outlined"
          size="small"
          onClick={handleCapture}
          startIcon={<SaveAlt />}
          sx={{ textWrap: "nowrap" }}
        >
          Download Image
        </Button>
      </Stack>
      <Box className="muscle">
        <div
	  id="muscle-viewer"
          role="img"
          aria-label="MUSCLE Viewer"
          aria-describedby="muscleDesc"
          className="viewport"
        >
          <div id="labels" className="text-start" aria-hidden="true">
            <div className="labels row-m">&nbsp;</div>
            <div className="labels row-m">Sequence Conservation</div>
            <div className="labels row-m">Sequence Variation</div>
            <div className="labels row-m">Consensus</div>
            {sequenceNames.map((sequence, i) => (
              <div
                key={i}
                className="labels row-m"
                style={{ overflow: "hidden", textOverflow: "ellipsis" }}
              >
                {i + 1}. {sequence}
              </div>
            ))}
          </div>
          <Box
            id="alignment"
            overflow={"auto"}
            aria-hidden="true"
            tabIndex={0}
            ref={scrollRef}
          >
            <div className="row_1">
              <div className="row-m">
                {conservations.map((conservation, i) => (
                  <div
                    key={i}
                    className="bar"
                    title={`${conservation}%`}
                    style={{ width: `${barWidth}px` }}
                  >
                    {(i === 0 || (i + 1) % 100 === 0) && (
                      <div
                        style={{
                          position: "absolute",
                          color: "black",
                          top: "-21px",
                          backgroundColor: "white",
                          width: `${barWidth}px`,
                        }}
                      >
                        {i + 1}
                      </div>
                    )}
                    <div
                      className="hgram"
                      style={{
                        height: `${conservation}%`,
                        width: `${barWidth}px`,
                      }}
                    >
                      &nbsp;
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="row-m">
              {variations.map((variation, i) => (
                <div key={i} className="bar" style={{ width: `${barWidth}px` }}>
                  {variation.length === 0 && (
                    <div
                      className="hbar cons_cons"
                      style={{ width: `${barWidth}px` }}
                    >
                      &nbsp;
                    </div>
                  )}
                  {variation.length < 3 &&
                    variation.map((base, j) => (
                      <div
                        key={j}
                        aria-label={`${base}`}
                        className={`hbar ${
                          j === 0 ? "cons_hundred" : "cons_fifty"
                        } cons_${base}`}
                        style={{ width: `${barWidth}px` }}
                      >
                        &nbsp;
                      </div>
                    ))}
                  {variation.length === 3 &&
                    variation.map((base, j) => (
                      <div
                        key={j}
                        className={`hbar ${
                          j === 0
                            ? "cons_hundred"
                            : j === 1
                            ? "cons_sixtysix"
                            : "cons_thirtythree"
                        } cons_${base}`}
                        style={{ width: `${barWidth}px` }}
                      >
                        &nbsp;
                      </div>
                    ))}
                </div>
              ))}
            </div>
            <div className="row-m">
              {consensus.map((base, i) => (
                <div
                  key={i}
                  className={
                    removeBg ? `${base}` : `fingerprint_${base} ${base}`
                  }
                  style={{ width: `${barWidth}px` }}
                >
                  {base}
                </div>
              ))}
            </div>
            {sequenceReads.map((sequence, i) => (
              <div className="row-m" key={i}>
                {sequence.map((base, j) => (
                  <div
                    className={
                      base === "-"
                        ? removeBg
                          ? "dash"
                          : "fingerprint_dash dash"
                        : base === ""
                        ? removeBg
                          ? "no-base"
                          : "fingerprint_no-base no-base"
                        : removeBg
                        ? `${base}`
                        : `fingerprint_${base} ${base}`
                    }
                    style={{ width: `${barWidth}px` }}
                    key={j}
                  >
                    {base ? base : "."}
                  </div>
                ))}
              </div>
            ))}
          </Box>
          {/* <IconButton onClick={()=>scrollRef.current.scrollLeft -= 50}><KeyboardArrowLeft/></IconButton>
              
              <IconButton onClick={()=>scrollRef.current.scrollLeft += 50}><KeyboardArrowRight/></IconButton> */}
        </div>
        <table
          id="muscleDesc"
          style={{
            position: "absolute",
            display: "inline",
            width: "1px",
            height: "1px",
            margin: "-1px",
            padding: "0",
            border: "0",
            overflow: "hidden",
            clip: "rect(0, 0, 0, 0)",
            whiteSpace: "nowrap",
          }}
        >
          <thead>
            <tr>
              <th scope="col">Position</th>
              <th scope="col">Consensus</th>
              <th scope="col">Conservation %</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            {positionDescriptions.map((desc, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{consensus[i]}</td>
                <td>{conservations[i]}</td>
                <td>{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Box>
          <Stack
            direction="row"
            gap={1}
            pt={1}
            justifyContent={"space-between"}
          >
            {similarity && (
              <Box>
                <Button
                  size="small"
                  onClick={handleCollapse}
                  endIcon={
                    collapsed ? <Icon icon="less" /> : <Icon icon="more" />
                  }
                >
                  Seq. Similarity Table
                </Button>
              </Box>
            )}
            <Box>
              <Button
                onClick={trimMuscle}
                variant="contained"
                size="small"
                aria-label="Trim Sequence"
                sx={{ boxShadow: "none" }}
                startIcon={
                  trimStart === -1 && trimEnd === -1 ? (
                    <ContentCutIcon />
                  ) : (
                    <Undo />
                  )
                }
              >
                {trimStart === -1 && trimEnd === -1 ? "Auto Trim" : "Undo Trim"}
              </Button>
            </Box>
          </Stack>
          <Collapse in={collapsed} timeout={600}>
            <Box pt={2}>
              {false && (
                <Box
                  id="similarity"
                  sx={{
                    overflowX: "auto",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                >
                  {/* Header Row */}
                  <Grid
                    container
                    sx={{ textAlign: "center", backgroundColor: "grey.100" }}
                  >
                    <Grid item xs={1}>
                      <Box>&nbsp;</Box>
                    </Grid>
                    <Grid item xs={1}>
                      <Typography>C</Typography>
                    </Grid>
                    {sequenceNames.map((sequence, i) => (
                      <Grid item xs={1} key={i}>
                        <Typography>{i + 1}</Typography>
                      </Grid>
                    ))}
                  </Grid>

                  {/* Consensus Row */}
                  <Grid
                    container
                    sx={{
                      textAlign: "center",
                      "&:hover": { backgroundColor: "grey.200" },
                    }}
                  >
                    <Grid item xs={1} sx={{ backgroundColor: "grey.100" }}>
                      <Typography>C</Typography>
                    </Grid>
                    <Grid item xs={1}>
                      <Typography>
                        {similarity["consensus"]["consensus"]}
                      </Typography>
                    </Grid>
                    {sequenceNames.map((sequence, i) => (
                      <Grid item xs={1} key={i}>
                        <Typography>
                          {similarity["consensus"][sequence]}
                        </Typography>
                      </Grid>
                    ))}
                  </Grid>

                  {/* Data Rows */}
                  {sequenceNames.map((sequence, i) => (
                    <Grid
                      container
                      key={i}
                      sx={{
                        textAlign: "center",
                        "&:hover": { backgroundColor: "grey.200" },
                        flexDirection: { xs: "column", sm: "row" },
                      }}
                    >
                      <Grid item xs={1} sx={{ backgroundColor: "grey.100" }}>
                        <Typography>{i + 1}</Typography>
                      </Grid>
                      <Grid item xs={1}>
                        <Typography>
                          {similarity[sequence]["consensus"]}
                        </Typography>
                      </Grid>
                      {sequenceNames.map((sequence2, j) => (
                        <Grid item xs={1} key={j}>
                          <Typography>
                            {similarity[sequence][sequence2]}
                          </Typography>
                        </Grid>
                      ))}
                    </Grid>
                  ))}
                </Box>
              )}
              {similarity && (
                <Table
                  id="similarity"
                  responsive
                  bordered
                  hover
                  size="sm"
                  className="justify-content-center text-center"
                  style={{ fontSize: "12px" }}
                >
                  <thead className="bg-100" style={{}}>
                    <tr>
                      <td>&nbsp;</td>
                      <td aria-label="Consensus">C</td>
                      {sequenceNames.map((sequence, i) => (
                        <td aria-label={sequence} key={i}>
                          {i + 1}
                        </td>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td aria-label="Consensus" className="bg-100">
                        C
                      </td>
                      <td aria-label="Consensus similarity to self">
                        {similarity["consensus"]["consensus"]}
                      </td>
                      {sequenceNames.map((sequence, i) => (
                        <td
                          key={i}
                          aria-label={`${sequence} percent similarity to consensus`}
                        >
                          {similarity["consensus"][sequence]}
                        </td>
                      ))}
                    </tr>
                    {sequenceNames.map((sequence, i) => (
                      <tr key={i}>
                        <td aria-label={sequence} className="bg-100">
                          {i + 1}
                        </td>
                        <td
                          aria-label={`${sequence} percent similarity to consensus`}
                        >
                          {similarity[sequence]["consensus"]}
                        </td>
                        {sequenceNames.map((sequence2, j) => (
                          <td
                            key={j}
                            aria-label={`${sequence} percent similarity to ${sequence2}`}
                          >
                            {similarity[sequence][sequence2]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Box>
          </Collapse>
        </Box>
      </Box>
    </Box>
  );
}
