import {
  Add,
  ExitToApp,
  IosShare,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  ModeEdit,
  Troubleshoot,
} from "@mui/icons-material";
import React from "react";
import Select from "./BlueLine/Select";
import Edit from "./BlueLine/sanger/edit/Edit";
import Analyze from "./BlueLine/sanger/analyze/Analyze";
import NanoSelect from "./BlueLine/nanopore/nano-select/NanoSelect";
import { NanoEdit } from "./BlueLine/nanopore/nano-edit/NanoEdit";
import {
  Box,
  Button,
  ButtonGroup,
  Paper,
  Stack,
  Step,
  StepButton,
  StepContent,
  StepLabel,
  Stepper,
  styled,
  SvgIcon,
  Typography,
  useTheme,
} from "@mui/material";
import { Link } from "react-router-dom";
import SelectCard from "./purple-line/select/SelectCard";
import PurpleSelectMain from "./purple-line/select/PurpleSelectMain";
import PurpleEditMain from "./purple-line/edit/PurpleEditMain";
import PurpleAnalyzeMain from "./purple-line/analyze/PurpleAnalyzeMain";

const CustomIcon = styled(SvgIcon)(({ theme }) => ({
  borderRadius: 50,
  padding: theme.spacing(0.75),
  backgroundColor: theme.palette.secondary.main,
  width: "24px",
  height: "24px",
  color: "white",
  fill: "white",
}));
const icons = [
  <CustomIcon component={Add} />,
  <CustomIcon component={ModeEdit} />,
  <CustomIcon component={Troubleshoot} />,
];

const steps = {
  blue: [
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
  ],
  purple: [
    {
      label: "Manage",
      description: <PurpleSelectMain />,
      icon: icons[0],
    },
    {
      label: "Refine",
      description: <PurpleEditMain />,
      icon: icons[1],
    },
    {
      label: "Analyze",
      description: <PurpleAnalyzeMain />,
      icon: icons[2],
    },
  ],
  green: [
    {
      label: "Manage",
      description: <Box height={"200px"} />,
      icon: icons[0],
    },
    {
      label: "Analyze",
      description: <Box height={"200px"} />,

      icon: icons[1],
    },
    {
      label: "Explore",
      description: <Box height={"200px"} />,

      icon: icons[2],
    },
  ],
};
export default function ProjectStepper(props) {
  const { lineType } = props;
  const [activeStep, setActiveStep] = React.useState(0);
  const labelRefs = React.useRef({});

  const theme = useTheme();
  const iconFormat = {
    borderRadius: 50,
    p: 0.75,
    backgroundColor: theme.palette.secondary.main,
    width: "24px",
    height: "24px",
  };
  const handleStep = (step) => () => {
    setActiveStep(step);
  };
  const handleScroll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  //   console.log("steps", steps[lineType]);
  return (
    <Stack
      sx={{
        width: "100%",
        maxWidth: "1300px",
        margin: "auto",
        width: "95dvw",
        textAlign: "center",
      }}
    >
      <Stepper
        nonLinear
        activeStep={activeStep}
        orientation="vertical"
        sx={{ px: 0, my: 1 }}
      >
        {steps[lineType].map((step, index) => (
          <Step key={step.label}>
            <CustomStepButton
              lineType={lineType}
              step={step}
              index={index}
              onClick={handleStep(index)}
              labelRefs={labelRefs}
              activeStep={activeStep}
            />
            <CustomStepContent
              step={step}
              index={index}
              steps={steps[lineType]}
              setActiveStep={setActiveStep}
            />
          </Step>
        ))}
      </Stepper>
      {activeStep === steps[lineType].length && (
        <Paper elevation={0} sx={{ p: 3 }}>
          <Typography>You have completed your project!</Typography>
          <Button component={Link} to="/dashboard" sx={{ mt: 1, mr: 1 }}>
            Return to Dashboard
          </Button>
          <Button
            component={Link}
            to={`/create/${lineType}`}
            sx={{ mt: 1, mr: 1 }}
          >
            Start a new project
          </Button>
        </Paper>
      )}
    </Stack>
  );
}

function CustomStepButton(props) {
  const { lineType, step, index, onClick, labelRefs, activeStep } = props;
  const theme = useTheme();
  return (
    <StepButton
      ref={(el) => (labelRefs.current[index] = el)}
      aria-controls={step.label}
      aria-expanded={activeStep === index}
      onClick={onClick}
      sx={{
        scrollPaddingTop: "100px",
        "&::before": {
          boxSizing: "content-box",
        },
        "&::after": {
          boxSizing: "content-box",
        },
        "&.Mui-focusVisible": {
          outline: `2px solid ${theme.palette.secondary.main}`,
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
  );
}
function CustomStepContent(props) {
  const { step, index, steps, setActiveStep } = props;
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
      sx={{ paddingRight: 0 }}
      slotProps={{
        transition: {
          unmountOnExit: false,
          timeout: "auto",
          onExited: () => {
            handleScroll();
          },
        },
      }}
    >
      <div>{step.description}</div>
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          flexDirection: "row",
        }}
      >
        <ButtonGroup className="mx-0 px-0 justify-content-end" sx={{ gap: 3 }}>
          <Button
            size="small"
            variant="outlined"
            disabled={index === 0}
            onClick={handleBack}
            className="py-2 mt-1 px-4  "
            startIcon={<KeyboardArrowLeft />}
            sx={{
              borderRadius: `4px !important`,
              borderRightColor: "currentcolor !important",
            }}
          >
            Back
          </Button>
          <Button
            size="small"
            variant="contained"
            onClick={handleNext}
            className="py-2 mt-1 px-4 mx-3"
            endIcon={<KeyboardArrowRight />}
            sx={{ borderRadius: `4px !important` }}
          >
            {index === steps.length - 1 ? "Finish" : `Next Stop`}
          </Button>
        </ButtonGroup>
      </Box>
    </StepContent>
  );
}
