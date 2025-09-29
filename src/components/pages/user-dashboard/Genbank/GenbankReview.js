import { Divider, Stack, Typography } from "@mui/material";
import React from "react";

export default function GenbankReview(props) {
  const { inputData } = props;
  // Convert inputData object to array of { label, value } pairs, excluding 'authors'
  /*const dataArray = Object.entries(inputData)
    .filter(([key]) => key !== "authors")
    .map(([key, value]) => ({
      label: key.charAt(0).toUpperCase() + key.slice(1),
      value,
    }));*/

  // Helper function to split camel case and capitalize words
  /*function splitCamelCase(str) {
    return str
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/^./, (s) => s.toUpperCase());
  }*/

  return (
    <Stack gap={2}>
      <Typography variant="subtitle1" fontWeight={600}>
        Review Submission
      </Typography>
      {inputData.authors &&
        inputData.authors.map((author, index) => {
          if (index !== 0 && !author.firstName && !author.lastName) return null;
          return (
            <Stack key={index} gap={1}>
              <Typography variant="subtitle1" fontWeight={600}>
                Author {index + 1}
              </Typography>

              <Stack direction="row" spacing={2}>
                <DisplayData label="First Name" value={author.firstName} />
                <DisplayData label="Last Name" value={author.lastName} />
              </Stack>
              <DisplayData label="Affiliation" value={author.affiliation} />
            </Stack>
          );
        })}
      <Subheader text="Project Information" />
      <DisplayData label="Project" value={inputData.project} />
      <DisplayData label="Type of Sample" value={inputData.typeOfSample} />
      <DisplayData
        label="Institution Storing"
        value={inputData.institutionStoring}
      />
      <DisplayData label="Primer Used" value={inputData.primerUsed} />

      <Subheader text="Identification Information" />

      <DisplayData label="Identified By" value={inputData.identifiedBy} />
      <DisplayData
        label="Identifier's Email"
        value={inputData.identifierEmail}
      />
      <DisplayData label="Genus" value={inputData.genus} />
      <DisplayData label="Species" value={inputData.species} />
      <DisplayData label="Sex of Specimen" value={inputData.sexOfSpecimen} />
      <DisplayData
        label="Life Stage of Specimen"
        value={inputData.lifeStageOfSpecimen}
      />

      <Subheader text="Collection Information" />
      <DisplayData label="Date Collected" value={inputData.dateCollected} />
      <DisplayData label="Exact Site" value={inputData.exactSite} />
      <DisplayData label="City" value={inputData.city} />
      <DisplayData label="State" value={inputData.state} />
      <DisplayData label="Country" value={inputData.country} />
      <DisplayData label="Latitude" value={inputData.latitude} />
      <DisplayData label="Longitude" value={inputData.longitude} />
      <DisplayData label="Isolation Source" value={inputData.isolationSource} />
      <DisplayData label="Host Organism" value={inputData.hostOrganism} />
      <DisplayData label="Notes" value={inputData.notes} />
    </Stack>
  );
}
function DisplayData(props) {
  const { label, value } = props;
  return (
    <Stack>
      <Label text={label} />
      <Value text={value || "Not Provided"} />
    </Stack>
  );
}

function Subheader(props) {
  const { text } = props;
  return (
    <Stack spacing={1}>
      <Typography variant="h6" sx={{ marginTop: 2 }}>
        {text}
      </Typography>
      <Divider />
    </Stack>
  );
}

function Label(props) {
  const { text } = props;
  return (
    <Typography variant="subtitle2" fontWeight={600}>
      {text}
    </Typography>
  );
}

function Value(props) {
  const { text } = props;
  return <Typography variant="subtitle1">{text}</Typography>;
}
