import { Box, Stack, TextField, Typography } from "@mui/material";
import React, { Children } from "react";
import { darkBlue, medGrey } from "../BlueLine/components/Colors";
import { Icon } from "../Icons";
import { ButtonTooltip } from "../ButtonTooltip";

export default function CreateProjectFormContainer(props) {
  const { formData, handleChange, handleCreate, error, lineType, children } =
    props;
  return (
    <div style={{ height: { sm: "100%", md: "" } }}>
      <Stack
        direction="column"
        bgcolor={medGrey}
        color={darkBlue}
        gap={2}
        textAlign={{ md: "left", sm: "center", xs: "center" }}
      >
        {/*   
            <Typography  fontFamily='poppins'  variant={'h6'} sx={{ py:1}}>
               Start a new project</Typography> */}
        <Stack gap={2}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 500, textAlign: "center", pb: 1 }}
          >
            Create Project
          </Typography>

          <TextField
            autoFocus
            id="title"
            value={formData.title}
            onChange={handleChange}
            name="title"
            label="Project Title"
            error={error}
            helperText={
              error ? "A project with this title already exists." : undefined
            }
          ></TextField>
          <TextField
            multiline
            minRows={2}
            id="description"
            value={formData.description}
            onChange={handleChange}
            name="description"
            label="Description (optional)"
          ></TextField>
        </Stack>
        {children}
        {/* <TextField id="title" required label="Project Title" variant="filled" sx={{backgroundColor:'white', borderRadius:1, fontFamily:'poppins'}}></TextField> */}
      </Stack>
      <Box mt={2}>
        <ButtonTooltip
          enableConditions
          onClick={handleCreate}
          loading={false}
          conditionTest={!error}
          tooltipProps={{
            title: "Invalid Project Title",
          }}
          buttonProps={{
            size: "medium",
            endIcon: <Icon icon="next" />,
            sx: {
              width: "100%",
            },
          }}
        >
          Create Project
        </ButtonTooltip>
      </Box>
    </div>
  );
}
