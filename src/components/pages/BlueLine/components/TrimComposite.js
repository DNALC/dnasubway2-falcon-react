import React, { useCallback, useState, useEffect, useRef, createRef } from "react";
import { Composite, CompositeItem, useCompositeStore, CompositeProvider } from "@ariakit/react"
import { Button, Box, Stack } from "@mui/material";
import { blue } from "./Colors.js";
import ABIViewer from "./ABIViewer.tsx";
import { postData } from "./FetchData.tsx";

export default function TrimComposite({projectData, selectedData}) {
  const composite = useCompositeStore({ focusLoop: true });
  const [leftTrim, setLeftTrim] = useState(0);
  const [rightTrim, setRightTrim] = useState(0);
  const [lastUpdated, setLastUpdated] = useState(null);
  const sequenceArray = selectedData ? Array.from(selectedData?.sequence) : [];

  const baseRefs = useRef(sequenceArray.map(() => createRef()));

  const baseColors = {
    A: 'green',
    T: 'red',
    G: 'black',
    C: 'blue',
    N: 'dimgrey',
  };

  const resetTrims = useCallback(() => {
    setLeftTrim(0);
    setRightTrim(0);

    baseRefs.current.forEach(ref => {
      if (ref.current) {
        ref.current.style.textDecoration = ref.current.style.textDecoration.replace("line-through", "");
      }
    });
  }, []);

  const handleTrim = useCallback((event) => {
    const id = parseInt(event.currentTarget.id);
    const midpoint = Math.floor((sequenceArray.length - 1) / 2);
    const isLeft = id <= midpoint;

    if (isLeft) {
      setLeftTrim(id + 1);
      setLastUpdated('left');

      baseRefs.current.forEach((ref, index) => {
        if (ref.current) {
          if (index <= id) {
            console.log(ref.current.style.textDecoration);
            ref.current.style.textDecoration = (ref.current.style.textDecoration + ' line-through').replace("none", "");
          } else if (index <= midpoint) {
            ref.current.style.textDecoration = ref.current.style.textDecoration.replace("line-through", "");
          }
        }
      });
    } else {
      setRightTrim(sequenceArray.length - id);
      setLastUpdated('right');

      baseRefs.current.forEach((ref, index) => {
        if (ref.current) {
          if (index >= id) {
            ref.current.style.textDecoration = (ref.current.style.textDecoration + ' line-through').replace("none", "");
          } else if (index > midpoint) {
            ref.current.style.textDecoration = ref.current.style.textDecoration.replace("line-through", "");
          }
        }
      });
    }
  }, [sequenceArray.length]);

  const getPosition = () => {
    if (!selectedData) return null;

    if (lastUpdated === 'left') {
      return selectedData.trim_start + leftTrim - 1;
    } else if (lastUpdated === 'right') {
      return selectedData.trim_end === 0 && selectedData.trim_start === 0 ? selectedData.sequence.length - rightTrim : selectedData.trim_end - rightTrim;
    }

    return selectedData.trim_start;
  };

  return (
    <>
      <Box overflow={'hidden'} textAlign={'left'} pt={1} flexWrap={'wrap'}>
        <CompositeProvider focusWrap >
          <Composite store={composite} autoFocus role='toolbar' id='trim' aria-label='Trimming' style={{maxHeight:'30vh', overflow:'auto', flexWrap:'wrap', overflowWrap:'break-word', display: 'flex'}}>
            {sequenceArray.map((base, id) => {
              const lowQuality = selectedData?.quality_scores ? selectedData.quality_scores[id + selectedData.trim_start] < 20 : false;
              return (
                <CompositeItem
                  key={id}
                  id={id}
                  className={base}
                  style={{ color: baseColors[base], textDecoration: lowQuality ? "underline" : "auto" }}
                  onClick={handleTrim}
                  render={<span style={{ fontFamily:'monospace', textWrap:'nowrap'}} ref={baseRefs.current[id]}>&nbsp;{base}</span>}
                >
                
                
                </CompositeItem>
              );
	    })}
          </Composite>
        </CompositeProvider>
      </Box>
      {selectedData && selectedData.trace_file_path && (leftTrim > 0 || rightTrim > 0) && lastUpdated && (
        <Box minHeight={200} pt={1}>
        <ABIViewer key={`${lastUpdated}-${leftTrim}-${rightTrim}`} selectedData={selectedData} pos={getPosition()} />
     </Box> )}
      {selectedData &&
      <Stack direction={'row'} gap={1} justifyContent={{sm:'right', xs:'space-between'}} py={2}>
        <Button disabled={!leftTrim && !rightTrim} variant="text" onClick={resetTrims}   style={{fontFamily:'poppins', textTransform:'none', color:blue}}>Clear</Button>
	{!selectedData?.trim_start && !selectedData?.trim_end && (
          <Button
          style={{fontFamily:'poppins', textTransform:'none', color:blue, borderColor:blue, boxShadow:'none'}}
            variant="outlined"
            onClick={async () => {
              const trimSuggestion = await postData("suggest_trim", {
                pid: projectData?.project?.id,
                file_id: selectedData?.file_id
              });
              if (trimSuggestion?.status === "success") {
                  if (trimSuggestion.left > 0) {
                    baseRefs.current[trimSuggestion.left - 1].current.click();
                  }
                  if (trimSuggestion.right) {
                      baseRefs.current[sequenceArray.length - trimSuggestion.right].current.click();
                  }
              }
            }}
          >
            Suggest
          </Button>
        )}

	{(selectedData?.trim_start > 0 || selectedData?.trim_end > 0) && (
          <Button
            size="small"
            disabled={leftTrim || rightTrim}
            sx={{ backgroundColor: blue , fontFamily:'poppins', textTransform:'none', boxShadow:'none'}}
            variant="contained"
            onClick={() => postData("undo_trim", {"pid": projectData?.project?.id, "file_id": selectedData?.file_id})}
          >
            Undo Trim
          </Button>
        )}

        <Button
          size="small"
          disabled={!leftTrim && !rightTrim}
          sx={{ backgroundColor: blue,  fontFamily:'poppins', textTransform:'none', boxShadow:'none'}}
          variant="contained"
          onClick={() => postData("trim_sequence", {
            pid: projectData?.project?.id,
            file_id: selectedData?.file_id,
            left_trim: leftTrim,
            right_trim: rightTrim
          })}
        >
          Save
        </Button>
      </Stack>}
    </>
  )
}
