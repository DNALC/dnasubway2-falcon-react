import React, { useState, useEffect } from 'react';
import { postData } from '../../FetchData';
import { Box, createTheme, CssBaseline, ThemeProvider, Typography } from '@mui/material';

export default function ABIViewer({ selectedData, show_trimmed = false, pos = undefined, reverse = false }) {
  function complement(a) {
    const complements = { A: 'T', T: 'A', G: 'C', C: 'G' };
    return complements[a] || a;
  }
  const usedFid = selectedData ? selectedData.file_id : undefined;
  const start = selectedData ? selectedData.trim_start : 0;
  const end = selectedData ? selectedData.trim_end : 0;
  const offset = pos < 3 ? 3 - pos : 0;
  const [dat, setDat] = useState(null);
  const [loading, setLoading] = useState(true);
  interface TraceValues {
    [key: string]: number[];
  }
  interface SuccessData {
    seq_display_id: string;
    sequence: string;
    qualityScores: number[];
    trace_values: TraceValues;
    base_locations: number[];
    file_id: number;
  }
  let xZoom = 1;
  let yZoom = 1;
  const yLimit = 80;

  const traceZoomReset = (resetButton: HTMLButtonElement, fid: number) => {
    if (resetButton) resetButton.disabled = true;
    yZoom = xZoom = 1;
    if (dat && dat["file_id"] !== fid) {
      traceZoomReset(dat["file_id"]);
      dat["file_id"] = fid;
    }
    prepareDraw();
    if (resetButton) resetButton.disabled = false;
  };

  const traceZoomIn = (zoomInButton: HTMLButtonElement, axis: string, fid: number) => {
    if (dat && dat["file_id"] !== fid) {
      traceZoomReset(dat["file_id"]);
      dat["file_id"] = fid;
    }
    if (zoomInButton) zoomInButton.disabled = true;
    const zVar = axis === "x" ? "xZoom" : "yZoom";
    traceUpdateZoom(zVar, true);
    if (zoomInButton) zoomInButton.disabled = false;
  };

  const traceZoomOut = (zoomOutButton: HTMLButtonElement, axis: string, fid: number) => {
    if (dat && dat["file_id"] !== fid) {
      traceZoomReset(dat["file_id"]);
      dat["file_id"] = fid;
    }
    if (zoomOutButton) zoomOutButton.disabled = true;
    const zVar = axis === "x" ? "xZoom" : "yZoom";
    traceUpdateZoom(zVar, false);
    if (zoomOutButton) zoomOutButton.disabled = false;
  };

  const traceUpdateZoom = (axis: string, increase: boolean) => {
    const zoomValue = axis === "xZoom" ? xZoom : yZoom;
    const factor = 1.3;
    if (axis === "xZoom") {
      xZoom = increase ? xZoom * factor : xZoom / factor;
    } else {
      yZoom = increase ? yZoom * factor : yZoom / factor;
    }
    prepareDraw();
  };

  const prepareDraw = () => {
    if (!dat) return;

    // Get the data
    let sequence = dat["sequence"] || "";
    let qualityScores = dat["qualityScores"] || [];
    let baseLocations = dat["base_locations"] || [];
    
    const trace_values = dat["trace_values"] || {};
    const file_id = dat["file_id"] || 1;
    const display_id = dat["seq_display_id"].replace(".abi", "") || "unnamed";
    const begin = pos ? Math.max(0, pos - 3) : 0;
    const stop = Math.min(pos + 3, sequence.length - 1);
    if (reverse) {
        //qualityScores.reverse();
        sequence = sequence.split('').map(complement).join('');
        //if (trace_values["G"]) trace_values["G"].reverse();
        //if (trace_values["C"]) trace_values["C"].reverse();
        //if (trace_values["A"]) trace_values["A"].reverse();
        //if (trace_values["T"]) trace_values["T"].reverse();
    }
    if (pos !== undefined) {
        const startPositionLocation = begin ? baseLocations[begin] : 0;
        const endIndex = stop + 1 < baseLocations.length ? Math.ceil((baseLocations[stop + 1] + baseLocations[stop]) / 2) + 1 : Number.MAX_SAFE_INTEGER;
        const endPositionLocation = pos + 3 >= sequence.length ? Number.MAX_SAFE_INTEGER : endIndex;
        sequence = sequence.substring(begin, stop + 1);
        baseLocations = baseLocations.splice(begin, 7 - offset);
        qualityScores = qualityScores.splice(begin, 7 - offset);
        trace_values["G"] = trace_values["G"].splice(startPositionLocation, endPositionLocation - startPositionLocation);
        trace_values["A"] = trace_values["A"].splice(startPositionLocation, endPositionLocation - startPositionLocation);
        trace_values["T"] = trace_values["T"].splice(startPositionLocation, endPositionLocation - startPositionLocation);
        trace_values["C"] = trace_values["C"].splice(startPositionLocation, endPositionLocation - startPositionLocation);
        if (reverse) {
            qualityScores.reverse();
            trace_values["G"] = [...trace_values["G"]].reverse();
            trace_values["C"] = [...trace_values["C"]].reverse();
            trace_values["A"] = [...trace_values["A"]].reverse();
            trace_values["T"] = [...trace_values["T"]].reverse();
            sequence = sequence.split("").reverse().join("");
        }
    }

    // Extract trace values for each nucleotide base
    const traces: Record<string, number[]> = {};
    ["A", "T", "C", "G"].forEach((base) => {
      traces[base] = trace_values[base] || [];
    });

    if (show_trimmed && pos === undefined) {
      sequence = sequence.substring(start, end);
      baseLocations = baseLocations.slice(start, end);
      qualityScores = qualityScores.slice(start, end);
      ["A", "T", "C", "G"].forEach((base) => {
        traces[base] = traces[base].slice(
          baseLocations[0],
          baseLocations[baseLocations.length - 1],
        );
      });
    }

    const preparedData = {
      seq_display_id: display_id,
      sequence: sequence,
      qualityScores: qualityScores,
      trace_values: traces,
      base_locations: baseLocations,
      file_id: 0,
    };
    const svgs = document.querySelectorAll("#svg" + file_id);
    svgs.forEach((svg) => draw(preparedData, svg));
  };

  const draw = (dat: SuccessData, svg: HTMLElement) => {
    if (!svg) return;
    const padding = 5;
    const height = 200;
    const baseCallYPos = 30;
    const qualScoreSectionHeight = 30;
    const qualScoreYPos = baseCallYPos + qualScoreSectionHeight;
    const baseLocationYPos = 70;
    const fontSize = "14px";
    while (svg.firstChild) {
      svg.removeChild(svg.firstChild);
    }

    const {
      seq_display_id: title,
      sequence,
      qualityScores,
      trace_values,
      base_locations: baseLocations,
    } = dat;

    let updatedSequence = sequence;
    if (offset !== 0) {
      const startingPoint = baseLocations[0];
      for (let i = 1; i <= offset; i++) {
        baseLocations.splice(i - 1, 0, startingPoint - (offset - i + 1) * 15);
        qualityScores.splice(0, 0, 0);
        updatedSequence = " " + updatedSequence;
      }
    }

    const baseLocationsPositions = baseLocations.map(
      (bl) => bl - baseLocations[0],
    );

    const lastBase = Math.max(...baseLocationsPositions);

    // Create a temporary text element to measure the title width
    const tempText = document.createElementNS("http://www.w3.org/2000/svg", "text");
    tempText.setAttribute("x", -9999);
    tempText.setAttribute("y", -9999);
    tempText.textContent = title;
    svg.appendChild(tempText);
    const titleWidth = tempText.getBBox().width;
    svg.removeChild(tempText);

    const svgWidth = lastBase * xZoom + 15;
    svg.setAttribute("width", svgWidth);
    svg.setAttribute("height", height);

    const drawTrace = (n: number[], color: string) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      const colorLabels = {
        green: "Adenine",
        red: "Thymine",
        blue: "Cytosine",
        black: "Guanine"
      };
      path.ariaLabel = `Signal Intensity of ${colorLabels[color] || ""}`;
      let d = `M${padding + offset * 15},${height - padding}`;
      n.forEach((x, i) => {
        let y = height - padding - x * yZoom;
        if (y < yLimit) y = yLimit;
        d += ` L${padding + i * xZoom + offset * 15},${y}`;
      });
      path.setAttribute("d", d);
      path.setAttribute("stroke", color);
      path.setAttribute("fill", "none");
      svg.appendChild(path);
    };

    if (reverse) {
        drawTrace(trace_values["A"], "red");
        drawTrace(trace_values["T"], "green");
        drawTrace(trace_values["C"], "black");
        drawTrace(trace_values["G"], "blue");
    } else {
        drawTrace(trace_values["A"], "green");
        drawTrace(trace_values["T"], "red");
        drawTrace(trace_values["C"], "blue");
        drawTrace(trace_values["G"], "black");
    }

    const addTextWithBackground = (text, x, y) => {
      const textElem = document.createElementNS("http://www.w3.org/2000/svg", "text");
      textElem.setAttribute("x", x);
      textElem.setAttribute("y", y);
      textElem.setAttribute("font-size", fontSize);
      textElem.textContent = text;
      //textElem.ariaLabel = text !== "Quality" && text !== "Trace" ? "Sequence Name" : text;
      svg.appendChild(textElem);
      svg.setAttribute("width", Math.max(svg.getAttribute("width"), textElem.getBBox().width + 19));
      const resizeWatcher = new ResizeObserver(entries => {
        for (const entry of entries) {
          const svg = entry.target;
          if (entry.contentRect.width !== 0) {
            const existingRect = document.getElementById("abi_rect_" + text);
            if (existingRect) {
              existingRect.remove();
            }
            const bbox = textElem.getBBox();
            const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            rect.setAttribute("x", bbox.x - 2);
            rect.setAttribute("y", bbox.y);
            rect.setAttribute("width", bbox.width + 4);
            rect.setAttribute("height", bbox.height);
            rect.setAttribute("fill", "rgba(0, 0, 0, 0.1)");
            rect.id = "abi_rect_" + text;
            rect.ariaHidden = "true";
            svg.appendChild(rect);
          }
        }
      });

      resizeWatcher.observe(svg);
    };

    // Draw The Labels
    addTextWithBackground(title, padding, 15);
    addTextWithBackground("Quality", padding, 43);
    addTextWithBackground("Trace", padding, 83);

    // Draw the 'Quality Score = 20' line (99% accuracy line)
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    //line.ariaLabel = "Quality Score = 20 (99% accuracy line)";
    line.setAttribute("x1", padding);
    line.setAttribute("y1", qualScoreYPos - 5.5);
    line.setAttribute("x2", svgWidth - padding);
    line.setAttribute("y2", qualScoreYPos - 5.5);
    line.setAttribute("stroke", "#33CCFF");
    svg.appendChild(line);

    // Draw The Base Calls at the appropriate base locations
    baseLocationsPositions.forEach((bl, i) => {
      const base = updatedSequence.charAt(i);
      const baseText = document.createElementNS("http://www.w3.org/2000/svg", "text");
      baseText.setAttribute("x", padding + bl * xZoom);
      baseText.setAttribute("y", baseCallYPos);
      baseText.setAttribute("fill", base === "A" ? "green" : base === "T" ? "red" : base === "C" ? "blue" : "black");
      baseText.setAttribute("font-size", '16px');
      baseText.setAttribute("font-family", '"Courier", monospace');

      baseText.textContent = base;
      //baseText.ariaLabel = "Nucleotide base at position " + (i + 1);
      svg.appendChild(baseText);
      if (pos !== undefined && (i + 1) % 10 === 0) {
        const numText = document.createElementNS("http://www.w3.org/2000/svg", "text");
        numText.setAttribute("x", padding + bl * xZoom);
        numText.setAttribute("y", baseLocationYPos);
        numText.setAttribute("fill", "black");
        numText.setAttribute("font-size", fontSize);
        numText.textContent = String(i + 1);
        numText.ariaHidden = "true";
        //numText.ariaLabel = "Label for position " + (i + 1);
        svg.appendChild(numText);
      }
    });

    // Draw The Quality Score Bars
    /*const nucleotideWidth =
      ctx.measureText(updatedSequence).width / updatedSequence.length;*/
    const nucleotideWidth = 6.5;

    if (qualityScores.length) {
      baseLocationsPositions.forEach((bl, i) => {
        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", padding + bl * xZoom);
        rect.setAttribute("y", qualScoreYPos - qualityScores[i] / 4);
        rect.setAttribute("width", nucleotideWidth);
        rect.setAttribute("height", qualityScores[i] / 4);
        rect.setAttribute("fill", "rgba(0, 0, 200, 0.5)");
        rect.ariaLabel = "Quality score for position " + (i + 1) + ": " + qualityScores[i];
        svg.appendChild(rect);
      });
    } else {
      const alertText = document.createElementNS("http://www.w3.org/2000/svg", "text");
      alertText.setAttribute("x", 50);
      alertText.setAttribute("y", 43);
      alertText.setAttribute("font-size", fontSize);
      alertText.textContent = "Alert: No quality scores for this trace file";
      svg.appendChild(alertText);
    }

    // Draw lines surrounding base in question (for consensus only)
    if (pos !== undefined) {
      const line1 = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      line1.setAttribute("x", baseLocationsPositions[3] + 3);
      line1.setAttribute("y", baseCallYPos - 10);
      line1.setAttribute("width", 0.5);  // width of the line
      line1.setAttribute("height", 185); // height of the line
      line1.setAttribute("fill", "#666666");
      svg.appendChild(line1);

      const line2 = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      line2.setAttribute("x", baseLocationsPositions[3] + 13);
      line2.setAttribute("y", baseCallYPos - 10);
      line2.setAttribute("width", 0.5);
      line2.setAttribute("height", 185);
      line2.setAttribute("fill", "#666666");
      svg.appendChild(line2);
      /*ctx.fillStyle = "#666666";
      ctx.fillRect(baseLocationsPositions[3] + 3, baseCallYPos - 10, 0.5, 185);
      ctx.fillRect(baseLocationsPositions[3] + 13, baseCallYPos - 10, 0.5, 185);*/
    }
  };
  const theme=createTheme({
       
    components:{
       
        MuiCssBaseline:{
          styleOverrides:
            `
           div::-webkit-scrollbar{
              padding-top: 4px;
              
                width: 12px;
                height:8px;
              },
              
           div::-webkit-scrollbar-thumb{
                border-radius: 4px;
                background-color: rgba(0,0,0,.5);
                -webkit-box-shadow: 0 0 1px rgba(255,255,255,.5);
              
            }
            }`
          
        },
        
          }
        
    
})
  useEffect(() => {
    async function fetchABIData() {
      const dat = await postData("abi_data", {file_id: usedFid});
      setDat(dat);
      setLoading(false);
    }
    if (usedFid) {
      fetchABIData();
    }
  }, []);
  useEffect(() => {
    if (dat && "seq_display_id" in dat) {
        prepareDraw();
    }
  }, [dat]);
  if (!usedFid) {
    return "";
  }
  if (loading) {
    return <div style={{minHeight:'240px', minWidth:'100px'}}><Typography variant='caption'>Loading..</Typography></div>;
  }

  if (!dat || !("seq_display_id" in dat)) {
    return <div>Error: No such sequence</div>;
  }

  return (
    <span className=" flex-fill">
      {pos !== undefined && (
      <span
        className="mt-3 mb-4 ms-2 overflow-auto"
      >
        <svg className="" id={"svg" + usedFid} height="200"></svg>
      </span>
      )}
      {pos === undefined && (
      <>
      <ThemeProvider theme={theme}>
        <CssBaseline/>
      <div
        className="pb-1 mt-3 mb-4 ms-2 overflow-auto"
        
      >
        <svg className="border border-dark" id={"svg" + usedFid} height="200"></svg>
      </div>
      </ThemeProvider>
      <div className="float-start text-center pt-1" style={{ minWidth: "120px" }}>
        <span>X: </span>
        <button
          style={{ background: "#C2DBF3" }}
          id="x_zoom_in"
          className="me-2"
          type="button"
          onClick={(el) => traceZoomIn(el, "x", usedFid)}
        >
          &nbsp;+&nbsp;
        </button>
        <button
          style={{ background: "#C2DBF3" }}
          id="x_zoom_out"
          type="button"
          onClick={(el) => traceZoomOut(el, "x", usedFid)}
        >
          &nbsp;-&nbsp;
        </button>
      </div>
      <div className="float-start text-right pt-1 ps-1">
        <span>Y: </span>
        <button
          style={{ background: "#C2DBF3" }}
          className="me-2"
          id="y_zoom_in"
          type="button"
          onClick={(el) => traceZoomIn(el, "y", usedFid)}
        >
          &nbsp;+&nbsp;
        </button>
        <button
          style={{ background: "#C2DBF3" }}
          id="y_zoom_out"
          type="button"
          onClick={(el) => traceZoomOut(el, "y", usedFid)}
        >
          &nbsp;-&nbsp;
        </button>
      </div>
      <div className="float-start pt-1 ps-2" style={{ width: "100px" }}>
        <button
          style={{ background: "#C2DBF3" }}
          id="zoom_reset"
          onClick={(el) => traceZoomReset(el, usedFid)}
          type="button"
        >
          &nbsp;Reset&nbsp;
        </button>
      </div>
      </>
      )}
    </span>
  );
}
