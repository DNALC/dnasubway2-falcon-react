import {
  Box,
  Button,
  FormHelperText,
  GlobalStyles,
  Stack,
  Typography,
} from "@mui/material";
import React, {
  useRef,
  useState,
  useEffect,
  forwardRef,
  useContext,
  useMemo,
} from "react";
import Select from "react-select";
import { blue, darkBlue, lightGrey, medGrey } from "./Colors";
import SelectLabel from "./SelectLabel";
import AlertSnackbar from "./AlertSnackbar";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { PlaylistAdd } from "@mui/icons-material";
import {
  api,
  useUploadReferenceSetMutation,
  useGetProjectQuery,
  selectSequencingType,
  selectProjectId,
} from "features/api/apiSlice.ts";
import {
  apiBlueLine,
  useGetNanoSamplesQuery,
  useGetRefsQuery,
  useGetSamplesQuery,
  useUploadNanoSampleSetMutation,
} from "features/api/blueSlice.ts";
import { useSelector } from "react-redux";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";

/**
 * NOT USED
 *
 * Old display for select sample sets and reference data.
 */

const TypeSelect = forwardRef((props, ref) => {
  const { handleTypeChange, typeOptions, ...other } = props;
  return (
    <div>
      <SelectLabel children="Select Project Type"></SelectLabel>

      <Select
        ref={ref}
        styles={{
          container: (base) => ({
            ...base,
            fontFamily: "poppins",
            color: darkBlue,
          }),
          control: (base) => ({
            ...base,
            height: "44px",
          }),
          placeholder: (base) => ({
            ...base,
          }),
          option: (base) => ({
            ...base,
          }),
        }}
        theme={(theme) => ({
          ...theme,
          colors: {
            ...theme.colors,
            primary: darkBlue,
          },
        })}
        isMulti={false}
        style={{ fontFamily: "poppins" }}
        isSearchable={false}
        name="projectType"
        onChange={handleTypeChange}
        options={typeOptions}
      ></Select>
    </div>
  );
});
const noOptionsMessage = () => {
  return (
    <Typography color="textPrimary" variant="body2">
      *Select a project type above to view sample sets and reference data*
    </Typography>
  );
};
const SampleSelect = forwardRef((props, ref) => {
  const { handleSelectClick, handleSampleChange, groupedOptions, ...other } =
    props;
  const currentOptions = groupedOptions;

  return (
    <div>
      <SelectLabel
        children={"Select Sample Sets & Reference Data"}
      ></SelectLabel>

      <Select
        ref={ref}
        styles={{
          container: (base) => ({
            ...base,
            fontFamily: "poppins",
            color: darkBlue,
          }),
          control: (base) => ({
            ...base,
            minHeight: "44px",
          }),
          placeholder: (base) => ({
            ...base,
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
        blurInputOnSelect={false}
        isMulti={true}
        closeMenuOnSelect={false}
        isSearchable={false}
        name="referenceData"
        noOptionsMessage={noOptionsMessage}
        onChange={handleSampleChange}
        hideSelectedOptions={false}
        options={currentOptions}
        // value={type==='nanopore'?nanoValue:value}
      ></Select>
    </div>
  );
});
const SampleNanoSelect = forwardRef((props, ref) => {
  const {
    handleSelectClick,
    handleSampleChange,
    nanoGroupedOptions,
    ...other
  } = props;
  const currentOptions = nanoGroupedOptions;

  return (
    <div>
      <SelectLabel
        children={"Select Sample Sets & Reference Data"}
      ></SelectLabel>

      <Select
        ref={ref}
        styles={{
          container: (base) => ({
            ...base,
            fontFamily: "poppins",
            color: darkBlue,
          }),
          control: (base) => ({
            ...base,
            minHeight: "44px",
          }),
          placeholder: (base) => ({
            ...base,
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
        blurInputOnSelect={false}
        isMulti={true}
        closeMenuOnSelect={false}
        isSearchable={false}
        name="referenceData"
        noOptionsMessage={noOptionsMessage}
        onChange={handleSampleChange}
        hideSelectedOptions={false}
        options={currentOptions}
        // value={type==='nanopore'?nanoValue:value}
      ></Select>
    </div>
  );
});

export default function SelectReactSelect() {
  const focusRef = useRef(null);
  const sampleRef = useRef(null);

  // const [refData, setRefData] = useState(null);
  const seqType = selectSequencingType();
  const pid = selectProjectId();

  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState("");
  const [selectedSamples, setSelectedSamples] = useState([]);
  const [selectedRefs, setSelectedRefs] = useState([]);
  const [selectedNano, setSelectedNano] = useState([]);
  const [open, setOpen] = React.useState(false);
  const [severity, setSeverity] = useState("");
  const [children, setChildren] = useState("");
  const [key, setKey] = useState(null);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  // const searchParams = new URLSearchParams(document.location.search);
  // const pid = searchParams.get("pid");

  const refData = apiBlueLine.endpoints.getRefs.useQueryState()?.data || [];
  const sampleData =
    apiBlueLine.endpoints.getSamples.useQueryState()?.data || [];
  const nanoData =
    apiBlueLine.endpoints.getNanoSamples.useQueryState()?.data || [];

  const allTypes = [
    ...new Set([
      ...Object.keys(sampleData || {}),
      ...Object.keys(refData || {}),
    ]),
  ];

  const typeOptions = allTypes.map((item) => ({ value: item, label: item }));
  const dispatch = useAppDispatch();

  const [uploadReferenceSet, { isLoading, error, isSuccess, isError }] =
    useUploadReferenceSetMutation();
  const [uploadNanoSampleSet, { isLoadingNano }] =
    useUploadNanoSampleSetMutation();
  const onClick = async () => {
    let resp;

    if (selectedNano.length > 0) {
      try {
        resp = await uploadNanoSampleSet({ pid: pid, set_id: selectedNano });

        resp?.data?.results[0]?.data?.sequences_added
          ? dispatch(
              showSnackbar(
                `Reference and/or sample data successfully added.`,
                "success"
              )
            )
          : dispatch(
              showSnackbar(
                `These files already exist in your project.`,
                "success"
              )
            );
      } catch (err) {
        dispatch(showSnackbar(`Failed:${resp?.data?.message}`, "error"));
        console.error("Failed", err);
      }
    }
    if (selectedRefs.length > 0 || selectedSamples.length > 0) {
      try {
        resp = await uploadReferenceSet({
          pid: pid,
          reference_id: selectedRefs,
          sample_id: selectedSamples,
        }).unwrap();
        !resp?.status
          ? dispatch(
              showSnackbar(
                `Reference and/or sample data successfully added.`,
                "success"
              )
            )
          : dispatch(
              showSnackbar(
                `These files already exist in your project.`,
                "success"
              )
            );
      } catch (err) {
        dispatch(showSnackbar(`Failed:${resp?.data?.message}`, "error"));
        console.error("Failed", err);
      }
    }
    // if (resp && !resp.error && resp.status !== "error") {
    //     setKey(new Date().getTime())
    //     setSeverity('success')
    //     setChildren('Reference and/or sample data successfully added.')
    //     handleOpen()
    // }
  };

  const handleClick = () => {
    onClick();
    // dispatch(showSnackbar("Success!", 'success'))
  };

  const handleTypeChange = (selected) => {
    setSelectedType(selected.value);
  };
  const handleSampleChange = (selected) => {
    const samples = selected
      .filter((obj) => obj.value.startsWith("sample-"))
      .map((obj) => {
        const match = obj.value.match(/sample-(\d+)/);
        return match ? parseInt(match[1]) : null;
      })
      .filter((value) => value !== null);
    const refs = selected
      .filter((obj) => obj.value.startsWith("ref-"))
      .map((obj) => {
        const match = obj.value.match(/ref-(\d+)/);
        return match ? parseInt(match[1]) : null;
      })
      .filter((value) => value !== null);
    const nano = selected
      .filter((obj) => obj.value.startsWith("nano-"))
      .map((obj) => {
        const match = obj.value.match(/nano-(\d+)/);
        return match ? parseInt(match[1]) : null;
      })
      .filter((value) => value !== null);
    setSelectedNano(nano);
    setSelectedSamples(samples);
    setSelectedRefs(refs);
  };

  const handleSelectClick = () => {
    sampleRef.current.blur();
    focusRef.current.focus();
  };

  const sampleOptions =
    selectedType && selectedType in sampleData
      ? sampleData[selectedType].map((item) => ({
          value: "sample-" + item.id,
          label: item.name,
        }))
      : [];
  const refOptions =
    selectedType && selectedType in refData
      ? refData[selectedType].map((item) => ({
          value: "ref-" + item.id,
          label: item.name,
        }))
      : [];
  const nanoOptions =
    selectedType && selectedType in nanoData
      ? nanoData[selectedType].map((item) => ({
          value: "nano-" + item.id,
          label: item.name,
        }))
      : [];

  const groupedOptions = [
    {
      label: "Sample Sets",
      options: sampleOptions,
    },
    {
      label: "Reference Data",
      options: refOptions,
    },
  ];
  const nanoGroupedOptions = [
    {
      label: "Nanopore Sample Sets",
      options: nanoOptions,
    },
    {
      label: "Reference Data",
      options: refOptions,
    },
  ];
  const options = {
    sanger: [
      {
        label: "Sample Sets",
        options: sampleOptions,
      },
      {
        label: "Reference Data",
        options: refOptions,
      },
    ],
    nanopore: [
      {
        label: "Nanopore Sample Sets",
        options: nanoOptions,
      },
      {
        label: "Reference Data",
        options: refOptions,
      },
    ],
  };

  // const value=groupedOptions.find((opt)=> opt.value===selectedRefs||opt.vaule===selectedSamples)
  // const nanoValue=nanoGroupedOptions.find((opt)=>opt.value===selectedNano || opt.value===selectedRefs)

  return (
    <div style={{ paddingBottom: "20px" }}>
      <Stack gap={2} direction={{ xs: "column", sm: "row" }}>
        <Stack gap={2} style={{ width: "100%" }}>
          <TypeSelect
            ref={focusRef}
            handleTypeChange={handleTypeChange}
            typeOptions={typeOptions}
          ></TypeSelect>
          {seqType === "sanger" ? (
            <SampleSelect
              ref={sampleRef}
              handleSampleChange={handleSampleChange}
              handleSelectClick={handleSelectClick}
              groupedOptions={groupedOptions}
            ></SampleSelect>
          ) : (
            <SampleNanoSelect
              ref={sampleRef}
              handleSampleChange={handleSampleChange}
              handleSelectClick={handleSelectClick}
              nanoGroupedOptions={nanoGroupedOptions}
            ></SampleNanoSelect>
          )}
        </Stack>
        <Box alignItems={"end"} display={"flex"} justifyContent={"end"}>
          <ButtonTooltip
            enableConditions
            conditionTest={
              selectedRefs.length > 0 ||
              selectedSamples.length > 0 ||
              selectedNano.length > 0
            }
            onClick={handleClick}
            tooltipProps={{
              title: "Select sample set or reference data to add to project",
            }}
            buttonProps={{
              sx: {
                height: "44px",
                textWrap: "nowrap",
              },
            }}
          >
            Add to Project
          </ButtonTooltip>
          {/* <Button
    disabled={selectedRefs.length==0 && selectedSamples.length==0 && selectedNano.length==0}
      size='small'
      variant='contained'
      sx={{backgroundColor:blue,fontFamily:'poppins',maxHeight:'40px', py:'0', textTransform:'none', textWrap:'nowrap', height:'fit-content', minHeight:'44px', px:4, ml:1}}
      onClick={onClick}
    >
        Add to Project
    </Button> */}
        </Box>
      </Stack>
      <AlertSnackbar
        severity={severity}
        open={open}
        setOpen={setOpen}
        key={key}
      >
        {children}
      </AlertSnackbar>
    </div>
  );
}
