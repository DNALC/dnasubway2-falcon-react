import * as React from "react";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import StepContent from "@mui/material/StepContent";

import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Select from "../Select";
import Edit from "../sanger/edit/Edit";

import Analyze from "../sanger/analyze/Analyze";
import { ButtonGroup, Row } from "react-bootstrap";
import { Button, StepButton } from "@mui/material";
import {
  Add,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  ModeEdit,
  Troubleshoot,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import { blue } from "./Colors";

const icons = [
  <Add
    htmlColor="white"
    sx={{
      borderRadius: 50,
      p: 0.75,
      backgroundColor: "#0039A6",
      width: "24px",
      height: "24px",
    }}
  />,
  <ModeEdit
    htmlColor="white"
    sx={{
      borderRadius: 50,
      p: 0.75,
      backgroundColor: "#0039A6",
      outline: "none",
      width: "24px",
      height: "24px",
    }}
  />,
  <Troubleshoot
    htmlColor="white"
    sx={{
      borderRadius: 50,
      p: 0.75,
      backgroundColor: "#0039A6",
      outline: "none",
      width: "24px",
      height: "24px",
    }}
  />,
];

/**
 * VerticalLinearStepper is a React component that renders a vertical stepper UI for sequencing workflows.
 * The steps and their content are dynamically determined based on the sequencing type ("sanger" or other).
 * Users can navigate between steps, and upon completion, are presented with options to return to the dashboard or start a new project.
 *
 * @component
 * @returns {JSX.Element} The rendered vertical stepper component.
 */

export default function VerticalLinearStepper() {
  const labelRefs = React.useRef({});

  const steps = [
    {
      label: "Select",
      description: <Select />,
      icon: icons[0],
    },
    {
      label: "Edit",
      description: <Edit />,
      icon: icons[1],
    },
    {
      label: "Analyze",
      description: <Analyze />,
      icon: icons[2],
    },
  ];
  const [activeStep, setActiveStep] = React.useState(0);

  const handleStep = (step) => () => {
    setActiveStep(step);
  };
  const handleScroll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Row style={{ maxWidth: "1300px", width: "95dvw", textAlign: "center" }}>
      {/* <ProjectHeader projectData={projectData} /> */}
      {/* <ThemeProvider theme={theme}> */}
      <Stepper
        nonLinear
        role="tablist"
        activeStep={activeStep}
        orientation="vertical"
        className="px-0 my-1"
      >
        {steps.map((step, index) => (
          <Step key={step.label}>
            <StepButton
              ref={(el) => (labelRefs.current[index] = el)}
              aria-controls={step.label}
              aria-expanded={activeStep === index}
              onClick={handleStep(index)}
              sx={{
                scrollPaddingTop: "100px",
                "&::before": {
                  boxSizing: "content-box",
                },
                "&::after": {
                  boxSizing: "content-box",
                },
                "&.Mui-focusVisible": {
                  outline: `2px solid ${blue}`,
                },
              }}
              className="py-0 my-0 mb-0 flex-fill"
              icon={step.icon}
            >
              <div
                className="py-1 bg-1100 text-200 flex-fill"
                style={{ width: "100%", borderRadius: 2 }}
              >
                <div className="my-1 bg-100" style={{ height: "1px" }}></div>
                <div className="h3 mx-3 my-1 text-white">{step.label}</div>
              </div>
            </StepButton>

            <InnerStepContent
              step={step}
              steps={steps}
              index={index}
              setActiveStep={setActiveStep}
            />
          </Step>
        ))}
      </Stepper>
      {/* </ThemeProvider> */}
      {activeStep === steps.length && (
        <Paper elevation={0} sx={{ p: 3 }}>
          <Typography>You have completed your project!</Typography>
          <Button component={Link} to="/dashboard" sx={{ mt: 1, mr: 1 }}>
            Return to Dashboard
          </Button>
          <Button component={Link} to="/create/blue" sx={{ mt: 1, mr: 1 }}>
            Start a new project
          </Button>
        </Paper>
      )}
    </Row>
  );
}

function InnerStepContent(props) {
  const { step, steps, index, setActiveStep } = props;
  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    handleScroll();
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
    handleScroll();
  };
  const handleScroll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <StepContent
      id={step.label}
      className=""
      style={{ paddingRight: 0 }}
      slotProps={{
        transition: {
          unmountOnExit: false,
          timeout: "auto",
          onExited: () => {
            handleScroll();
            // console.log(labelRefs.current[index]);
            // console.log(activeStep, index);
            // if (index !== 0 && index + 1 === activeStep) {
            //   labelRefs.current[index].scrollIntoView({
            //     behavior: "smooth",
            //     block: "start",
            //   });
            // } else if (index === 0 && activeStep === index) {
            //   labelRefs.current[index].scrollIntoView({
            //     behavior: "smooth",
            //     block: "start",
            //   });
            // }
          },
        },
      }}
    >
      <div>{step.description}</div>
      <Row className="mx-0 px-0 my-0 justify-content-end text-end">
        <ButtonGroup
          className="mx-0 px-0 justify-content-end"
          style={{ gap: 4 }}
        >
          <Button
            size="small"
            variant="outlined"
            disabled={index === 0}
            onClick={handleBack}
            className="py-2 mt-1 px-4  "
            startIcon={<KeyboardArrowLeft />}
          >
            Back
          </Button>
          <Button
            size="small"
            variant="contained"
            onClick={handleNext}
            className="py-2 mt-1 px-4 mx-3"
            endIcon={<KeyboardArrowRight />}
          >
            {index === steps.length - 1 ? "Finish" : `Next Stop`}
          </Button>
        </ButtonGroup>
      </Row>
    </StepContent>
  );
}
