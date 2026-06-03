import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Stack,
  Typography,
  FormControlLabel,
} from "@mui/material";
import ContentCard from "../ContentCard";
import Qiime2ResultsDialog from "../Qiime2ResultsDialog";
import Qiime2Selector from "../Qiime2Selector";
import { Fragment, useState, useEffect } from "react";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import CreatableSelect from "react-select/creatable";
import Select from "react-select";
import { darkBlue, medGrey } from "components/pages/BlueLine/components/Colors";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { selectProjectId, useGetProjectQuery, selectIsProjectOwner, selectMetadata, selectNanoporeSeqs } from "features/api/apiSlice.ts";
import {
  usePronameImportMutation,
} from "features/api/purpleSlice.ts";

export default function PronameImportCard() {
  const [pollingInterval, setPollingInterval] = useState(0);
  const { data } = useGetProjectQuery(undefined, { pollingInterval: pollingInterval, skipPollingIfUnfocused: true });
  const pronameImportData = data?.pronameImport;
  const hasFinishedPronameImport = pronameImportData?.jobs?.some((job) => job?.status === "FINISHED");
  const isRunning = pronameImportData && Object.keys(pronameImportData).length > 0 && pronameImportData?.running;
  const iconType = isRunning ? "running" : hasFinishedPronameImport ? "finished" : "not-started";
  return (
    <ContentCard
      title="Proname Import"
      iconType={iconType}
      content={<Content data={data} pronameImportData={pronameImportData} hasFinishedPronameImport={hasFinishedPronameImport} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} />}
      infoDrawer={{ title: "Proname Import", body: <InfoDrawer /> }}
    />
  );
}

function Content({data, pronameImportData, isRunning, pollingInterval, setPollingInterval, hasFinishedPronameImport}) {
  return (
    <Stack gap={2}>
      <Box>
        <NewJob data={data} pronameImportData={pronameImportData} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} hasFinishedPronameImport={hasFinishedPronameImport} />
      </Box>
    </Stack>
  );
}

function InfoDrawer() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>Proname Import</InfoHeader>
        <InfoBody>
          proname_import ...
        </InfoBody>
      </Stack>
    </Fragment>
  );
}

