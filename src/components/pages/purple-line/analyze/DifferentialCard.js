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
export default function DifferentialCard() {
  return <ContentCard title="Differential Analysis" content={<Content />} />;
}
function Content() {
  return (
    <Stack gap={2}>
      <Box sx={{ maxWidth: "300px" }}>
        <SelectLabel>Group By</SelectLabel>
        <FormGroup>
          {Object.keys(placeholderMetadata).map((item, index) => (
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
            <MenuItem key={level} value={index + 1}>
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

const taxonomyLevels = [
  "1. Kingdom",
  "2. Phylum",
  "3. Class",
  "4. Order",
  "5. Family",
  "6. Genus",
  "7. Species",
];

const placeholderMetadata = {
  location: "Location1",
  collectionDate: "2023-01-01",
  method: "Method1",
};
