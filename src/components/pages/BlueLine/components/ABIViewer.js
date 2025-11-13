/**
 * ABIViewer is a React component for visualizing and interacting with ABI (DNA sequencing trace) data.
 * It displays a chromatogram trace, base calls, quality scores, and a table of trace values for a selected ABI file.
 * The component supports zooming, reverse complement display, and optional trimming of the sequence.
 *
 * @component
 * @param {Object} props - Component props
 * @param {Object} props.selectedData - The selected ABI file metadata, including file_id, trim_start, trim_end, etc.
 * @param {boolean} [props.show_trimmed=false] - Whether to show only the trimmed region of the sequence.
 * @param {number} [props.pos] - If provided, highlights a window of 7 bases centered on this position.
 * @param {boolean} [props.reverse=false] - If true, displays the reverse complement of the sequence and trace.
 * @returns {JSX.Element} The rendered ABI viewer, including chromatogram, controls, and trace table.
 */
import React, { useMemo, useState, useRef, useLayoutEffect } from "react";
import { useGetAbiDataQuery } from "features/api/blueSlice.ts";
import {
  Box,
  Button,
  CssBaseline,
  ThemeProvider,
  Typography,
  createTheme,
  Slider,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";

const theme = createTheme({
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        div::-webkit-scrollbar{
          padding-top: 4px;
          width: 12px;
          height:8px;
        },
        div::-webkit-scrollbar-thumb {
          border-radius: 4px;
          background-color: rgba(0,0,0,.5);
          -webkit-box-shadow: 0 0 1px rgba(255,255,255,.5); 
        }
      `,
    },
  },
});

function complement(base) {
  const complements = { A: "T", T: "A", G: "C", C: "G" };
  return complements[base] || base;
}

function TraceTable({
  sequence,
  qualityScores,
  base_locations,
  trace_values,
  pos,
  usedFid,
}) {
  const traceOffset = pos > 3 && base_locations.length ? base_locations[0] : 0;
  const currentPos = pos > 3 ? 3 : pos;

  return (
    <Table
      id={`trace-table-${usedFid}`}
      size="small"
      sx={{
        position: "absolute",
        display: "inline",
        width: "1px",
        height: "1px",
        margin: "-1px",
        padding: 0,
        border: 0,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
      }}
    >
      <TableHead>
        <TableRow>
          <TableCell>Position</TableCell>
          <TableCell>Base</TableCell>
          <TableCell>
            Quality
            <br />
            <small>(Phred Score)</small>
          </TableCell>
          <TableCell>
            A<br />
            <small>(Trace %)</small>
          </TableCell>
          <TableCell>
            T<br />
            <small>(Trace %)</small>
          </TableCell>
          <TableCell>
            C<br />
            <small>(Trace %)</small>
          </TableCell>
          <TableCell>
            G<br />
            <small>(Trace %)</small>
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {sequence.split("").map((base, i) => {
          const position = base_locations[i];
          const quality = qualityScores[i];
          const aVal = trace_values["A"][position - traceOffset] ?? "";
          const tVal = trace_values["T"][position - traceOffset] ?? "";
          const cVal = trace_values["C"][position - traceOffset] ?? "";
          const gVal = trace_values["G"][position - traceOffset] ?? "";
          const posIndex = pos
            ? `${Math.max(pos - 3, 0) + i + 1}${
                currentPos === i ? " (current)" : ""
              }`
            : i + 1;

          return (
            <TableRow key={i}>
              <TableCell>{posIndex}</TableCell>
              <TableCell>{base}</TableCell>
              <TableCell>{quality}</TableCell>
              <TableCell>{aVal}</TableCell>
              <TableCell>{tVal}</TableCell>
              <TableCell>{cVal}</TableCell>
              <TableCell>{gVal}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

function TitleWithBackground({
  text,
  x,
  y,
  padding = 2,
  fontSize = "14px",
  svgRef,
}) {
  const textRef = useRef(null);
  const [bbox, setBbox] = useState(null);

  useLayoutEffect(() => {
    if (textRef.current) {
      const bb = textRef.current.getBBox();
      setBbox(bb);
    }
  }, [text]);

  // Resize SVG width if necessary
  useLayoutEffect(() => {
    if (bbox && svgRef?.current) {
      const currentWidth = parseFloat(
        svgRef.current.getAttribute("width") || "0"
      );
      const neededWidth = bbox.x + bbox.width + padding * 2;
      if (neededWidth > currentWidth) {
        svgRef.current.setAttribute("width", neededWidth.toString());
      }
    }
  }, [bbox, svgRef]);

  return (
    <>
      {bbox && (
        <rect
          x={bbox.x - padding}
          y={bbox.y}
          width={bbox.width + padding * 2}
          height={bbox.height}
          fill="rgba(0, 0, 0, 0.1)"
          aria-hidden="true"
        />
      )}
      <text ref={textRef} x={x} y={y} fontSize={fontSize}>
        {text}
      </text>
    </>
  );
}

function TraceSVG({
  data,
  xZoom,
  yZoom,
  reverse,
  pos,
  offset,
  usedFid,
  qualityLineY,
  className,
}) {
  const svgRef = useRef(null);
  if (!data) return null;

  const padding = 5;
  const height = 200;
  const baseCallYPos = 30;
  const qualScoreYPos = baseCallYPos + 30;
  const baseLocationYPos = 70;
  const nucleotideWidth = 6.5;
  const fontSize = "14px";

  let {
    seq_display_id: title,
    sequence,
    qualityScores,
    trace_values,
    base_locations: baseLocations,
  } = data;

  // Calculate offset inserts immutably
  const paddedBaseLocations =
    offset > 0
      ? [
          ...Array(offset)
            .fill(0)
            .map((_, i) =>
              baseLocations.length ? baseLocations[0] - (offset - i) * 15 : 0
            ),
          ...baseLocations,
        ]
      : baseLocations;

  const paddedQualityScores =
    offset > 0 ? [...Array(offset).fill(0), ...qualityScores] : qualityScores;

  const paddedSequence = offset > 0 ? " ".repeat(offset) + sequence : sequence;

  const baseLocationsPositions = paddedBaseLocations.map(
    (bl) => bl - paddedBaseLocations[0]
  );
  const lastBase = Math.max(...baseLocationsPositions);
  const svgWidth = lastBase * xZoom + 15;

  const traceColors = reverse
    ? { A: "red", T: "green", C: "black", G: "blue" }
    : { A: "green", T: "red", C: "blue", G: "black" };

  const baseLabels = {
    A: "Adenine",
    T: "Thymine",
    C: "Cytosine",
    G: "Guanine",
  };

  const tracePaths = Object.entries(trace_values).map(([base, values]) => {
    const d = values.reduce((acc, val, i) => {
      const y = Math.max(height - padding - val * yZoom, 80);
      const x = padding + i * xZoom + offset * 15;
      return acc + ` L${x},${y}`;
    }, `M${padding + offset * 15},${height - padding}`);

    return (
      <path
        key={base}
        d={d}
        stroke={traceColors[base]}
        fill="none"
        aria-label={`Signal Intensity of ${baseLabels[base]}`}
      />
    );
  });

  const baseText = baseLocationsPositions.map((bl, i) => {
    const base = paddedSequence.charAt(i);
    const fill =
      base === "A"
        ? "green"
        : base === "T"
        ? "red"
        : base === "C"
        ? "blue"
        : "black";

    return (
      <text
        key={`base-${i}`}
        x={padding + bl * xZoom}
        y={baseCallYPos}
        fill={fill}
        fontSize="16px"
        fontFamily='"Courier", monospace'
      >
        {base}
      </text>
    );
  });

  const baseNumbers =
    pos === undefined
      ? baseLocationsPositions.map((bl, i) =>
          (i + 1) % 10 === 0 ? (
            <text
              key={`pos-${i}`}
              x={padding + bl * xZoom}
              y={baseLocationYPos}
              fill="black"
              fontSize="12px"
            >
              {i + 1}
            </text>
          ) : null
        )
      : null;

  const qualityRects = paddedQualityScores.length
    ? baseLocationsPositions.map((bl, i) => (
        <rect
          key={`qual-${i}`}
          x={padding + bl * xZoom}
          y={qualScoreYPos - paddedQualityScores[i] / 4}
          width={nucleotideWidth}
          height={paddedQualityScores[i] / 4}
          fill="rgba(0, 0, 200, 0.5)"
          aria-label={`Quality score for position ${i + 1}: ${
            paddedQualityScores[i]
          }`}
        />
      ))
    : [
        <text key="no-quality-warning" x={50} y={43} fontSize={fontSize}>
          Alert: No quality scores for this trace file
        </text>,
      ];

  const currentLines =
    pos !== undefined
      ? (() => {
          const linePos = reverse && pos > 3 ? paddedSequence.length - 4 : 3;
          const xPos = baseLocationsPositions[linePos];
          return (
            <>
              <rect
                x={xPos + 3}
                y={baseCallYPos - 10}
                width={0.5}
                height={185}
                fill="#666666"
              />
              <rect
                x={xPos + 13}
                y={baseCallYPos - 10}
                width={0.5}
                height={185}
                fill="#666666"
              />
            </>
          );
        })()
      : null;

  return (
    <svg
      aria-label="Trace Viewer"
      aria-describedby={`trace-table-${usedFid}`}
      className={className}
      id={`svg${usedFid}`}
      ref={svgRef}
      width={svgWidth}
      height={height}
    >
      <TitleWithBackground text={title} x={padding} y={15} svgRef={svgRef} />
      <TitleWithBackground text="Quality" x={padding} y={43} svgRef={svgRef} />
      <TitleWithBackground text="Trace" x={padding} y={83} svgRef={svgRef} />

      <line
        x1={padding}
        y1={qualityLineY ?? qualScoreYPos - 5.5}
        x2={svgWidth - padding}
        y2={qualityLineY ?? qualScoreYPos - 5.5}
        stroke="#33CCFF"
      />

      {tracePaths}
      {baseText}
      {baseNumbers}
      {qualityRects}
      {currentLines}
    </svg>
  );
}

export default function ABIViewer({
  selectedData,
  show_trimmed = false,
  pos = undefined,
  reverse = false,
}) {
  const usedFid = selectedData ? selectedData.file_id : undefined;
  const start = selectedData ? selectedData.trim_start : 0;
  const end = selectedData ? selectedData.trim_end : 0;
  const offset = pos < 3 ? 3 - pos : 0;
  const [xZoom, setXZoom] = useState(1);
  const [yZoom, setYZoom] = useState(1);
  const [qualityLine, setQualityLine] = useState(20);
  const { data, isLoading, error } = useGetAbiDataQuery(
    { file_id: usedFid },
    { skip: !usedFid }
  );

  const positionToValue = (pos) => 59.5 - (pos / 10) * 2.5; 

  const sliderToY = (pos) => {
    // Example mapping: 0 → 59.5, 60 → 44.5
    const val = 59.5 - (pos / 10) * 2.5;

    // Convert to SVG coordinate system (you’ll tweak these based on your layout)
    const svgMinY = 50;   // lowest point (for val = 44.5)
    const svgMaxY = 300;  // highest point (for val = 59.5)
    const y = svgMaxY - ((val - 44.5) / (59.5 - 44.5)) * (svgMaxY - svgMinY);

    return y;
  };


  const preparedData = useMemo(() => {
    if (!data) return null;

    let sequence = data.sequence || "";
    let qualityScores = data.qualityScores || [];
    let baseLocations = data.base_locations || [];

    const rawTraceValues = data.trace_values || {};
    const file_id = data.file_id || 1;
    const displayId = data.seq_display_id?.replace(".abi", "") || "unnamed";

    const begin = pos ? Math.max(0, pos - 3) : 0;
    const stop = Math.min(pos + 3, sequence.length - 1);

    const traceValues = {
      A: [...(rawTraceValues.A || [])],
      T: [...(rawTraceValues.T || [])],
      C: [...(rawTraceValues.C || [])],
      G: [...(rawTraceValues.G || [])],
    };

    if (reverse) {
      sequence = sequence.split("").map(complement).join("");
    }

    if (pos !== undefined) {
      const startPositionLocation = begin ? baseLocations[begin] : 0;
      const endIndex =
        stop + 1 < baseLocations.length
          ? Math.ceil((baseLocations[stop + 1] + baseLocations[stop]) / 2) + 1
          : Number.MAX_SAFE_INTEGER;
      const endPositionLocation =
        pos + 3 >= sequence.length ? Number.MAX_SAFE_INTEGER : endIndex;

      sequence = sequence.substring(begin, stop + 1);
      baseLocations = baseLocations.slice(begin, begin + (7 - offset));
      qualityScores = qualityScores.slice(begin, begin + (7 - offset));

      ["G", "A", "T", "C"].forEach((nuc) => {
        traceValues[nuc] = traceValues[nuc].slice(
          startPositionLocation,
          endPositionLocation
        );
      });

      if (reverse) {
        qualityScores.reverse();
        ["G", "C", "A", "T"].forEach((nuc) => {
          traceValues[nuc] = [...traceValues[nuc]].reverse();
        });
        sequence = sequence.split("").reverse().join("");
      }
    }

    const traces = {};
    ["A", "T", "C", "G"].forEach((base) => {
      traces[base] = traceValues[base] || [];
    });

    if (show_trimmed && pos === undefined) {
      sequence = sequence.substring(start, end);
      baseLocations = baseLocations.slice(start, end);
      qualityScores = qualityScores.slice(start, end);
      ["A", "T", "C", "G"].forEach((base) => {
        traces[base] = traces[base].slice(
          baseLocations[0],
          baseLocations[baseLocations.length - 1]
        );
      });
    }

    return {
      seq_display_id: displayId,
      sequence: sequence,
      qualityScores,
      base_locations: baseLocations,
      trace_values: traces,
      file_id: 0,
    };
  }, [data, pos, reverse, show_trimmed, start, end, offset]);

  const traceZoomReset = () => {
    setXZoom(1);
    setYZoom(1);
    setQualityLine(20);
  };

  const traceZoomIn = (axis: "x" | "y") => {
    const factor = 1.3;
    if (axis === "x") {
      setXZoom((prev) => prev * factor);
    } else {
      setYZoom((prev) => prev * factor);
    }
  };

  const traceZoomOut = (axis: "x" | "y") => {
    const factor = 1.3;
    if (axis === "x") {
      setXZoom((prev) => prev / factor);
    } else {
      setYZoom((prev) => prev / factor);
    }
  };

  if (!usedFid) {
    return "";
  }
  if (isLoading) {
    return (
      <div style={{ minHeight: "240px", minWidth: "100px" }}>
        <Typography variant="caption">Loading..</Typography>
      </div>
    );
  }

  if (error || !data?.seq_display_id) {
    return <div>Error: No such sequence</div>;
  }

  return (
    <span className="flex-fill">
      {pos !== undefined && (
        <span className="mt-3 mb-4 ms-2 overflow-auto">
          {preparedData && (
            <TraceSVG
              data={preparedData}
              xZoom={xZoom}
              yZoom={yZoom}
              reverse={reverse}
              pos={pos}
              offset={offset}
              usedFid={usedFid}
              className=""
            />
          )}
        </span>
      )}
      {pos === undefined && (
        <>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <div className="pb-1 mt-3 mb-4 ms-2 overflow-auto">
              {preparedData && (
                <TraceSVG
                  data={preparedData}
                  xZoom={xZoom}
                  yZoom={yZoom}
                  reverse={reverse}
                  pos={pos}
                  offset={offset}
                  usedFid={usedFid}
                  qualityLineY={positionToValue(qualityLine)}
                  className="border border-dark"
                />
              )}
            </div>
          </ThemeProvider>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ xs: "stretch", sm: "center" }}>
          <Stack direction="row" spacing={3} alignItems="center">
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                X:
              </Typography>
              <Button
                variant="outlined"
                color="primary"
                size="small"
                onClick={() => traceZoomIn("x")}
                sx={{ minWidth: 0 }}
              >
                +
              </Button>
              <Button
                variant="outlined"
                color="primary"
                size="small"
                onClick={() => traceZoomOut("x")}
                sx={{ minWidth: 0 }}
              >
                -
              </Button>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                Y:
              </Typography>
              <Button
                variant="outlined"
                color="primary"
                size="small"
                onClick={() => traceZoomIn("y")}
                sx={{ minWidth: 0 }}
              >
                +
              </Button>
              <Button
                variant="outlined"
                color="primary"
                size="small"
                onClick={() => traceZoomOut("y")}
                sx={{ minWidth: 0 }}
              >
                -
              </Button>
            </Stack>
            <Button
              variant="outlined"
              color="primary"
              size="small"
              onClick={traceZoomReset}
            >
              Reset
            </Button>
          </Stack>
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ flexGrow: 1, minWidth: 0 }}>
              <Typography variant="body2" sx={{ fontWeight: 500, whiteSpace: "nowrap" }}>
                Quality Line:
              </Typography>
              <Slider
                value={qualityLine}
                onChange={(_, val) => setQualityLine(val)}
                min={0}
                max={60}
                step={1}
                size="small"
                valueLabelDisplay="auto"
                aria-label="Phred Quality Line Marker"
                sx={{ flexGrow: 1 }}
              />
              <Typography variant="body2" sx={{ minWidth: 36, textAlign: "right" }}>
                {qualityLine}
              </Typography>
            </Stack>
          </Stack>
        </>
      )}
      {preparedData && (
        <TraceTable {...preparedData} pos={pos} usedFid={usedFid} />
      )}
    </span>
  );
}
