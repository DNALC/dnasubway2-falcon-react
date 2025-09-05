import React, {
  useCallback,
  useMemo,
  useState,
  useEffect,
  useRef,
  createRef,
} from "react";
import {
  Composite,
  CompositeItem,
  useCompositeStore,
  CompositeProvider,
} from "@ariakit/react";
import {
  Button,
  Box,
  Stack,
  useTheme,
  Typography,
  Tooltip,
  IconButton,
  ThemeProvider,
  CssBaseline,
  createTheme,
} from "@mui/material";
import { blue, darkBlue } from "./Colors.js";
import ABIViewer from "./ABIViewer";
import { ButtonTooltip } from "components/pages/ButtonTooltip.js";
import { size } from "@floating-ui/react";
import { Icon } from "components/pages/Icons.js";
import {
  useSuggestTrimMutation,
  useTrimSequenceMutation,
  useUndoTrimMutation,
} from "features/api/blueSlice.ts";
import {
  api,
  selectProjectId,
  selectIsProjectOwner,
} from "features/api/apiSlice.ts";

/**
 * TrimComposite is a React component for visualizing and interacting with DNA sequence trimming.
 * It displays a sequence, allows users to select bases to trim from either end, and provides controls
 * for suggesting, reverting, clearing, and saving trim selections. It also integrates with an ABI viewer
 * for visual feedback and supports undo/redo and mutation actions via API hooks.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {Object} props.selectedData - The selected sequence data, including sequence, quality scores, trim positions, and file metadata.
 * @returns {JSX.Element} The rendered TrimComposite component.
 */
