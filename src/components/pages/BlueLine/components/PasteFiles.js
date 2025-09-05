import { Button, Box, Stack, TextareaAutosize, TextField } from "@mui/material";
import Flex from "components/common/Flex";
import React, { useContext, useState } from "react";
import {
  Card,
  Row,
  Col,
  Form,
  useAccordionButton,
  AccordionContext,
  Accordion,
  AccordionCollapse,
} from "react-bootstrap";
import { blue } from "./Colors";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { selectProjectId } from "features/api/apiSlice.ts";
import { usePasteFileMutation } from "features/api/blueSlice.ts";

/**
 * PasteFiles is a React functional component that provides a textarea for users to paste DNA sequences in FASTA format.
 * Upon submission, it uploads the pasted sequences to the server associated with the current project.
 * Displays a success or error snackbar notification based on the upload result.
 *
 * @component
 * @returns {JSX.Element} The rendered PasteFiles component.
 */
const PasteFiles = () => {
  const [fastaContent, setFastaContent] = useState("");
  const pid = selectProjectId();
  const [pasteFile, { ...pasteOther }] = usePasteFileMutation();
  const dispatch = useAppDispatch();
  const handleSubmit = async () => {
    try {
      const data = await pasteFile({
        pid: pid,
        fasta_content: fastaContent,
      }).unwrap();
      if (data?.status === "success") {
        setFastaContent("");
        if (data?.warnings?.length > 0) {
          dispatch(
            showSnackbar(data.warnings, "warning")
          );
        } else {
          dispatch(
            showSnackbar("Your entered sequences have been uploaded.", "success")
          );
        }
      } else {
        dispatch(
          showSnackbar(
            data?.error?.data.error || "Failed to upload pasted sequences.",
            "error"
          )
        );
      }
    } catch (err) {
      if (err?.data?.warnings?.length > 0) {
        dispatch(
          showSnackbar(
            err.data.warnings,
            "error"
          )
        );
      } else {
        dispatch(
          showSnackbar(
            err?.data?.error || "Failed to upload pasted sequences.",
            "error"
          )
        );
      }
    }
  };

  return (
    <Stack direction={"column"} pt={2}>
      <TextareaAutosize
        minRows={5}
        maxRows={5}
        placeholder="Paste sequence(s) here in FASTA format"
        aria-label="paste text"
        value={fastaContent}
        onChange={(e) => setFastaContent(e.target.value)}
        label="Paste Sequence"
        sx={{ width: "100%" }}
      ></TextareaAutosize>

      <Box sx={{ mt: 2, display: "flex", justifyContent: "end" }}>
        <Button
          onClick={handleSubmit}
          className="align-content-center "
          component="label"
          role={undefined}
        >
          Submit
        </Button>
      </Box>
    </Stack>
  );
};

export default PasteFiles;
