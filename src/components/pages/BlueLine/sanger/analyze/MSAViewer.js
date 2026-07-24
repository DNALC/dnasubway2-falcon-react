import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import "./msa.css";
import { Undo } from "@mui/icons-material";
import {
  useTrimMuscleMutation,
  useUndoMuscleTrimMutation,
  useLazyGetAlignmentFileQuery,
} from "features/api/blueSlice.ts";
import { selectIsProjectOwner } from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import html2canvas from "html2canvas";
import ContentCutIcon from "@mui/icons-material/ContentCut";

export default function MSAViewer({ data }) {
  const {
    sequences: sequenceData,
    consensus,
    left_trim: alignStart,
  } = data;

  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.up("sm"));
  const isMd = useMediaQuery(theme.breakpoints.up("md"));
  const isLg = useMediaQuery(theme.breakpoints.up("lg"));
  const isXl = useMediaQuery(theme.breakpoints.up("xl"));
  const BP_PER_ROW = isXl ? 50 : isLg ? 45 : isMd ? 35 : isSm ? 20 : 10;
  const BP_PER_PAGE = BP_PER_ROW * 20;
  const [trimStart, setTrimStart] = useState(
    data.left_trim ? data.left_trim : -1
  );
  const [trimEnd, setTrimEnd] = useState(
    data.right_trim ? data.right_trim : -1
  );
  const dispatch = useAppDispatch();
  const [trimMuscleSave] = useTrimMuscleMutation();
  const [undoTrim] = useUndoMuscleTrimMutation();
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
    if (firstIndex > 0 || lastIndex > 0) {
      try {
        await trimMuscleSave({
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
        await undoTrim({ muscle_data_id: data.id });
        dispatch(showSnackbar("MUSCLE trim has been undone."));
      } catch (err) {
        dispatch(showSnackbar("Failed: An error occurred.", "error"));
      }
    }
  };
  useEffect(() => {
    setCurrentPage(0);
    if (data.left_trim !== 0 || data.right_trim !== 0) {
      setTrimStart(data.left_trim ?? -1);
      setTrimEnd(data.right_trim ?? -1);
    }
  }, [data.left_trim, data.right_trim]);
  const isProjectOwner = selectIsProjectOwner();

  const speciesNames = useMemo(
    () => Object.keys(sequenceData),
    [sequenceData]
  );

  const totalSeqLength = consensus.length;
  const totalPages = Math.ceil(totalSeqLength / BP_PER_PAGE);

  const [currentPage, setCurrentPage] = useState(0);
  useEffect(() => {
    if (currentPage >= totalPages) {
      setCurrentPage(Math.max(0, totalPages - 1));
    }
  }, [totalPages, currentPage]);

  const isColumnVaried = useMemo(() => {
    const varied = new Array(totalSeqLength).fill(false);

    for (let col = 0; col < totalSeqLength; col++) {
      const consensusChar = consensus[col];

      for (const species of speciesNames) {
        const raw = sequenceData[species][col];
        const effective = raw === "" ? consensusChar : raw;

        if (effective !== consensusChar) {
          varied[col] = true;
          break;
        }
      }
    }

    return varied;
  }, [speciesNames, sequenceData, consensus, totalSeqLength]);

  const pageChunks = useMemo(() => {
    const startIdx = currentPage * BP_PER_PAGE;
    const endIdx = Math.min(startIdx + BP_PER_PAGE, totalSeqLength);

    const chunks = [];

    for (
      let chunkStart = startIdx;
      chunkStart < endIdx;
      chunkStart += BP_PER_ROW
    ) {
      chunks.push({
        start: chunkStart,
        end: Math.min(chunkStart + BP_PER_ROW, endIdx),
      });
    }

    return chunks;
  }, [currentPage, totalSeqLength, BP_PER_ROW]);

  return (
    <Box>
      {isProjectOwner && false && (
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
            {trimStart === -1 && trimEnd === -1
              ? "Auto Trim"
              : "Undo Trim"}
          </Button>
        </Box>
      )}
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1,
          bgcolor: 'background.paper',
          borderBottom: "1px solid",
          borderColor: "divider",
          pt: 2,
          pb: 2,
          px: 2,
          mb: 2,
        }}
      >
        {totalPages > 1 && (
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            justifyContent="center"
          >
            <Button
              variant="outlined"
              disabled={currentPage === 0}
              onClick={() =>
                setCurrentPage((p) => p - 1)
              }
            >
              Previous
            </Button>

            <Typography>
              Page {currentPage + 1} of {totalPages}
            </Typography>

            <Button
              variant="outlined"
              disabled={currentPage === totalPages - 1}
              onClick={() =>
                setCurrentPage((p) => p + 1)
              }
            >
              Next
            </Button>
          </Stack>
        )}
      </Box>
      <Box sx={{ px: 2, pb: 2 }}>
        {pageChunks.map((chunk) => (
          <Box key={chunk.start}>
            <Typography
              variant="subtitle1"
              sx={{
                mb: 1,
                ml: { xs: "100px", sm: "140px", md: "180px", lg: "250px" },
                fontFamily: "monospace",
                fontSize: "1rem",
                fontWeight: 600,
                color: "text.secondary"
              }}
            >
              Positions {chunk.start + alignStart + 1} to{" "}
              {chunk.end + alignStart}
            </Typography>

            {speciesNames.map((species) => (
              <Box
                key={species}
                sx={{
                  display: "flex",
                  mb: 0.5,
                }}
              >
                <Typography
                  sx={{
                    width: { xs: 100, sm: 140, md: 180, lg: 250 },
                    fontSize: "0.9rem",
                    fontFamily: "monospace",
                    flexShrink: 0,
                    overflow: "scroll",
                    whiteSpace: "nowrap",
                  }}
                >
                  {species}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    fontFamily: "monospace",
                  }}
                >
                  {Array.from(
                    { length: chunk.end - chunk.start },
                    (_, offset) => {
                      const i = chunk.start + offset;

                      const consensusChar = consensus[i];
                      const raw = sequenceData[species][i];
                      const displayChar =
                        raw === "" ? consensusChar : raw;

                      return (
                        <Box
                          key={i}
                          className={[
                            "cell",
                            displayChar === "-"
                              ? "gap"
                              : `base-${displayChar.toUpperCase()}`,
                            isColumnVaried[i]
                              ? "highlight"
                              : "",
                          ].join(" ")}
                          sx={{
                            width: 18,
                            textAlign: "center",
                            fontFamily: "monospace",
                          }}
                        >
                          {displayChar}
                        </Box>
                      );
                    }
                  )}
                </Box>
              </Box>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
