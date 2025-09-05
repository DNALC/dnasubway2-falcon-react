import React, { useEffect, useRef, useState } from "react";

import Select, { components, MenuListProps } from "react-select";

import { Box, Button, Stack, useTheme } from "@mui/material";
import { blue, darkBlue, medGrey } from "../../components/Colors.js";

import SelectLabel from "../../components/SelectLabel.js";
import InfoAlert from "../../components/InfoAlert.js";
import { ButtonTooltip } from "components/pages/ButtonTooltip.js";
import { BlastViewGrid } from "./BlastViewGrid.js";
import { Icon } from "components/pages/Icons.js";
import {
  selectNano,
  selectProjectId,
  sequences,
  selectIsProjectOwner,
} from "features/api/apiSlice.ts";
import { createSelector } from "@reduxjs/toolkit";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import {
  useBlastSequenceMutation,
  useGetRefsQuery,
} from "features/api/blueSlice.ts";
import { showSnackbar } from "features/api/snackbarActions.js";

function MenuList(props) {
  // const ref=useRef(null);
  const [childRefs, setChildRefs] = useState([]);
  const [nodesArray, setNodesArray] = useState([]);

  const children = props?.children;

  const ids = props?.children?.map((item) => item?.key);
  const element = document.getElementById("react-select-7-listbox");

  const scroll = (e) => {
    const index = 1;
    e.stopPropagation();
    e.preventDefault();
    document.body.style.position = "fixed!important";
    const node = element.querySelector(`#${ids[index]}-heading`);
    console.log(node);
    if (node) {
      node.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "center",
      });
    }
  };

  // console.log(childrenWithRefs)

  const nodes = document.querySelector(`#${ids[0]}-heading`);

  // console.log(nodes)
  // console.log(ids)
  return (
    <div>
      <div style={{ position: "sticky" }}>MenuList </div>
      <Button onClick={scroll} tabIndex={-1} sx={{}}>
        Sample
      </Button>
      <components.MenuList {...props}>{props.children}</components.MenuList>
    </div>
  );
}
function Group(props) {
  return (
    <div>
      <components.Group {...props}></components.Group>
    </div>
  );
}

function GroupHeading(props) {
  return <components.GroupHeading {...props} />;
}

/**
 * BlastUI is a React component that provides a user interface for selecting and running BLAST (Basic Local Alignment Search Tool) jobs on DNA sequence reads.
 *
 * Features:
 * - Allows users to select one or more sequence reads from grouped options (e.g., Consensus, Imported, Nanopore, Sample, Uploaded, Pasted, Saved, Bold, GenBank).
 * - Disables selection of reads that already have an associated BLAST job.
 * - Initiates a BLAST job for the selected reads and displays loading state during processing.
 * - Displays an informational alert about the expected processing time.
 * - Integrates with Redux for state management and dispatches notifications on errors.
 * - Utilizes custom UI components such as SelectLabel, ButtonTooltip, InfoAlert, and BlastViewGrid.
 *
 * @component
 * @returns {JSX.Element} The rendered BlastUI component.
 */
