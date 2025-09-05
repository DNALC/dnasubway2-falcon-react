import { ExpandMore, InfoOutlined } from "@mui/icons-material";
import { Box, Button, ButtonBase, Typography } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import {
  Accordion,
  AccordionCollapse,
  AccordionContext,
  Card,
  useAccordionButton,
} from "react-bootstrap";
import { blue } from "./Colors.js";

function CustomToggle({ children, eventKey, callback }) {
  const { activeEventKey } = useContext(AccordionContext);
  const decoratedOnClick = useAccordionButton(
    eventKey,
    () => callback && callback(eventKey)
  );
  const isCurrentEventKey = activeEventKey === eventKey;
  const text = { isCurrentEventKey } ? "open" : "close";

  return (
    <ButtonBase
      style={{ backgroundColor: isCurrentEventKey ? "" : "", color: "#0039A6" }}
      className="my-2 mx-0 px-0 flex-fill align-items-center justify-content-left text-start"
      onClick={decoratedOnClick}
      disableTouchRipple
      focusVisibleClassName="process-focused"
      size="large"
      sx={{
        "&.Mui-focusVisible": {
          outline: `2px solid ${blue}`,
        },
      }}
    >
      {children}
    </ButtonBase>
  );
}
/**
 * Renders the header section for a project, displaying its title, type, description, and creation date.
 *
 * @component
 * @param {Object} props
 * @param {Object} props.projectData - The data object containing project information.
 * @param {Object} [props.projectData.project] - The project details.
 * @param {string} [props.projectData.project.title] - The title of the project.
 * @param {string} [props.projectData.project.sequencing_type] - The sequencing type of the project.
 * @param {string} [props.projectData.project.description] - The description of the project.
 * @param {string} [props.projectData.project.created_date] - The creation date of the project (ISO string).
 * @returns {JSX.Element} The rendered project header component.
 */
export default function ProjectHeader({ projectData }) {
  const title = projectData?.project?.title || "Project Title";
  const type = projectData?.project?.sequencing_type || "Type";
  const description = projectData?.project?.description ?? "Description";
  const dateString = projectData?.project?.created_date;
  const date_created = new Date(dateString);
  const created_date = Number.isNaN(date_created.getTime())
    ? "MM/DD/YYYY"
    : date_created.toLocaleDateString(undefined, {
        timeZone: "UTC",
      });
  return (
    <Accordion style={{ padding: 0 }}>
      <Card
        className="my-2"
        style={{ backgroundColor: blue, color: "white", boxShadow: "none" }}
      >
        <Box
          className="flex-fill px-0 mx-4 my-1 justify-content-start"
          sx={{ textAlign: "left" }}
        >
          <CustomToggle eventKey="1">
            <Typography
              variant="h4"
              fontFamily={"poppins"}
              color="white"
              fontWeight={500}
              textTransform={"capitalize"}
            >
              {title}
            </Typography>
          </CustomToggle>
          <AccordionCollapse eventKey="1">
            <Box>
              <Typography> Project Type: {type} </Typography>
              <Typography>
                {" "}
                Project Description: {description || "-"}
              </Typography>
              <Typography>Date Created: {created_date}</Typography>
            </Box>
          </AccordionCollapse>
        </Box>
      </Card>
    </Accordion>
  );
}
