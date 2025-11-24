import React from "react";
import ContentCard from "../ContentCard";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import { useGetMetadataContentQuery } from "features/api/purpleSlice.ts";

export default function DifferentialCard() {
  return <ContentCard title="Differential Analysis" content={<Content />} />;
}
function Content() {
  const reservedNames = [
    "id",
    "sampleid",
    "sample id",
    "sample-id",
    "featureid",
    "feature id",
    "feature-id",
  ];

  const exactReservedNames = [
    "#SampleID",
    "#Sample ID",
    "#OTUID",
    "#OTU ID",
    "sample_name",
  ];

  const taxonomyLevels = [
    "0. Domain",
    "1. Kingdom",
    "2. Phylum",
    "3. Class",
    "4. Order",
    "5. Family",
    "6. Genus",
    "7. Species",
  ];

  const metadataId = 27;
  const { data, error, isLoading } = useGetMetadataContentQuery(metadataId);
  const { header_data, load_data } = data || { header_data: [], load_data: [] };
  const metadataHeaders = header_data.filter(h =>
    !exactReservedNames.includes(h) &&
    !reservedNames.some(r => r.toLowerCase() === h.toLowerCase())
  );

  return (
    <Stack gap={2}>
      <Box sx={{ maxWidth: "300px" }}>
        <SelectLabel>Group By</SelectLabel>
        <FormGroup>
          {metadataHeaders.map((item, index) => (
            <FormControlLabel
              key={index}
              control={<Checkbox color="secondary.main" />}
              label={`${item}`}
              sx={{
                textTransform: "capitalize",
                mb: 0,
              }}
            />
          ))}
        </FormGroup>
      </Box>
      <Box maxWidth={"300px"}>
        <TextField
          label="Level of Taxonomy"
          variant="standard"
          fullWidth={false}
          select
          slots={{ inputLabel: SelectLabel }}
          slotProps={{ input: { min: 0 }, inputLabel: { shrink: true } }}
          defaultValue={0}
        >
          {taxonomyLevels.map((level, index) => (
            <MenuItem key={level} value={index}>
              {level}
            </MenuItem>
          ))}
        </TextField>
      </Box>
      <Box>
        <Button>Submit Job</Button>
      </Box>
    </Stack>
  );
}