export default function BlastUI() {
  const [selected, setSelected] = useState([]);
  const theme = useTheme();
  const [loading, setLoading] = useState();
  const pid = selectProjectId();
  const isProjectOwner = selectIsProjectOwner();
  const seqs = sequences();
  const nano = useAppSelector(selectNano) || [];

  const [blastSequence, { ...other }] = useBlastSequenceMutation();
  const dispatch = useAppDispatch();
  const handleChange = (blastSelect) => {
    setSelected(blastSelect.map((item) => item.value));
  };
  const selectRef = useRef(null);
  const clearValue = () => {
    selectRef.current?.clearValue();
  };
  const handleBlast = async () => {
    let resp;
    try {
      resp = await blastSequence({ pid: pid, file_id: selected });
    } catch (err) {
      dispatch(showSnackbar("Failed: An error occurred."));
    }
    setLoading(true);
  };
  const filteredSequences = seqs?.filter(
    (seq) => !seq.consensus_id && seq.sequence
  );

  //sorts by whether or not a blast job was already done
  const blastOptions = filteredSequences
    ? filteredSequences
        ?.sort(function (x, y) {
          return !y.blast_job - !x.blast_job;
        })
        ?.map((item) => ({
          value: item.file_id,
          label: item.display_name,
          source: item.source,
          blastJob: item.blast_job,
        }))
    : {};

  const refOptions = blastOptions?.filter(
    (item) => item.source === "reference"
  );
  const sampleOptions = blastOptions?.filter(
    (item) => item.source === "sample"
  );
  const importOptions = blastOptions?.filter(
    (item) => item.source === "import"
  );
  const nanoporeOptions = blastOptions?.filter(
    (item) => item.source === "nanopore"
  );
  const consensusOptions = blastOptions?.filter(
    (item) => item.source === "consensus"
  );
  const uploadOptions = blastOptions?.filter(
    (item) => item.source === "upload"
  );
  const boldOptions = blastOptions?.filter((item) => item.source === "bold");
  const pasteOptions = blastOptions?.filter((item) => item.source === "paste");
  const savedOptions = blastOptions?.filter((item) => item.source === "saved");
  const genbankOptions = blastOptions?.filter(
    (item) => item.source === "genbank"
  );
  const groupedOptions = [
    { label: "Consensus", options: consensusOptions },
    { label: "Imported", options: importOptions },
    { label: "Nanopore", options: nanoporeOptions },
    { label: "Sample", options: sampleOptions },
    { label: "Uploaded", options: uploadOptions },
    { label: "Pasted", options: pasteOptions },
    { label: "Saved", options: savedOptions },
    { label: "Bold", options: boldOptions },
    { label: "GenBank", options: genbankOptions },
  ];
  // console.log(blastOptions, nanoporeOptions)

  const selectedId = selected?.length === 1 ? selected[0] : undefined;
  const allSelectedRun =
    selected && selected?.length > 0
      ? selected.every((id) => {
          const selection = seqs.find((itm) => itm.file_id === id);
          return selection?.blast_job ?? false;
        })
      : false;
  const allSelectedDone =
    selected && selected?.length > 0
      ? selected.every((id) => {
          const selection = seqs.find((itm) => itm.file_id === id);
          return selection?.blast_results ?? false;
        })
      : false;
  const currentSequence = seqs.find((item) => item.file_id === selectedId);
  const loadingClear = () => {
    setLoading(false);
    clearValue();
  };
  useEffect(() => {
    {
      !allSelectedDone && allSelectedRun
        ? setLoading(true)
        : allSelectedDone
        ? loadingClear()
        : setLoading(false);
    }

    setLoading(false);
  }, [allSelectedDone, allSelectedRun]);
  const conditionTest = selected?.length > 0;

  if (!isProjectOwner) return <BlastViewGrid />;

  return (
    <Stack direction={"column"} width={"100%"}>
      {/* <FormControl fullWidth>  */}
      <SelectLabel children={"Select reads to BLAST"}></SelectLabel>
      <Stack gap={2} direction={{ xs: "column", sm: "row" }} width={"100%"}>
        <Select
          styles={{
            container: (base) => ({
              ...base,
              fontFamily: "poppins",
              width: "100%",
              color: darkBlue,
            }),
            control: (base) => ({
              ...base,
              minHeight: "44px",
            }),
            placeholder: (base) => ({
              ...base,
            }),
            valueContainer: (base) => ({
              ...base,
              maxWidth: "100%",
              overflow: "hidden",
              height: "100%",
            }),
            groupHeading: (base) => ({
              ...base,
              color: darkBlue,
              background: medGrey,
              fontSize: "14px",
              marginTop: 0,
              paddingTop: "6px",
              paddingBottom: "6px",
            }),
          }}
          theme={(theme) => ({
            ...theme,
            colors: {
              ...theme.colors,
              primary: darkBlue,
            },
          })}
          ref={selectRef}
          closeMenuOnSelect={false}
          isMulti={true}
          blurInputOnSelect={false}
          name="blastSelect"
          isClearable={false}
          onChange={handleChange}
          options={groupedOptions}
          isOptionDisabled={(option) => option.blastJob}
          hideSelectedOptions={false}
        ></Select>
        <Box
          alignContent={"end"}
          display={"flex"}
          sx={{ display: "flex", justifyContent: "end" }}
        >
          <Box sx={{ justifyContent: "flex-end", display: "flex" }}>
            <ButtonTooltip
              enableConditions
              conditionTest={conditionTest}
              loading={loading}
              onClick={handleBlast}
              buttonProps={{ sx: { height: "44px" } }}
              tooltipProps={{ title: "Select sequences to BLAST" }}
            >
              BLAST
            </ButtonTooltip>
          </Box>
        </Box>
      </Stack>

      <InfoAlert>This process can take up to 60 seconds</InfoAlert>

      <BlastViewGrid />
    </Stack>
  );
}