function NewJob({data, pronameImportData, isRunning, pollingInterval, setPollingInterval, hasFinishedPronameImport}) {
  const IUPAC_REGEX = /^[ACGTRYSWKMBDHVN]+$/i;

  // Presets
  const primerOptions = [
    {
      label: "16S (27F/1492R)",
      value: {
        fwd: "AGAGTTTGATCMTGGCTCAG",
        rev: "CGGTTACCTTGTTACGACTT"
      }
    },
    {
      label: "16S V4 (515F/806R)",
      value: {
        fwd: "GTGCCAGCMGCCGCGGTAA",
        rev: "GGACTACHVGGGTWTCTAAT"
      }
    },
    {
      label: "ITS1 (ITS1F/ITS2)",
      value: {
        fwd: "CTTGGTCATTTAGAGGAAGTAA",
        rev: "GCTGCGTTCTTCATCGATGC"
      }
    },
    {
      label: "COI (LCO1490/HCO2198)",
      value: {
        fwd: "GGTCAACAAATCATAAAGATATTGG",
        rev: "TAAACTTCAGGGTGACCAAAAAATCA"
      }
    }
  ];
  const extractPrimerNames = (label) => {
    const match = label.match(/\(([^/]+)\/([^)]+)\)/);
    if (!match) return { fwdName: "", revName: "" };

    return {
      fwdName: match[1],
      revName: match[2]
    };
  };

  const forwardPrimerOptions = primerOptions.map(({ label, value }) => {
    const base = label.split(" (")[0];
    const { fwdName } = extractPrimerNames(label);

    return {
      label: `${value.fwd} (${base} ${fwdName})`,
      value: value.fwd
    };
  });

  const reversePrimerOptions = primerOptions.map(({ label, value }) => {
    const base = label.split(" (")[0];
    const { revName } = extractPrimerNames(label);

    return {
      label: `${value.rev} (${base} ${revName})`,
      value: value.rev
    };
  });

  // Reverse complement helper
  const complementMap = {
    A: "T", T: "A", C: "G", G: "C",
    R: "Y", Y: "R", S: "S", W: "W",
    K: "M", M: "K", B: "V", V: "B",
    D: "H", H: "D", N: "N"
  };

  function reverseComplement(seq) {
    return seq
      .toUpperCase()
      .split("")
      .reverse()
      .map(b => complementMap[b] || "")
      .join("");
  }

  function normalizePrimer(seq) {
    return seq
      .toUpperCase();
  }
  const options = [
    {
      label: 'Ligation Kits',
      options: [
        { value: 'SQK-LSK114', label: 'SQK-LSK114' },
        { value: 'SQK-LSK110', label: 'SQK-LSK110' },
        { value: 'SQK-LSK109', label: 'SQK-LSK109' },
        { value: 'SQK-LSK114-XL', label: 'SQK-LSK114-XL' },
        { value: 'SQK-LSK110-XL', label: 'SQK-LSK110-XL' },
        { value: 'SQK-LSK109-XL', label: 'SQK-LSK109-XL' },
      ],
    },
    {
      label: 'Rapid Kits',
      options: [
        { value: 'SQK-RBK114.96', label: 'SQK-RBK114.96' },
        { value: 'SQK-RBK114.24', label: 'SQK-RBK114.24' },
        { value: 'SQK-RBK110.96', label: 'SQK-RBK110.96' },
        { value: 'SQK-RBK004', label: 'SQK-RBK004' },
      ],
    },
    {
      label: 'Native Barcoding',
      options: [
        { value: 'SQK-NBD114.24', label: 'SQK-NBD114.24' },
        { value: 'SQK-NBD114.96', label: 'SQK-NBD114.96' },
        { value: 'SQK-NBD112.24', label: 'SQK-NBD112.24' },
        { value: 'SQK-NBD112.96', label: 'SQK-NBD112.96' },
      ],
    },
    {
      label: 'PCR / Amplicon Kits',
      options: [
        { value: 'SQK-PCB111', label: 'SQK-PCB111' },
        { value: 'SQK-PCB111.24', label: 'SQK-PCB111.24' },
        { value: 'SQK-PCB109', label: 'SQK-PCB109' },
      ],
    },
    {
      label: '16S / Specialty',
      options: [
        { value: 'SQK-16S114.24', label: 'SQK-16S114.24' },
        { value: 'SQK-16S024', label: 'SQK-16S024' },
        { value: 'SQK-MAB114.24', label: 'SQK-MAB114.24' },
      ],
    },
    {
      label: 'Niche',
      options: [
        { value: 'SQK-RAB204', label: 'SQK-RAB204' },
        { value: 'SQK-RAB201', label: 'SQK-RAB201' },
      ],
    },
  ];
  const [kit, setKit] = useState({
    value: 'SQK-LSK114',
    label: 'SQK-LSK114',
  });
  const [hasDuplex, setHasDuplex] = useState(false);
  const [trimAdapters, setTrimAdapters] = useState(false);
  const [trimPrimers, setTrimPrimers] = useState(false);
  const [fwd, setFwd] = useState("");
  const [rev, setRev] = useState("");
  const [primerErrors, setPrimerErrors] = useState({});
  const pid = selectProjectId() || "";
  const [open, setOpen] = useState(false);
  const [openJobIndex, setOpenJobIndex] = useState(null);
  const [openResultType, setOpenResultType] = useState("table");
  const [selectedResults, setSelectedResults] = useState({});
  const metadataInfo = useAppSelector(selectMetadata) || {};
  const metadataFiles = Object.entries(metadataInfo).map(([id, info]) => ({
    value: id,
    label: info[0],
    validated: info[1],
  }));
  const hasAtLeastOneValidated = metadataFiles.some(f => f.validated === true);
  const [pronameImport] = usePronameImportMutation();
  const dispatch = useAppDispatch();
  const isProjectOwner = selectIsProjectOwner();
  const nanoporeSeqs = selectNanoporeSeqs();
  const hasNanoporeSeqs = nanoporeSeqs?.length > 0;
  const canRun = isProjectOwner && hasAtLeastOneValidated && hasNanoporeSeqs;
  const validatePrimers = (fwdSeq, revSeq) => {
    const newErrors = {};

    if (!IUPAC_REGEX.test(fwdSeq)) {
      newErrors.fwd = "Invalid characters (use IUPAC bases only)";
    }
    if (!IUPAC_REGEX.test(revSeq)) {
      newErrors.rev = "Invalid characters (use IUPAC bases only)";
    }

    if (fwdSeq.length < 15 || fwdSeq.length > 50) {
      newErrors.fwd = "Primer length should be ~15–50 bp";
    }
    if (revSeq.length < 15 || revSeq.length > 50) {
      newErrors.rev = "Primer length should be ~15–50 bp";
    }

    if (fwdSeq && revSeq && fwdSeq === revSeq) {
      newErrors.rev = "Forward and reverse primers cannot be identical";
    }

    setPrimerErrors(newErrors);
  };

  const handleKitChange = (selected) => {
    if (!selected) return setKit({ value: 'SQK-LSK114', label: 'SQK-LSK114'});

    const normalized = {
      ...selected,
      value: selected.value.toUpperCase(),
      label: selected.label.toUpperCase(),
    };
    setKit(normalized);
  };
  useEffect(() => {
    if (!trimPrimers) {
      setFwd("");
      setRev("");
    }
  }, [trimPrimers]);
  useEffect(() => {
    if (pollingInterval > 0 && !isRunning) {
      setPollingInterval(0);
    }
    if (pollingInterval === 0 && isRunning) {
      setPollingInterval(10000);
    }
  }, [isRunning, pollingInterval, setPollingInterval]);

  const handleSubmitJob = async () => {
    if (!kit || !kit.value) {
      dispatch(showSnackbar("You must choose a sequencing kit.", "error"));
      return;
    }
    if (trimPrimers && (!fwd || !rev)) {
      dispatch(showSnackbar("You must choose a forward and reverse primer to use for trimming if you are trimming primers.", "error"));
      return;
    }
    if (primerErrors?.fwd) {
      dispatch(showSnackbar(primerErrors.fwd, "error"));
      return;
    }
    if (primerErrors?.rev) {
      dispatch(showSnackbar(primerErrors.rev, "error"));
      return;
    }
    const payload = {
      pid,
      hasDuplex,
      trimAdapters,
      trimPrimers,
      forwardPrimer: fwd,
      reversePrimer: rev,
      kit: kit.value,
    };

    try {
      await pronameImport(payload).unwrap();
      dispatch(showSnackbar("Job submitted successfully", "success"));
      setPollingInterval(10000);
    } catch (err) {
      dispatch(showSnackbar(err?.data?.error || "Job submission failed", "error"));
    }
  };

  const handleClose = () => {
    setOpen(false);
    setOpenJobIndex(null);
    setOpenResultType(null);
    setSelectedResults({});
  };

  return (
      <Stack gap={3} pb={2}>
        {/* Show dialog if opened */}
        {open && (
          <Qiime2ResultsDialog
            open={open}
            jobType="pronameImport"
            jobIndex={openJobIndex ?? 0}
            resultType={openResultType}
            listView
            onClose={handleClose}
          />
        )}

        {/* Existing finished jobs dropdowns */}
        <Qiime2Selector
          jobName={"pronameImport"}
          data={pronameImportData}
          selectedResults={selectedResults}
          setSelectedResults={setSelectedResults}
          setOpen={setOpen}
          setOpenJobIndex={setOpenJobIndex}
          setOpenResultType={setOpenResultType}
        />
        {/* New Job Submission Form */}
        {canRun && (<Stack direction="column" gap={3}>
          <Fragment>
          <SelectLabel>Select Sequencing Kit Type</SelectLabel>
          <CreatableSelect
            menuPortalTarget={document.body}
            styles={{
              menuPortal: (base) => ({
                ...base,
                zIndex: 9999,
              }),
              container: (base) => ({
                ...base,
                fontFamily: "poppins",
                width: "100%",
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
                width: "100%",
                overflow: "hidden",
                height: "100%",
              }),
              multiValue: (base) => ({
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
            value={kit}
            onChange={handleKitChange}
            options={options}
            name="kitSelect"
            isValidNewOption={(inputValue) =>
              /^([a-zA-Z0-9-.]+)$/.test(inputValue)
            }
            isClearable
          />
          </Fragment>
          <FormControlLabel
            control={
              <Checkbox
                checked={hasDuplex}
                onChange={(e) => setHasDuplex(e.target.checked)}
              />
            }
            label="Has Duplex Reads"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={trimAdapters}
                onChange={(e) => setTrimAdapters(e.target.checked)}
              />
            }
            label="Trim Adapters"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={trimPrimers}
                onChange={(e) => setTrimPrimers(e.target.checked)}
              />
            }
            label="Trim Primers"
          />
          {trimPrimers && (
            <Fragment>
              <Stack spacing={1}>
                <SelectLabel>Primer Pair (Optional)</SelectLabel>
                <Select
                  options={primerOptions}
                  isClearable
                  placeholder="Select known primer pair..."
                  onChange={(option) => {
                    if (!option) return;

                    const f = normalizePrimer(option.value.fwd);
                    const r = normalizePrimer(option.value.rev);

                    setFwd(f);
                    setRev(r);
                    validatePrimers(f, r);
                  }}
                />
              </Stack>

              <Stack spacing={1}>
                <SelectLabel>Forward Primer (5' → 3')</SelectLabel>
                <CreatableSelect
                  value={fwd ? { label: fwd, value: fwd } : null}
                  placeholder="Enter or select forward primer..."
                  options={forwardPrimerOptions}
                  onChange={(option) => {
                    const val = normalizePrimer(option?.value || "");
                    setFwd(val);
                    validatePrimers(val, rev);
                  }}
                  onCreateOption={(input) => {
                    const val = normalizePrimer(input);
                    setFwd(val);
                    validatePrimers(val, rev);
                  }}
                />

                {primerErrors.fwd && (
                  <Typography color="error" variant="caption">
                    {primerErrors.fwd}
                  </Typography>
                )}

                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => {
                    const rc = reverseComplement(fwd);
                    setFwd(rc);
                    validatePrimers(rc, rev);
                  }}
                >
                  Reverse Complement
                </Button>
              </Stack>

              <Stack spacing={1}>
                <SelectLabel>Reverse Primer (5' → 3')</SelectLabel>
                <CreatableSelect
                  value={rev ? { label: rev, value: rev } : null}
                  placeholder="Enter or select reverse primer..."
                  options={reversePrimerOptions}
                  onChange={(option) => {
                    const val = normalizePrimer(option?.value || "");
                    setRev(val);
                    validatePrimers(fwd, val);
                  }}
                  onCreateOption={(input) => {
                    const val = normalizePrimer(input);
                    setRev(val);
                    validatePrimers(fwd, val);
                  }}
                />

                {primerErrors.rev && (
                  <Typography color="error" variant="caption">
                  {primerErrors.rev}
                  </Typography>
                )}

                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => {
                    const rc = reverseComplement(rev);
                    setRev(rc);
                    validatePrimers(fwd, rc);
                  }}
                >
                  Reverse Complement
                </Button>
              </Stack>
            </Fragment>
          )}
        </Stack>)}
        {isRunning && (
          <CircularProgress size={24} />
        )}
        {canRun && !isRunning && (<Box>
          <Button onClick={handleSubmitJob}>Submit Job</Button>
        </Box>)}
        {isProjectOwner && !hasNanoporeSeqs && (
          'Proname Import cannot run without nanopore sequences.'
        )}
        {isProjectOwner && !hasAtLeastOneValidated && (
          'You need at least one validated metadata file. Go back to the Manage step to add and validate one.'
        )}
        {!isRunning && !isProjectOwner && !hasFinishedPronameImport && (
          'Job not yet run.'
        )}
      </Stack>
  );
}
