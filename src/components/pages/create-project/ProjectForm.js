/**
 * ProjectForm component renders a form for creating a new project.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {"blue"|"green"|"purple"} props.lineType - The type of project line (determines project type code).
 * @returns {JSX.Element} The rendered ProjectForm component.
 */

/**
 * CustomRadioButtons renders a group of radio buttons with custom styling.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {Object} props.formData - The current form data object.
 * @param {Function} props.handleChange - Callback to handle radio button value changes.
 * @param {string} props.label - The label for the radio group.
 * @param {Array<{label: string, value: string}>|Object} props.options - The radio button options.
 * @param {boolean} [props.row=false] - Whether to display radio buttons in a row.
 * @returns {JSX.Element} The rendered CustomRadioButtons component.
 */

/**
 * StyledFormControlLabel is a styled version of MUI's FormControlLabel with custom styles.
 *
 * @component
 * @param {Object} props - Props passed to FormControlLabel.
 * @returns {JSX.Element} The styled FormControlLabel component.
 */
import React, { Fragment, useState } from "react";
import CreateProjectFormContainer from "./CreateProjectFormContainer";
import { api, useCreateProjectMutation } from "features/api/apiSlice.ts";
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  Stack,
  styled,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { darkBlue, medGrey, offWhite } from "../BlueLine/components/Colors";
import FormRadioButtons from "./FormRadioButtons";
import { useNavigate } from "react-router-dom";

const projectTypeCodes = {
  blue: "PHY",
  green: "NGS",
  purple: "UB",
  orange: "SGA",
};

export default function ProjectForm(props) {
  const { lineType, radios } = props;
  const [create, { ...createOther }] = useCreateProjectMutation();
  const navigate = useNavigate();
  //   console.log("lineType", lineType);
  const matches = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const [formData, setFormData] = React.useState({
    title: "",
    description: "",
    project_type: projectTypeCodes[lineType],
  });
  const handleChange = (e) => {
    const labelId = e.target.name.toLowerCase().replace(/\s+/g, "_");
    setFormData({ ...formData, [labelId]: e.target.value });
  };
  //   console.log("formData", formData);
  const handleCreate = async () => {
    try {
      const result = await create(formData).unwrap();
      navigate(result.redirect);
      console.log("Project created successfully:", result);
      // Optionally, reset the form or provide user feedback here
    } catch (error) {
      console.error("Failed to create project:", error);
      // Handle error (e.g., show error message to user)
    }
  };
  return (
    <Stack
      sx={{
        flex: 1,
        backgroundColor: medGrey,
        maxWidth: { lg: "800px" },
        p: matches ? 2 : 4,
        maxHeight: "100%",
        m: { xs: 0, sm: 0, md: 2, lg: 2, xl: "auto" },
        borderRadius: { sm: 0, md: 4 },
        height: matches ? "100%" : "unset",
      }}
    >
      <CreateProjectFormContainer
        formData={formData}
        handleChange={handleChange}
        handleCreate={handleCreate}
        error={false}
        lineType={lineType}
      >
        {radios && radios.length > 0 && (
          <Stack gap={2}>
            {radios.map((radio) => (
              <FormRadioButtons
                key={radio.label}
                handleChange={handleChange}
                label={radio.label}
                options={radio.options}
              />
            ))}
          </Stack>
        )}
      </CreateProjectFormContainer>
    </Stack>
  );
}