export default function TrimComposite(props) {
  const { selectedData } = props;
  const composite = useCompositeStore({ focusLoop: true });
  const [leftTrim, setLeftTrim] = useState(0);
  const [rightTrim, setRightTrim] = useState(0);
  const [lastUpdated, setLastUpdated] = useState(null);
  const sequenceArray = selectedData ? Array.from(selectedData?.sequence) : [];
  const [undoTrim, { ...undoOther }] = useUndoTrimMutation();
  const [suggestTrim, { ...suggestOther }] = useSuggestTrimMutation();
  const [trimSequence, { ...trimOther }] = useTrimSequenceMutation();
  const pid = api.endpoints.getProject.useQueryState().data.id;
  const isProjectOwner = selectIsProjectOwner();
  const baseRefs = useMemo(
    () => sequenceArray.map(() => createRef()),
    [sequenceArray.length]
  );
  const baseColors = {
    A: "green",
    T: "red",
    G: "black",
    C: "blue",
    N: "dimgrey",
  };

  const resetTrims = useCallback(() => {
    setLeftTrim(0);
    setRightTrim(0);

    baseRefs.forEach((ref) => {
      if (ref.current) {
        ref.current.style.textDecorationLine =
          ref.current.style.textDecorationLine = "";
      }
    });
  }, []);

  const applyTrimById = useCallback(
    (id) => {
      const midpoint = Math.floor((sequenceArray.length - 1) / 2);
      const isLeft = id <= midpoint;

      const updateDomStyles = () => {
        baseRefs.forEach((ref, index) => {
          if (ref.current) {
            const shouldStrike = isLeft ? index <= id : index >= id;
            const withinAffectedRange = isLeft
              ? index <= midpoint
              : index > midpoint;

            if (shouldStrike) {
              ref.current.style.textDecorationLine = "line-through";
            } else if (withinAffectedRange) {
              ref.current.style.textDecorationLine = "";
            }
          }
        });
      };

      if (isLeft) {
        setLeftTrim(id + 1);
        setLastUpdated("left");
      } else {
        setRightTrim(sequenceArray.length - id);
        setLastUpdated("right");
      }

      // Set styles immediately
      updateDomStyles();
    },
    [baseRefs, sequenceArray.length]
  );

  const handleTrim = useCallback((event) => {
    const id = parseInt(event.currentTarget.id);
    applyTrimById(id);
  }, []);

  const getPosition = () => {
    if (!selectedData) return null;

    if (lastUpdated === "left") {
      return selectedData.trim_start + leftTrim - 1;
    } else if (lastUpdated === "right") {
      return selectedData.trim_end === 0 && selectedData.trim_start === 0
        ? selectedData.sequence.length - rightTrim
        : selectedData.trim_end - rightTrim;
    }

    return selectedData.trim_start;
  };
  const [noSuggestion, setNoSuggestion] = useState(false);
  const handleTooltipOpen = () => {
    setNoSuggestion(true);
  };
  const handleTooltipClose = () => {
    setNoSuggestion(false);
  };

  const handleRevertOriginal = async () => {
    resetTrims();
    let resp;
    try {
      resp = await undoTrim({
        pid: pid,
        file_id: selectedData?.file_id,
      }).unwrap();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSuggest = useCallback(async () => {
    try {
      const resp = await suggestTrim({
        pid: pid,
        file_id: selectedData?.file_id,
      }).unwrap();

      if (resp?.status === "success") {
        const leftIndex = resp.left > 0 ? resp.left - 1 : null;
        const rightIndex =
          resp.right > 0 ? sequenceArray.length - resp.right : null;

        if (leftIndex !== null) applyTrimById(leftIndex);
        if (rightIndex !== null) applyTrimById(rightIndex);

        if (!leftIndex && !rightIndex) setNoSuggestion(true);
      }
    } catch (err) {
      console.error("Failed to suggest trim:", err);
    }
  }, [pid, selectedData?.file_id, sequenceArray.length]);
  const handleTrimSequence = async () => {
    try {
      let resp;
      resp = await trimSequence({
        pid: pid,
        file_id: selectedData?.file_id,
        left_trim: leftTrim,
        right_trim: rightTrim,
      });
    } catch (err) {
      console.error(err);
    }
  };

  const theme = createTheme({
    components: {
      MuiCssBaseline: {
        styleOverrides: `
           div::-webkit-scrollbar{
              padding-top: 4px;
              
                width: 6px;
                height:8px;
              },
              
           div::-webkit-scrollbar-thumb{
                border-radius: 4px;
                background-color: rgba(0,0,0,.5);
                -webkit-box-shadow: 0 0 1px rgba(255,255,255,.5);
              
            }
            }`,
      },
    },
  });
  return (
    <span>
      {selectedData && sequenceArray.length === 0 && (
        <Box py={2}>
          <Typography variant="body1">No sequence data</Typography>
        </Box>
      )}
      <ThemeProvider theme={theme}>
        <Box
          overflow={"hidden"}
          textAlign={"left"}
          pt={1}
          flexWrap={"wrap"}
          className="trim-helper"
        >
          <CompositeProvider focusWrap>
            <CssBaseline>
              <Composite
                store={composite}
                autoFocus
                role="toolbar"
                id="trim"
                aria-label="Trimming"
                style={{
                  cursor: "pointer",
                  maxHeight: "30vh",
                  overflow: "auto",
                  flexWrap: "wrap",
                  overflowWrap: "break-word",
                  display: "flex",
                }}
              >
                {sequenceArray.map((base, id) => {
                  const lowQuality = selectedData?.quality_scores
                    ? selectedData.quality_scores[
                        id + selectedData.trim_start
                      ] < 20
                    : false;
                  return (
                    <CompositeItem
                      key={id}
                      id={id}
                      className={
                        id <= 3
                          ? `${base} trim-tour-item-${id} trim-tour-selector`
                          : base
                      }
                      style={{
                        color: baseColors[base],
                        fontWeight: lowQuality ? 700 : 500,
                        textTransform: lowQuality ? "lowercase" : "capitalize",
                        textDecorationColor: darkBlue,
                      }}
                      onClick={handleTrim}
                      render={
                        <span
                          ref={baseRefs[id]}
                          style={{
                            fontFamily: '"Courier", monospace',
                            fontSize: "18px",
                            textWrap: "nowrap",
                          }}
                        >
                          &nbsp;{base}
                        </span>
                      }
                    ></CompositeItem>
                  );
                })}
              </Composite>
            </CssBaseline>
          </CompositeProvider>
        </Box>
      </ThemeProvider>
      <Stack
        direction={{
          xs: "column-reverse",
          sm: "row",
          md: "row",
          lg: "row",
          xl: "row",
        }}
        sx={{ flex: "auto", flexWrap: "wrap", justifyContent: "space-between" }}
      >
        <Box className="trim-tour-abi">
          {selectedData && selectedData.trace_file_path && (
            <Box
              minHeight={240}
              py={1}
              sx={{
                border: "1px solid black",
                borderRadius: 1,
                my: 2,
                width: "fit-content",
                minWidth: "118px",
              }}
            >
              <Typography variant="body1">ABI Viewer</Typography>
              {(leftTrim > 0 || rightTrim > 0) && lastUpdated ? (
                <ABIViewer
                  key={`${lastUpdated}-${leftTrim}-${rightTrim}`}
                  selectedData={selectedData}
                  pos={getPosition()}
                />
              ) : (
                <Box py={2} px={2} maxWidth={150}>
                  <Typography variant="body2">
                    Start trimming to view ABI data
                  </Typography>
                </Box>
              )}
            </Box>
          )}
        </Box>
        {selectedData && (
          <Stack gap={1} py={1} sx={{ flexGrow: 1 }}>
            <Stack direction={"row"} sx={{ justifyContent: "flex-end" }}>
              <IconButton
                className="trim-tour-arrows"
                aria-label="jump to sequence start"
                onClick={() => composite.move(composite.first())}
                size="small"
                sx={{ color: darkBlue }}
              >
                <Icon icon="jumpToLeft"></Icon>
              </IconButton>
              <IconButton
                className="trim-tour-arrows2"
                aria-label="jump to sequence end"
                onClick={() => composite.move(composite.last())}
                size="small"
                sx={{ color: darkBlue }}
              >
                <Icon icon="jumpToRight"></Icon>
              </IconButton>
            </Stack>
            <Stack
              direction={"row"}
              gap={1}
              justifyContent={"end"}
              pb={2}
              sx={{
                height: "fit-content",
                flexWrap: "wrap-reverse",
                width: "100%",
              }}
            >
              {isProjectOwner && (
                <ButtonTooltip
                  enableConditions
                  loading={false}
                  conditionTest={
                    !selectedData?.trim_start && !selectedData?.trim_end
                  }
                  onClick={async () => await handleSuggest()}
                  tooltipProps={{
                    title:
                      "The sequence must be reverted to original to view suggested trim.",
                  }}
                  buttonProps={{
                    className: "trim-tour-suggest",

                    sx: {
                      color:
                        !selectedData?.trim_start && !selectedData?.trim_end
                          ? blue
                          : "grey",

                      flex: "0 1 130px",
                    },
                    variant: "text",
                    loadingIndicator: "Loading...",
                    size: "small",
                  }}
                >
                  View Suggested
                </ButtonTooltip>
              )}

              {isProjectOwner && (
                <ButtonTooltip
                  enableConditions
                  loading={false}
                  conditionTest={
                    selectedData?.trim_start > 0 && selectedData?.trim_end > 0
                  }
                  onClick={handleRevertOriginal}
                  tooltipProps={{
                    title: "This is the original sequence.",
                  }}
                  buttonProps={{
                    className: "trim-tour-undo",
                    size: "small",
                    sx: {
                      color:
                        selectedData?.trim_start > 0 &&
                        selectedData?.trim_end > 0
                          ? blue
                          : "grey",
                      fontFamily: "poppins",
                      textTransform: "none",
                      boxShadow: "none",
                      flex: "0 1 130px",
                    },
                    variant: "text",
                    loadingIndicator: "Loading...",
                  }}
                >
                  Revert to Original
                </ButtonTooltip>
              )}

              <ButtonTooltip
                enableConditions
                loading={false}
                conditionTest={leftTrim > 0 || rightTrim > 0}
                onClick={resetTrims}
                tooltipProps={{
                  title: "All trim selections are cleared.",
                }}
                buttonProps={{
                  className: "trim-tour-clear",
                  size: "small",
                  sx: {
                    fontFamily: "poppins",
                    textTransform: "none",
                    boxShadow: "none",
                    flex: "0 1 130px",
                    color: leftTrim > 0 || rightTrim > 0 ? blue : "grey",
                    borderColor:
                      leftTrim > 0 || rightTrim > 0 ? blue : "grey !important",
                  },
                  variant: "outlined",
                  loadingIndicator: "",
                }}
              >
                Clear Selection
              </ButtonTooltip>
              {isProjectOwner && (
                <ButtonTooltip
                  enableConditions
                  loading={false}
                  conditionTest={leftTrim > 0 || rightTrim > 0}
                  onClick={handleTrimSequence}
                  tooltipProps={{
                    title: "Select bases to trim.",
                  }}
                  buttonProps={{
                    className: "trim-tour-save",
                    size: "small",
                    sx: {
                      fontFamily: "poppins",
                      textTransform: "none",
                      boxShadow: "none",
                      flex: "0 1 130px",
                      backgroundColor:
                        leftTrim > 0 || rightTrim > 0 ? blue : "grey",
                    },
                    loadingIndicator: "Loading...",
                  }}
                >
                  Save Trim
                </ButtonTooltip>
              )}
            </Stack>
          </Stack>
        )}{" "}
      </Stack>
    </span>
  );
}
