import { Divider, Stack, Typography } from "@mui/material";
import AppBarMui from "components/pages/AppBarMui";
import {
  darkBlue,
  //offWhite,
} from "components/pages/BlueLine/components/Colors";
import React, { useEffect, Fragment } from "react";
import GenbankForm from "./GenbankForm";
import { api } from "features/api/apiSlice.ts";
import FooterContainer from "components/pages/BlueLine/Footer";
import { useParams } from "react-router-dom";

export default function GenbankPage(props) {
  const { id } = useParams();
  //const { sequence = "" } = props;
  const access =
    api?.endpoints?.getProfile?.useQueryState()?.data?.elevated_access || false;
  const loading =
    api?.endpoints?.getProfile?.useQueryState()?.isLoading || true;

  const { data: sequences = [], error, isLoading, isError } =
    api.endpoints.getSequenceRepo.useQueryState();

  const [trigger] = api.endpoints.getSequenceRepo.useLazyQuery();

  const selectedSequence = sequences.find(seq => seq.datafile_id === Number(id));

  useEffect(() => {
    if (!selectedSequence && !isLoading && !isError) {
      // Only trigger if we haven't already tried and failed
      trigger();
    }
  }, [selectedSequence, isLoading, isError, trigger]);
  if (isError) {
    console.log("Fetch failed:", error);
  }
  
  return (
    <Fragment>
      <AppBarMui></AppBarMui>
      <Stack
        gap={2}
        sx={{
          backgroundColor: "white",
          padding: 3,
          borderRadius: 2,
          maxWidth: "800px",
          margin: "auto",
          marginTop: 4,
          marginBottom: 6,
        }}
      >
        <Stack gap={1}>
          <Typography variant="h5" fontWeight={600} sx={{ color: darkBlue }}>
            Export to GenBank
          </Typography>
          {selectedSequence && 
          <Typography variant="h6" fontWeight={600} sx={{ color: darkBlue }}>
	    {selectedSequence.name}
          </Typography>
          }
          <Typography variant="subtitle1">
            Submit your sequence data to GenBank.
          </Typography>
        </Stack>
        <Divider />
        {access ? (
          <GenbankForm id={id} selectedSequence={selectedSequence} />
        ) : loading ? (
          <Typography variant="subtitle1">Loading...</Typography>
        ) : (
          <Typography variant="subtitle1">
            You do not have access to this feature. Request enhanced access in
            your profile settings
          </Typography>
        )}
      </Stack>
      <FooterContainer></FooterContainer>
    </Fragment>
  );
}
