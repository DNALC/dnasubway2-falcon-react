import { Box, Stack, Tab, Tabs, useMediaQuery } from "@mui/material";
import React from "react";
import PropTypes from "prop-types";
import SequencesGrid from "./SequencesGrid";
import BaseCallingMain from "components/pages/base-calling/BaseCallingMain";
import { api } from "features/api/apiSlice.ts";
function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`sequences-tabpanel-${index}`}
      aria-labelledby={`sequences-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `sequences-tab-${index}`,
    "aria-controls": `sequences-tabpanel-${index}`,
  };
}
export default function SequencesMain() {
  const access =
    api?.endpoints?.getProfile?.useQueryState()?.data?.elevated_access || false;
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const isBelowMd = useMediaQuery((theme) => theme.breakpoints.down("md"));
  return (
    <Stack>
      {access && (
        <Tabs value={value} onChange={handleChange} centered={isBelowMd}>
          <Tab label="Saved Sequences" {...a11yProps(0)} />
          <Tab label="Basecall Jobs" {...a11yProps(1)} />
        </Tabs>
      )}
      <CustomTabPanel value={value} index={0}>
        <SequencesGrid />
      </CustomTabPanel>

      <CustomTabPanel value={value} index={1}>
        <BaseCallingMain />
      </CustomTabPanel>
    </Stack>
  );
}
