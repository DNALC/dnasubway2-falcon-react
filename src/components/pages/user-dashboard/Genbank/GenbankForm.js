import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, List, ListItem, ListItemText, MenuItem, Stack, TextField, Typography } from "@mui/material";
import country from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { Add, Remove } from "@mui/icons-material";
import GenbankReview from "./GenbankReview";
import { useExportGenbankMutation } from "features/api/apiSlice.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { useAppDispatch } from "app/hooks.ts";

const states = [
  { id: "AL", text: "Alabama" },
  { id: "AK", text: "Alaska" },
  { id: "AS", text: "American Samoa" },
  { id: "AZ", text: "Arizona" },
  { id: "AR", text: "Arkansas" },
  { id: "CA", text: "California" },
  { id: "CO", text: "Colorado" },
  { id: "CT", text: "Connecticut" },
  { id: "DC", text: "District of Columbia" },
  { id: "DE", text: "Delaware" },
  { id: "FL", text: "Florida" },
  { id: "GA", text: "Georgia" },
  { id: "GU", text: "Guam" },
  { id: "HI", text: "Hawaii" },
  { id: "ID", text: "Idaho" },
  { id: "IL", text: "Illinois" },
  { id: "IN", text: "Indiana" },
  { id: "IA", text: "Iowa" },
  { id: "KS", text: "Kansas" },
  { id: "KY", text: "Kentucky" },
  { id: "LA", text: "Louisiana" },
  { id: "ME", text: "Maine" },
  { id: "MD", text: "Maryland" },
  { id: "MA", text: "Massachusetts" },
  { id: "MI", text: "Michigan" },
  { id: "MN", text: "Minnesota" },
  { id: "MS", text: "Mississippi" },
  { id: "MO", text: "Missouri" },
  { id: "MT", text: "Montana" },
  { id: "NE", text: "Nebraska" },
  { id: "NV", text: "Nevada" },
  { id: "NH", text: "New Hampshire" },
  { id: "NJ", text: "New Jersey" },
  { id: "NM", text: "New Mexico" },
  { id: "NY", text: "New York" },
  { id: "NC", text: "North Carolina" },
  { id: "ND", text: "North Dakota" },
  { id: "MP", text: "Northern Mariana Islands" },
  { id: "OH", text: "Ohio" },
  { id: "OK", text: "Oklahoma" },
  { id: "OR", text: "Oregon" },
  { id: "PA", text: "Pennsylvania" },
  { id: "PR", text: "Puerto Rico" },
  { id: "RI", text: "Rhode Island" },
  { id: "SC", text: "South Carolina" },
  { id: "SD", text: "South Dakota" },
  { id: "TN", text: "Tennessee" },
  { id: "TX", text: "Texas" },
  { id: "UT", text: "Utah" },
  { id: "VT", text: "Vermont" },
  { id: "VI", text: "Virgin Islands" },
  { id: "VA", text: "Virginia" },
  { id: "WA", text: "Washington" },
  { id: "WV", text: "West Virginia" },
  { id: "WI", text: "Wisconsin" },
  { id: "WY", text: "Wyoming" },
];
/**
 * Author first name and last name and affiliation
 * up to maxAuthors authors
 *Type of Sample: rbcL, COI Invertebrates, COI Vertebrates, COI Echinoderm

Author(s) first name, last name, affiliation (up to four)

Project drop-down: Barcode Suzhou, Barcode Puerto Rico, US Ants, Barcode Long Island, Urban Barcode Project, DNA Subway General Projects, Meharry DNALC

Specimen Info including:

Institution Storing
Identified By
Identifier's email
Genus
Species
Date collected
Country (Drop-down, re-use from profile create)
State (drop-down, re-use from profile create)
City
Exact Site
Isolation Source: Specimen collected in a public park, Specimen collected in a natural area, Specimen collected in a house, Specimen collected in a private garden, Specimen collected in a school campus, Specimen collected in a public building, Specimen collected in a store, Specimen collected in a supermarket, Specimen collected in a farmers/open market, Specimen obtained from a university collection, Specimen obtained from a school collection, Other - please enter below (text)
Host Organism (can be none)
Latitude
Longitude
Notes (optional)
Sex (optional): male, female, hermaphrodite
Life Stage (optional): adult, immature
Primer Used: COI - metazoans, COI - mammals and insects, COI - fish, rbcL
Photos (up to three): optional
 *
 *
 */

