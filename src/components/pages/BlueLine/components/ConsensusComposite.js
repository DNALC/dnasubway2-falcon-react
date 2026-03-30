import React, {
  useCallback,
  useState,
  useRef,
  createRef,
  useMemo,
} from "react";
import {
  Composite,
  CompositeItem,
  useCompositeStore,
  CompositeProvider,
} from "@ariakit/react";
import {
  Box,
  Button,
  createTheme,
  CssBaseline,
  IconButton,
  Skeleton,
  Stack,
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  ThemeProvider,
  Typography,
} from "@mui/material";
import { blue, darkBlue } from "./Colors";
import ABIViewer from "./ABIViewer";

import { Icon } from "components/pages/Icons";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import {
  api,
  selectProjectId,
  sequences,
  selectIsProjectOwner,
} from "features/api/apiSlice.ts";
import {
  useTrimSequenceMutation,
  useUndoTrimMutation,
} from "features/api/blueSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";

/**
 * ConsensusComposite React component.
 *
 * This component displays a composite view of a consensus DNA sequence and its aligned forward and reverse reads.
 * It allows users to visually inspect, trim, and save sequence edits, highlighting mismatches and low-quality bases.
 * The UI includes interactive trimming, quality/mismatch highlighting, and controls for reverting or saving trims.
 *
 * Props:
 * @param {Object} props - Component props.
 * @param {Object} props.selectedSeq - The currently selected sequence object, containing alignment and metadata.
 *
 * Features:
 * - Displays forward, reverse, and consensus sequences in a table layout.
 * - Highlights mismatches and low-quality bases.
 * - Allows interactive trimming of consensus sequence ends.
 * - Provides controls to revert to the original sequence or save trims.
 * - Integrates with Redux and API mutations for state management and persistence.
 * - Uses Material-UI for styling and theming.
 *
 * @component
 * @returns {JSX.Element} The rendered ConsensusComposite component.
 */
