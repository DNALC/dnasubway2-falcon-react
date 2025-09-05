import { Box, Button, Stack } from "@mui/material";
import { ToggleButton, styled, toggleButtonClasses } from "@mui/material";
import { GridToolbarContainer, useGridApiContext } from "@mui/x-data-grid-pro";
import React, { Fragment, useState } from "react";

//Not used currently, but can be implemented if we want to enable and disable multi-select

export function ViewSeqToolbar(props) {
  const { checkboxSelection, setCheckboxSelection } = props;
  const apiRef = useGridApiContext();
  const selected = apiRef.current.getSelectedRows();

  return (
    <GridToolbarContainer
      sx={{
        fontFamily: "poppins",
        position: "relative",
        borderBottom: "1px solid",
        borderColor: "divider",
        px: 1,
        gap: 0,
      }}
    >
      <Fragment>
        <Stack sx={{ p: 2 }}>
          <Box>
            {/* <ToggleButton
                        value='multi-select'
                        aria-label="toggle multi-select"
                        size="small"
                        selected={checkboxSelection}
                        onChange={()=>setCheckboxSelection((prevSelection)=>!prevSelection)}
                        sx={{
                           
                                backgroundColor:blue,
                                color:white,
                             
                            
                        }}
                        >
                            Multi-Select
                        </ToggleButton> */}
            <Button
              variant="outlined"
              size="small"
              onClick={() => setCheckboxSelection(!checkboxSelection)}
            >
              {checkboxSelection ? "Disable" : "Enable"} Multi-Select
            </Button>
          </Box>
        </Stack>
      </Fragment>
    </GridToolbarContainer>
  );
}