export default function GenbankForm({ id, selectedSequence }) {
  country.registerLocale(enLocale);
  const countries = country.getNames("en", { select: "official" });
  const { US, ...restCountries } = countries;
  const countryOptions = US ? { US, ...restCountries } : restCountries;
  const [review, setReview] = useState(false);
  const [latitudeError, setLatitudeError] = useState("");
  const [longitudeError, setLongitudeError] = useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [inputData, setInputData] = React.useState({
    authors: [
      { firstName: "", lastName: "", affiliation: "" },
      { firstName: "", lastName: "", affiliation: "" },
      { firstName: "", lastName: "", affiliation: "" },
      { firstName: "", lastName: "", affiliation: "" },
      { firstName: "", lastName: "", affiliation: "" },
      { firstName: "", lastName: "", affiliation: "" },
      { firstName: "", lastName: "", affiliation: "" },
      { firstName: "", lastName: "", affiliation: "" },
      { firstName: "", lastName: "", affiliation: "" },
    ],
    authorCount: 1,
    city: "",
    primerUsed: "",
    sexOfSpecimen: "",
    lifeStageOfSpecimen: "",
    exactSite: "",
    isolationSource: "",
    hostOrganism: "",
    latitude: "",
    longitude: "",
    notes: "",
    project: "",
    typeOfSample: "",
    institutionStoring: "",
    identifiedBy: "",
    identifierEmail: "",
    genus: "",
    species: "",
    dateCollected: "",
    country: "",
    state: "",
    file_id: id || 0,
  });
  const [ exportGenbank ] = useExportGenbankMutation();
  const handleClick = (e) => {
    if (latitudeError || longitudeError) {
      // Optionally show a snackbar or alert
      dispatch(
        showSnackbar(
          latitudeError || longitudeError,
          "error"
        )
      );
      return;
    }
    setReview(true);
    window.scrollTo(0, 0);
  };
  const handleSubmit = async () => {
    const resp = await exportGenbank(inputData);
    if (resp.error) {
      dispatch(
        showSnackbar(
          resp.error?.data?.error || "An unknown error occurred",
          "error"
        )
      );
    }
    if (resp.data) {
      dispatch(showSnackbar("Genbank submission sent", "success"));
      navigate("/dashboard");
    }
  };

  const handleBack = () => {
    setReview(false);
  };
  if (!selectedSequence || !selectedSequence.can_export) {
    return (
    <Stack>
        <Typography variant="subtitle1" gutterBottom>
          This sequence cannot be exported for one of these reasons:
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="It is not in your sequence repository." />
          </ListItem>
          <ListItem>
            <ListItemText primary="It is not a trimmed consensus sequence with properly trimmed forward and reverse reads." />
          </ListItem>
          <ListItem>
            <ListItemText primary="It does not meet quality score requirements." />
          </ListItem>
          <ListItem>
            <ListItemText primary="It contains an invalid stop codon in the amino acid translation for supported sample types." />
          </ListItem>
        </List>
        <Typography variant="subtitle2">
          Please go back to your sequence repository and select a different sequence to export.
        </Typography>
      </Stack>
    );
  }
  return (
    <Stack>
      {review ? (
        <Stack gap={2}>
          <GenbankReview inputData={inputData} />
          <Stack direction={"row"} flexWrap="wrap" gap={1} >
            <Button
              type="submit"
              variant="outlined"
              onClick={handleBack}
              sx={{ flexGrow: 1 }}
            >
              Go Back
            </Button>
            <Button
              type="submit"
              variant="contained"
              onClick={handleSubmit}
              sx={{ flexGrow: 1 }}
            >
              Submit to GenBank
            </Button>
          </Stack>
        </Stack>
      ) : (
        <Stack gap={2}>
          <FormContent
            selectedSequence={selectedSequence}
            inputData={inputData}
            setInputData={setInputData}
            countryOptions={countryOptions}
            latitudeError={latitudeError}
            setLatitudeError={setLatitudeError}
            longitudeError={longitudeError}
            setLongitudeError={setLongitudeError}
          />
          <Button type="submit" variant="contained" onClick={handleClick}>
            Review Submission
          </Button>
        </Stack>
      )}
    </Stack>
  );
}
function FormContent(props) {
  const { inputData, setInputData, countryOptions, selectedSequence, latitudeError, setLatitudeError, longitudeError, setLongitudeError } = props;
  const handleChange = (e) => {
    setInputData({
      ...inputData,
      [e.target.name]: e.target.value,
    });
  };
  const handleLatitudeChange = (e) => {
    const value = e.target.value;
    handleChange(e); // your existing state update

    // Regex validation
    const match = value.trim().match(/^([-+]?\d+(?:\.\d+)?)\s*([NSns])$/);
    if (value && !match) {
      setLatitudeError("Latitude must be a number followed by N or S");
    } else {
      // Further numeric range check
      if (match) {
        const num = parseFloat(match[1]);
        if (num < 0 || num > 90) {
          setLatitudeError("Latitude must be between 0 and 90");
          return;
        }
      }
      setLatitudeError("");
    }
  };
  const handleLongitudeChange = (e) => {
    const value = e.target.value;
    handleChange(e); // your existing state update

    // Regex validation
    const match = value.trim().match(/^([-+]?\d+(?:\.\d+)?)\s*([EWew])$/);
    if (value && !match) {
      setLongitudeError("Longitude must be a number followed by E or W");
    } else {
      // Further numeric range check
      if (match) {
        const num = parseFloat(match[1]);
        if (num < 0 || num > 180) {
          setLongitudeError("Latitude must be between 0 and 180");
          return;
        }
      }
      setLongitudeError("");
    }
  };
  return (
    <Stack gap={2} component={"form"} onSubmit={(e) => e.preventDefault()}>
      <AuthorSection
        handleChange={handleChange}
        inputData={inputData}
        setInputData={setInputData}
      />
      <Typography variant="subtitle1" fontWeight={500} sx={{ px: 1 }}>
        Project Information
      </Typography>
      <TextField
        id="project"
        name="project"
        label="Project"
        variant="outlined"
        select
        fullWidth
        value={inputData.project}
        onChange={handleChange}
        required
      >
        <MenuItem value="DNA Subway General Projects">
          DNA Subway General Projects
        </MenuItem>
        <MenuItem value="Barcode Suzhou">Barcode Suzhou</MenuItem>
        <MenuItem value="Barcode Long Island">Barcode Long Island</MenuItem>
        <MenuItem value="Barcode Puerto Rico">Barcode Puerto Rico</MenuItem>
        <MenuItem value="Urban Barcode Project">Urban Barcode Project</MenuItem>
        <MenuItem value="US Ants">US Ants</MenuItem>
        <MenuItem value="Meharry DNALC">Meharry DNALC</MenuItem>
      </TextField>
      <TextField
        id="typeOfSample"
        label="Type of Sample"
        variant="outlined"
        select
        fullWidth
        name="typeOfSample"
        value={inputData.typeOfSample}
        onChange={handleChange}
        required
      >
	{(!selectedSequence || selectedSequence.rbcL_primer_valid) && <MenuItem value="rbcL">rbcL</MenuItem>}
	{(!selectedSequence || selectedSequence.invertebrate_primer_valid) && <MenuItem value="COI Invertebrates">COI Invertebrates</MenuItem>}
	{(!selectedSequence || selectedSequence.vertebrate_primer_valid) && <MenuItem value="COI Vertebrates">COI Vertebrates</MenuItem>}
	{(!selectedSequence || selectedSequence.echinoderm_primer_valid) && <MenuItem value="COI Echinoderm">COI Echinoderm</MenuItem>}
      </TextField>
      <TextField
        id="institutionStoring"
        label="Institution Storing"
        variant="outlined"
        fullWidth
        name="institutionStoring"
        value={inputData.institutionStoring}
        onChange={handleChange}
        required
      />
      <TextField
        id="primerUsed"
        label="Primer Used"
        variant="outlined"
        fullWidth
        select
        name="primerUsed"
        value={inputData.primerUsed}
        onChange={handleChange}
        required
      >
        <MenuItem value="rbcL">rbcL</MenuItem>
        <MenuItem value="COI - metazoans">COI - metazoans</MenuItem>
        <MenuItem value="COI - mammals_and_insects">
          COI - mammals and insects
        </MenuItem>
        <MenuItem value="COI - fish">COI - fish</MenuItem>
      </TextField>
      <Typography variant="subtitle1" fontWeight={500} sx={{ px: 1, pt: 2 }}>
        Specimen Information
      </Typography>

      <TextField
        id="genus"
        label="Genus"
        variant="outlined"
        fullWidth
        name="genus"
        value={inputData.genus}
        onChange={handleChange}
        required
      />
      <TextField
        id="species"
        label="Species"
        variant="outlined"
        fullWidth
        name="species"
        value={inputData.species}
        onChange={handleChange}
        required
      />
      <TextField
        id="sexOfSpecimen"
        label="Sex of Specimen (optional)"
        variant="outlined"
        fullWidth
        select
        name="sexOfSpecimen"
        value={inputData.sexOfSpecimen}
        onChange={handleChange}
      >
        <MenuItem value="male">Male</MenuItem>
        <MenuItem value="female">Female</MenuItem>
        <MenuItem value="hermaphrodite">Hermaphrodite</MenuItem>
      </TextField>
      <TextField
        id="lifeStageOfSpecimen"
        label="Life Stage of Specimen (optional)"
        variant="outlined"
        fullWidth
        select
        name="lifeStageOfSpecimen"
        value={inputData.lifeStageOfSpecimen}
        onChange={handleChange}
      >
        <MenuItem value="adult">Adult</MenuItem>
        <MenuItem value="immature">Immature</MenuItem>
      </TextField>
      <TextField
        id="identifiedBy"
        label="Identified By"
        variant="outlined"
        fullWidth
        name="identifiedBy"
        value={inputData.identifiedBy}
        onChange={handleChange}
        required
      />
      <TextField
        id="identifierEmail"
        label="Identifier's Email"
        variant="outlined"
        fullWidth
        name="identifierEmail"
        value={inputData.identifierEmail}
        onChange={handleChange}
        required
      />

      <Typography variant="subtitle1" fontWeight={500} sx={{ px: 1, pt: 2 }}>
        Collection Information
      </Typography>
      <TextField
        id="dateCollected"
        label="Date Collected"
        type="date"
        InputLabelProps={{
          shrink: true,
        }}
        variant="outlined"
        fullWidth
        name="dateCollected"
        value={inputData.dateCollected}
        onChange={handleChange}
        required
      />
      <TextField
        id="exactSite"
        label="Exact Site"
        variant="outlined"
        fullWidth
        name="exactSite"
        value={inputData.exactSite}
        onChange={handleChange}
        required
      />
      <TextField
        id="city"
        label="City"
        variant="outlined"
        fullWidth
        name="city"
        value={inputData.city}
        onChange={handleChange}
        required
      />
      <TextField
        id="state"
        label="State"
        variant="outlined"
        defaultValue={""}
        select
        fullWidth
        name="state"
        value={inputData.state}
        onChange={handleChange}
        required
      >
        <MenuItem value="outside-us">Outside US</MenuItem>
        {states.map((state) => (
          <MenuItem key={state.id} value={state.id}>
            {state.text}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        id="country"
        label="Country"
        variant="outlined"
        defaultValue={""}
        select
        fullWidth
        name="country"
        value={inputData.country}
        onChange={handleChange}
        required
      >
        {Object.entries(countryOptions).map(([code, name]) => (
          <MenuItem key={code} value={code}>
            {name}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        id="isolationSource"
        label="Isolation Source"
        variant="outlined"
        select
        fullWidth
        name="isolationSource"
        value={inputData.isolationSource}
        onChange={handleChange}
        required
      >
        <MenuItem value="park">Specimen collected in a public park</MenuItem>
        <MenuItem value="natural_area">
          Specimen collected in a natural area
        </MenuItem>
        <MenuItem value="house">Specimen collected in a house</MenuItem>
        <MenuItem value="private_garden">
          Specimen collected in a private garden
        </MenuItem>
        <MenuItem value="school_campus">
          Specimen collected in a school campus
        </MenuItem>
        <MenuItem value="public_building">
          Specimen collected in a public building
        </MenuItem>
        <MenuItem value="store">Specimen collected in a store</MenuItem>
        <MenuItem value="supermarket">
          Specimen collected in a supermarket
        </MenuItem>
        <MenuItem value="farmers_market">
          Specimen collected in a farmers/open market
        </MenuItem>
        <MenuItem value="university_collection">
          Specimen obtained from a university collection
        </MenuItem>
        <MenuItem value="school_collection">
          Specimen obtained from a school collection
        </MenuItem>
        <MenuItem value="other">Other</MenuItem>
      </TextField>
      <TextField
        id="hostOrganism"
        label="Host Organism (optional)"
        variant="outlined"
        fullWidth
        name="hostOrganism"
        value={inputData.hostOrganism}
        onChange={handleChange}
      />
      <TextField
        id="latitude"
        label="Latitude"
        type="text"
        variant="outlined"
        fullWidth
        name="latitude"
        value={inputData.latitude}
        onChange={handleLatitudeChange}
        error={!!latitudeError}
        helperText={latitudeError}
        required
      />
      <TextField
        id="longitude"
        label="Longitude"
        type="text"
        variant="outlined"
        fullWidth
        name="longitude"
        value={inputData.longitude}
        onChange={handleLongitudeChange}
        error={!!longitudeError}
        helperText={longitudeError}
        required
      />
      <TextField
        id="notes"
        label="Notes (optional)"
        variant="outlined"
        multiline
        rows={4}
        fullWidth
        name="notes"
        value={inputData.notes}
        onChange={handleChange}
      />
    </Stack>
  );
}
function AuthorField({ index, handleChange, inputData }) {
  const handleAuthorChange = (e) => {
    const { name, value } = e.target;
    const updatedAuthors = [...inputData.authors];
    updatedAuthors[index] = {
      ...updatedAuthors[index],
      [name]: value,
    };
    handleChange({
      target: {
        name: "authors",
        value: updatedAuthors,
      },
    });
  };

  const author = inputData.authors[index];
  return (
    <Stack gap={1}>
      <Typography variant="subtitle1" fontWeight={600} sx={{ px: 1 }}>
        Author {index + 1}
      </Typography>
      <Stack direction="row" spacing={2}>
        <TextField
          id={`author-first-name-${index}`}
          label="First Name"
          variant="outlined"
          name="firstName"
          value={author.firstName}
          onChange={handleAuthorChange}
	  required={index === 0}
        />
        <TextField
          id={`author-last-name-${index}`}
          label="Last Name"
          variant="outlined"
          name="lastName"
          value={author.lastName}
          onChange={handleAuthorChange}
	  required={index === 0}
        />
      </Stack>
      <TextField
        id={`author-affiliation-${index}`}
        label="Affiliation"
        variant="outlined"
        name="affiliation"
        value={author.affiliation}
        onChange={handleAuthorChange}
      />
    </Stack>
  );
}

function AuthorSection(props) {
  const { handleChange, inputData, setInputData } = props;
  const maxAuthors = 9;
  const addAuthor = () => {
    if (inputData.authorCount < maxAuthors) {
      handleChange({
        target: { name: "authorCount", value: inputData.authorCount + 1 },
      });
    }
  };
  const removeAuthor = () => {
    if (inputData.authorCount > 1) {
      handleChange({
        target: { name: "authorCount", value: inputData.authorCount - 1 },
      });
    }
  };
  return (
    <Stack gap={1}>
      <Stack spacing={2}>
        {Array.from({ length: inputData.authorCount }, (_, index) => (
          <AuthorField
            key={index}
            index={index}
            handleChange={handleChange}
            inputData={inputData}
            setInputData={setInputData}
          />
        ))}
      </Stack>
      <Stack direction="row" spacing={1} justifyContent={"end"}>
        <Button
          variant="text"
          onClick={addAuthor}
          disabled={inputData.authorCount >= maxAuthors}
          startIcon={<Add />}
        >
          Add Author
        </Button>
        <Button
          variant="text"
          onClick={removeAuthor}
          disabled={inputData.authorCount <= 1}
          startIcon={<Remove />}
        >
          Remove Author
        </Button>
      </Stack>
    </Stack>
  );
}