export default function ConsensusComposite(props) {
  const { selectedSeq } = props;
  const seqs = sequences();
  const isProjectOwner = selectIsProjectOwner();
  const [leftTrim, setLeftTrim] = useState(0);
  const [rightTrim, setRightTrim] = useState(0);
  const [forwardPosition, setForwardPosition] = useState(null);
  const [reversePosition, setReversePosition] = useState(null);

  const [forwardArray, forwardOffset] = useMemo(() => {
    if (!selectedSeq?.forward_align) return [[], 0];

    const arr = selectedSeq.forward_align.split("");
    const trimStart = selectedSeq.trim_start || 0;
    const trimEnd = selectedSeq.trim_end || 0;

    const trimmed = arr.slice(trimStart, trimEnd || arr.length);
    const offset = arr.slice(0, trimStart).filter((c) => c !== "-").length;

    return [trimmed, offset];
  }, [
    selectedSeq?.forward_align,
    selectedSeq?.trim_start,
    selectedSeq?.trim_end,
  ]);

  const [reverseArray, reverseOffset] = useMemo(() => {
    if (!selectedSeq?.reverse_align) return [[], 0];

    const arr = selectedSeq.reverse_align.split("");
    if (selectedSeq.trim_start > 0) {
      arr.splice(0, selectedSeq.trim_start);
    }
    if (selectedSeq.trim_end > 0) {
      arr.splice(selectedSeq.trim_end - selectedSeq.trim_start);
    }
    const offset = selectedSeq.trim_end
      ? selectedSeq.reverse_align
          .split("")
          .slice(selectedSeq.trim_end)
          .filter((c) => c !== "-").length
      : 0;
    return [arr, offset];
  }, [
    selectedSeq?.reverse_align,
    selectedSeq?.trim_start,
    selectedSeq?.trim_end,
  ]);

  const consensusArray = useMemo(
    () => selectedSeq?.sequence?.split(""),
    [selectedSeq?.sequence]
  );
  const forwardSeq = useMemo(
    () =>
      seqs?.find(
        (sequence) => sequence.file_id === selectedSeq?.forward_file_id
      ),
    [seqs, selectedSeq?.forward_file_id]
  );

  const reverseSeq = useMemo(
    () =>
      seqs?.find(
        (sequence) => sequence.file_id === selectedSeq?.reverse_file_id
      ),
    [seqs, selectedSeq?.reverse_file_id]
  );

  const pid = selectProjectId();
  const composite = useCompositeStore({ focusLoop: true });
  const baseRefs = useRef(consensusArray?.map(() => createRef()));
  const baseColors = {
    A: "green",
    T: "red",
    G: "black",
    C: "blue",
    N: "dimgrey",
  };
  const clearLeftTrim = () => {
    const midpoint = Math.floor((consensusArray?.length - 1) / 2);
    baseRefs.current.forEach((ref, index) => {
      if (ref) {
        if (index <= midpoint) {
          const existingBgColor = ref.style.backgroundColor;
          ref.style.background = "";
          if (existingBgColor) {
            ref.style.backgroundColor = existingBgColor;
          }
        }
      }
    });
    setForwardPosition(null);
    setReversePosition(null);
    setLeftTrim(0);
  };
  const clearRightTrim = () => {
    const midpoint = Math.floor((consensusArray?.length - 1) / 2);
    baseRefs.current.forEach((ref, index) => {
      if (ref) {
        if (index > midpoint) {
          const existingBgColor = ref.style.backgroundColor;
          ref.style.background = "";
          if (existingBgColor) {
            ref.style.backgroundColor = existingBgColor;
          }
        }
      }
    });
    setForwardPosition(null);
    setReversePosition(null);
    setRightTrim(0);
  };
  const handleTrim = useCallback(
    (event) => {
      const id = parseInt(event.currentTarget.id);
      const midpoint = Math.floor((consensusArray?.length - 1) / 2);
      const isLeft = id <= midpoint;

      if (isLeft) {
        setLeftTrim(id + 1);
        if (forwardSeq && forwardSeq.trace_file_path) {
          const currentPosition = forwardArray
            .slice(0, id + 1)
            .join("")
            .replaceAll("-", "").length;
          const consensusOffset = selectedSeq.trim_start
            ? selectedSeq.forward_align
                .split("")
                .slice(0, selectedSeq.trim_start)
                .join("")
                .replaceAll("-", "").length
            : 0;
          setForwardPosition(
            currentPosition === 0
              ? forwardSeq.trim_start + currentPosition + consensusOffset
              : forwardSeq.trim_start + currentPosition + consensusOffset - 1
          );
        }

        if (reverseSeq && reverseSeq.trace_file_path) {
          const currentPosition = reverseArray
            .slice(id)
            .join("")
            .replaceAll("-", "").length;
          const consensusOffset = selectedSeq.trim_end
            ? selectedSeq.reverse_align
                .split("")
                .slice(selectedSeq.trim_end)
                .join("")
                .replaceAll("-", "").length
            : 0;
          setReversePosition(
            currentPosition === 0
              ? reverseSeq.trim_start + currentPosition + consensusOffset
              : reverseSeq.trim_start + currentPosition + consensusOffset - 1
          );
        }

        baseRefs.current.forEach((ref, index) => {
          if (ref) {
            const existingBgColor = ref.style.backgroundColor;
            if (index <= id) {
              ref.style.background =
                "linear-gradient(to right, black, black) no-repeat center/100% 1px";
            } else if (index <= midpoint) {
              ref.style.background = "";
            }
            if (existingBgColor) {
              ref.style.backgroundColor = existingBgColor;
            }
          }
        });
      } else {
        setRightTrim(consensusArray?.length - id);
        if (forwardSeq && forwardSeq.trace_file_path) {
          const currentPosition = forwardArray
            .slice(0, id + 1)
            .join("")
            .replaceAll("-", "").length;
          const consensusOffset = selectedSeq.trim_start
            ? selectedSeq.forward_align
                .split("")
                .slice(0, selectedSeq.trim_start)
                .join("")
                .replaceAll("-", "").length
            : 0;
          setForwardPosition(
            currentPosition === 0
              ? forwardSeq.trim_start + currentPosition + consensusOffset
              : forwardSeq.trim_start + currentPosition + consensusOffset - 1
          );
        }
        if (reverseSeq && reverseSeq.trace_file_path) {
          const currentPosition = reverseArray
            .slice(id)
            .join("")
            .replaceAll("-", "").length;
          const consensusOffset = selectedSeq.trim_end
            ? selectedSeq.reverse_align
                .split("")
                .slice(selectedSeq.trim_end)
                .join("")
                .replaceAll("-", "").length
            : 0;
          setReversePosition(
            currentPosition === 0
              ? reverseSeq.trim_start + currentPosition + consensusOffset
              : reverseSeq.trim_start + currentPosition + consensusOffset - 1
          );
        }

        baseRefs.current.forEach((ref, index) => {
          if (ref) {
            const existingBgColor = ref.style.backgroundColor;
            if (index >= id) {
              ref.style.background =
                "linear-gradient(to right, black, black) no-repeat center/100% 1px";
            } else if (index > midpoint) {
              ref.style.background = "";
            }
            if (existingBgColor) {
              ref.style.backgroundColor = existingBgColor;
            }
          }
        });
      }
    },
    [consensusArray?.length, forwardArray, forwardSeq, reverseArray, reverseSeq, selectedSeq?.forward_align, selectedSeq?.reverse_align, selectedSeq?.trim_end, selectedSeq?.trim_start]
  );
  const theme = createTheme({
    components: {
      MuiTableCell: {
        styleOverrides: {
          root: {
            fontSize: 16,
            padding: 3,
          },
        },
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
              backgroundColor: "rgba(0,0,0,.5)",
              WebkitBoxShadow: "0 0 1px rgba(255,255,255,.5)",
            },
          },
        },
      },
    },
  });
  const buttonTheme = createTheme({
    palette: {
      primary: {
        main: blue,
      },
    },
    typography: {
      fontFamily: "poppins",
      textTransform: "none",
      button: {
        textTransform: "none",
        fontFamily: "poppins",
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            boxShadow: "none",
          },
          contained: {
            "&:disabled": {
              color: "darkgrey",
            },
          },
          outlined: {
            color: blue,
            borderColor: blue,
            "&:disabled": {
              borderColor: "grey",
              color: "grey",
            },
          },
          disabled: {},
        },
      },
    },
  });

  const mismatches = useMemo(
    () =>
      forwardArray?.map((base, i) => {
        if (
          forwardArray[i] !== "-" &&
          forwardArray[i] !== "N" &&
          reverseArray[i] !== "-" &&
          reverseArray[i] !== "N" &&
          forwardArray[i] !== reverseArray[i]
        ) {
          return "yellow";
        }
        return "";
      }),
    [forwardArray, reverseArray]
  );
  const forwardCells = useMemo(
    () =>
      forwardArray?.map((base, id) => {
        let lowQuality = false;
        if (forwardSeq && forwardSeq.trace_file_path) {
          const currentPosition = forwardArray
            .slice(0, id + 1)
            .join("")
            .replaceAll("-", "").length;
          const forwardPosition =
            currentPosition === 0
              ? forwardSeq.trim_start + forwardOffset + currentPosition
              : forwardSeq.trim_start + forwardOffset + currentPosition - 1;
          lowQuality =
            (forwardSeq.quality_scores[forwardPosition] < 20 && base !== "-") ||
            base === "N";
        }
        return (
          <TableCell
            padding={"none"}
            sx={{
              textTransform: lowQuality ? "lowercase" : "capitalize",
              color: lowQuality ? "dimgrey" : "black",
              backgroundColor: mismatches[id],
              fontWeight: lowQuality ? "bold" : "normal",
              fontFamily: '"Courier", monospace',
              fontSize: "18px",
            }}
            key={id}
            className={JSON.stringify(id)}
            id={id}
          >
            {base}
          </TableCell>
        );
      }),
    [forwardArray, forwardOffset, forwardSeq, mismatches]
  );

  /**
   * Memoized array of TableCell React elements representing the reverse sequence bases.
   * Each cell is styled based on base quality and mismatch status.
   *
   * - Bases with low quality scores (< 20) or 'N' are rendered in lowercase, bold, and dim grey.
   * - Other bases are rendered in capitalized, normal weight, and black.
   * - Background color is determined by the `mismatches` array.
   * - Uses monospace font and fixed font size.
   *
   * Dependencies:
   *   - reverseArray: Array of base characters for the reverse sequence.
   *   - reverseSeq: Object containing trace file path, quality scores, and trim start.
   *   - reverseOffset: Numeric offset to apply to the sequence position.
   *   - mismatches: Array of background colors for each base.
   *
   * @type {React.ReactNode[]}
   */
  const reverseCells = useMemo(
    () =>
      reverseArray?.map((base, id) => {
        let lowQuality = false;
        if (reverseSeq && reverseSeq.trace_file_path) {
          const currentPosition = reverseArray
            .slice(id)
            .join("")
            .replaceAll("-", "").length;
          const reversePosition =
            currentPosition === 0
              ? reverseSeq.trim_start + reverseOffset + currentPosition
              : reverseSeq.trim_start + reverseOffset + currentPosition - 1;
          lowQuality =
            (reverseSeq.quality_scores[reversePosition] < 20 && base !== "-") ||
            base === "N";
        }
        return (
          <TableCell
            padding={"none"}
            key={id}
            id={id}
            sx={{
              textTransform: lowQuality ? "lowercase" : "capitalize",
              color: lowQuality ? "dimgrey" : "black",
              backgroundColor: mismatches[id],
              fontWeight: lowQuality ? "bold" : "normal",
              fontFamily: '"Courier", monospace',
              fontSize: "18px",
            }}
          >
            {base}
          </TableCell>
        );
      }),
    [reverseArray, mismatches, reverseOffset, reverseSeq]
  );

  const consensusCells = useMemo(
    () =>
      consensusArray?.map((base, id) => (
        <CompositeItem
          id={id}
          key={id}
          padding={"none"}
          className={id <= 15 ? `cons-tour-item-${id}` : ""}
          style={{
            color: baseColors[base],
            backgroundColor: mismatches[id],
            cursor: "pointer",
            fontFamily: '"Courier", monospace',
            fontSize: "18px",
          }}
          render={<TableCell onClick={handleTrim} height="50px"></TableCell>}
          ref={(el) => (baseRefs.current[id] = el)}
        >
          {base}
        </CompositeItem>
      )),
    [consensusArray, baseColors, handleTrim, mismatches]
  );
  const dispatch = useAppDispatch();
  const [undoTrim] = useUndoTrimMutation();
  const [trimSequence, ...other] = useTrimSequenceMutation();
  const projectState = api.endpoints.getProject.useQueryState();

  if (!selectedSeq) {
    return "";
  }

  const handleRevertOriginal = async () => {
    let resp;
    try {
      resp = await undoTrim({ pid: pid, file_id: selectedSeq?.file_id });
    } catch (err) {
      dispatch(showSnackbar(`Failed: ${resp.data.message}`, "error"));
    }
  };
  const handleSaveTrim = async () => {
    let resp;
    try {
      resp = await trimSequence({
        pid: pid,
        file_id: selectedSeq?.file_id,
        left_trim: leftTrim,
        right_trim: rightTrim,
      });
      clearLeftTrim();
      clearRightTrim();
    } catch (err) {
      dispatch(showSnackbar(`Failed:${resp.data.message}`, "error"));
      console.error("Failed", err);
    }
  };

  return (
    <ThemeProvider theme={buttonTheme}>
      <Box my={2}>
        <CompositeProvider>
          <Stack direction={"row"} className="cons-tour-trimmer" sx={{}}>
            <ThemeProvider theme={theme}>
              <TableContainer
                sx={{ maxWidth: "20%", minWidth: "120px", paddingRight: 1 }}
              >
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell
                        padding={"none"}
                        sx={{ fontFamily: "poppins", fontWeight: "400" }}
                      >
                        {selectedSeq.forward_display_name}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        padding={"none"}
                        sx={{
                          fontFamily: "poppins",
                          fontWeight: "400",
                          textWrap: "nowrap",
                        }}
                      >
                        {selectedSeq.reverse_display_name}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        sx={{ fontFamily: "poppins", height: "50px" }}
                        padding="none"
                      >
                        Consensus
                      </TableCell>
                    </TableRow>
                  </TableHead>
                </Table>
              </TableContainer>
              <TableContainer
                className="scrolling"
                sx={{ overflowX: "auto", fontFamily: '"Courier", monospace' }}
              >
                <Composite
                  store={composite}
                  autoFocus
                  role="row"
                  aria-label="Consensus Trim"
                >
                  <Table>
                    <TableHead>
                      <TableRow
                        className="consensus"
                        sx={{ fontFamily: '"Courier", monospace' }}
                      >
                        {projectState.status === "pending" ? (
                          <TableCell colSpan={forwardArray?.length}>
                            <Skeleton></Skeleton>
                          </TableCell>
                        ) : (
                          forwardCells
                        )}
                      </TableRow>
                      <TableRow className="consensus">
                        {projectState.status === "pending" ? (
                          <TableCell colSpan={reverseArray?.length}>
                            <Skeleton></Skeleton>
                          </TableCell>
                        ) : (
                          reverseCells
                        )}
                      </TableRow>
                      <TableRow
                        style={{ overflowX: "auto" }}
                        className="consensus cons-tour-item"
                      >
                        {projectState.status === "pending" ? (
                          <TableCell
                            sx={{ height: "50px" }}
                            colSpan={consensusArray?.length}
                          >
                            <Skeleton></Skeleton>
                          </TableCell>
                        ) : (
                          consensusCells
                        )}
                      </TableRow>
                    </TableHead>
                  </Table>
                </Composite>
              </TableContainer>
            </ThemeProvider>
            <CssBaseline />
          </Stack>
          <Stack
            direction={{
              xs: "column-reverse",
              sm: "column-reverse",
              md: "row",
              lg: "row",
              xl: "row",
            }}
            sx={{
              flex: "auto",
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            <StatsSection
              selectedSeq={selectedSeq}
              forwardSeq={forwardSeq}
              reverseSeq={reverseSeq}
              consensusArray={consensusArray}
              leftTrim={leftTrim}
              rightTrim={rightTrim}
              forwardPosition={forwardPosition}
              reversePosition={reversePosition}
              clearLeftTrim={clearLeftTrim}
              clearRightTrim={clearRightTrim}
            ></StatsSection>

            <Stack>
              <Stack direction={"row"} sx={{ justifyContent: "flex-end" }}>
                <IconButton
                  className="cons-tour-arrows"
                  aria-label="jump to sequence start"
                  onClick={() => composite.move(composite.first())}
                  size="small"
                  sx={{ color: darkBlue }}
                >
                  <Icon icon="jumpToLeft"></Icon>
                </IconButton>
                <IconButton
                  className="cons-tour-arrows2"
                  aria-label="jump to sequence end"
                  onClick={() => composite.move(composite.last())}
                  size="small"
                  sx={{ color: darkBlue }}
                >
                  <Icon icon="jumpToRight"></Icon>
                </IconButton>
              </Stack>

              {isProjectOwner && (
                <Stack
                  direction={"row"}
                  gap={1}
                  justifyContent={"end"}
                  py={2}
                  sx={{
                    height: "fit-content",
                    width: { xs: "100%", sm: "auto" },
                    minWidth: "fit-content",
                  }}
                >
                  <ButtonTooltip
                    enableConditions
                    loading={false}
                    conditionTest={
                      selectedSeq?.trim_start > 0 && selectedSeq?.trim_end > 0
                    }
                    onClick={handleRevertOriginal}
                    tooltipProps={{
                      title: "This is the original sequence.",
                    }}
                    buttonProps={{
                      className: "cons-tour-revert",
                      size: "small",
                      sx: {
                        fontFamily: "poppins",
                        textTransform: "none",
                        boxShadow: "none",
                        flex: "0 1 130px",
                        minWidth: "130px",
                        color:
                          selectedSeq?.trim_start === 0 &&
                          selectedSeq?.trim_end === 0
                            ? "grey"
                            : "",
                      },
                      variant: "text",
                      loadingIndicator: "Loading...",
                    }}
                  >
                    Revert to Original
                  </ButtonTooltip>
                  <ButtonTooltip
                    enableConditions
                    loading={other.isLoading}
                    conditionTest={leftTrim > 0 || rightTrim > 0}
                    onClick={handleSaveTrim}
                    tooltipProps={{
                      title: "Select bases to trim.",
                    }}
                    buttonProps={{
                      className: "cons-tour-save",
                      size: "small",
                      variant: "contained",
                      disableElevation: true,
                      sx: {
                        fontFamily: "poppins",
                        textTransform: "none",
                        boxShadow: "none",
                        flex: "0 1 130px",
                      },
                    }}
                  >
                    Save Trim
                  </ButtonTooltip>
                </Stack>
              )}
            </Stack>
          </Stack>
        </CompositeProvider>
      </Box>
    </ThemeProvider>
  );
}

function StatsSection(props) {
  const {
    forwardSeq,
    reverseSeq,
    consensusArray,
    leftTrim,
    rightTrim,
    forwardPosition,
    reversePosition,
    clearLeftTrim,
    clearRightTrim,
  } = props;
  return (
    <Stack
      direction={{ md: "row", xs: "column" }}
      py={1}
      justifyContent={"start"}
      gap={1}
      sx={{ flexWrap: "wrap", flexGrow: 1 }}
    >
      <Stack className="cons-tour-length" direction={"column"} gap={"10px"}>
        <Stack direction="row" columnGap={1} sx={{ color: "black" }}>
          <Typography fontSize={".9em"} fontWeight="500" lineHeight={2}>
            Consensus Length:
          </Typography>
          <Typography fontSize={".9em"} lineHeight={2}>
            {consensusArray?.length}&nbsp;bp
          </Typography>
        </Stack>
        <Stack direction="row" columnGap={1} sx={{ color: "black" }}>
          <Typography
            fontWeight="500"
            lineHeight={2}
            fontSize={".9em"}
            textAlign={"left"}
          >
            Trimmed Consensus Length:
          </Typography>
          <Typography fontSize={".9em"} lineHeight={2}>
            {consensusArray?.length - leftTrim - rightTrim}&nbsp;bp
          </Typography>
        </Stack>
        <Stack
          direction={"row"}
          sx={{ color: "black" }}
          alignItems={"center"}
          textAlign={"left"}
        >
          <Stack direction={"row"} columnGap={1} width={"160px"}>
            <Typography fontSize={".9em"} fontWeight="500" lineHeight={2}>
              Left Trim:
            </Typography>
            <Typography fontFamily={"poppins"} fontSize={".9em"} lineHeight={2}>
              {leftTrim}
            </Typography>
          </Stack>
          <Button
            className="cons-tour-clear"
            size="small"
            disabled={leftTrim === 0}
            variant="outlined"
            onClick={clearLeftTrim}
            sx={{ width: "94px" }}
          >
            Clear Left
          </Button>
        </Stack>
        <Stack
          direction={"row"}
          sx={{ color: "black" }}
          alignItems={"center"}
          textAlign={"left"}
        >
          <Stack direction={"row"} columnGap={1} width={"160px"}>
            <Typography
              fontFamily={"poppins"}
              fontSize={".9em"}
              fontWeight="500"
              lineHeight={2}
            >
              Right Trim:
            </Typography>
            <Typography fontFamily={"poppins"} fontSize={".9em"} lineHeight={2}>
              {rightTrim}
            </Typography>
          </Stack>
          <Button
            className="cons-tour-clear2"
            size="small"
            disabled={rightTrim === 0}
            variant="outlined"
            onClick={clearRightTrim}
            sx={{ width: "94px" }}
          >
            Clear Right
          </Button>
        </Stack>
      </Stack>
      <Stack direction={"row"} gap={1} className="cons-tour-abi">
        <Box>
          {forwardSeq && forwardPosition !== null && (
            <Box
              minHeight={240}
              p={1}
              sx={{
                border: "1px solid black",
                borderRadius: 1,
                my: 2,
                width: "fit-content",
                minWidth: "118px",
              }}
            >
              <Typography>Forward ABI</Typography>

              <ABIViewer
                key={`${forwardPosition}`}
                selectedData={forwardSeq}
                pos={forwardPosition}
              />
            </Box>
          )}
        </Box>
        <Box>
          {reverseSeq && reversePosition !== null && (
            <Box
              minHeight={240}
              p={1}
              sx={{
                border: "1px solid black",
                borderRadius: 1,
                my: 2,
                width: "fit-content",
                minWidth: "118px",
              }}
            >
              <Typography>Reverse ABI</Typography>
              <ABIViewer
                key={`${reversePosition}`}
                selectedData={reverseSeq}
                pos={reversePosition}
                reverse={true}
              />
            </Box>
          )}
        </Box>
      </Stack>
    </Stack>
  );
}
