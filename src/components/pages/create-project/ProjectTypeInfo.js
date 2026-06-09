import {
  Add,
  ModeEdit,
  Troubleshoot,
} from "@mui/icons-material";
import {
  Box,
  Stack,
  Step,
  StepContent,
  StepLabel,
  Stepper,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React from "react";
const CustomStepIcon = ({ icon, active }) => {
  const theme = useTheme();
  // Define custom styles here
  const commonStyles = {
    borderRadius: 50,
    p: 0.75,
    backgroundColor: theme.palette.secondary.main,
    color: "white",
    width: "24px",
    height: "24px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };
  // Render the appropriate icon based on step index
  const icons = {
    1: <Add sx={commonStyles} />,
    2: <ModeEdit sx={commonStyles} />,
    3: <Troubleshoot sx={commonStyles} />,
  };

  return <Box>{icons[icon]}</Box>;
};

export default function ProjectTypeInfo(props) {
  const { lineType } = props;
  const matches = useMediaQuery((theme) => theme.breakpoints.down("md"));
  const theme = useTheme();
  const lineInfo = {
    blue: {
      title: "Blue Line:",
      subtitle: "Determine Sequence Relationships",
      steps: [
        {
          icon: <Add />,

          title: "Select",
          description:
            "Add DNA sequences to your project from several source options",
        },
        {
          icon: <ModeEdit />,

          title: "Edit",
          description:
            "View sequences and sequence traces, trim sequences, pair forward and reverse reads, and generate consensus sequences",
        },
        {
          icon: <Troubleshoot />,

          title: "Analyze",
          description:
            "Analyze sequences with bioinformatics tools including MUSCLE, BLASTN, and PHYLIP",
        },
      ],
    },
    purple: {
      title: "Purple Line (beta):",
      subtitle: "Metabarcoding Analysis",
      steps: [
        {
          icon: <Add />,
          title: "Select",
          description: "Metadata and quality control",
        },
        {
          icon: <ModeEdit />,
          title: "Edit",
          description: "Clustering sequences",
        },
        {
          icon: <Troubleshoot />,
          title: "Analyze",
          description: "Alpha and beta diversity",
        },
      ],
    },
    orange: {
      title: "Orange Line (beta):",
      subtitle: "Small Genome Assembly",
      steps: [
        {
          icon: <Add />,
          title: "Select",
          description: "Metadata and quality control",
        },
        {
          icon: <ModeEdit />,
          title: "Quality Control",
          description: "QC with Fastp and Subsampling Reads with Rasusa",
        },
        {
          icon: <Troubleshoot />,
          title: "Assembly and Annotation",
          description: "Assembly with Flye, Quality Assessment with QUAST, and Annotation with Prokka or pLannotate",
        },
      ],
    },
    green: {
      title: "Green Line:",
      subtitle: "Genome Assembly",
      steps: [
        {
          icon: <Add />,

          title: "Manage",
          description:
            "Add DNA sequences to your project from several source options",
        },
        {
          icon: <ModeEdit />,

          title: "Analyze",
          description: "Description",
        },
        {
          icon: <Troubleshoot />,

          title: "Explore",
          description:
            "Assemble genomes using SPAdes and evaluate assembly quality with QUAST",
        },
      ],
    },
  };
  const steps = lineInfo[lineType].steps;

  return (
    <Stack
      direction={"column"}
      p={matches ? 2 : 4}
      margin={{ sm: "2", md: "auto" }}
      sx={{ flex: 1, width: { sm: "100%", md: "60%" } }}
    >
      <Stack
        direction={"column"}
        gap={0.5}
        mb={3}
        textAlign={{ md: "left", sm: "center", xs: "center" }}
      >
        <Typography
          variant={matches ? "h6" : "h5"}
          sx={{
            fontWeight: "bold",
            fontFamily: "poppins",
            color: theme.palette.secondary.main,
          }}
        >
          {lineInfo[lineType].title}
        </Typography>
        <Typography
          variant={matches ? "subtitle1" : "h5"}
          sx={{ fontFamily: "poppins", color: theme.palette.secondary.main }}
        >
          {lineInfo[lineType].subtitle}
        </Typography>
      </Stack>
      <Box
        sx={{
          alignContent: "center",
          borderRadius: 4,
        }}
      >
        <Stack sx={{ pr: !matches ? 3 : "" }}>
          <Stepper
            orientation={matches ? "horizontal" : "vertical"}
            alternativeLabel={matches}
          >
            {steps.map((step, index) => (
              <StepComponent
                key={index}
                index={index + 1}
                title={step.title}
                description={step.description}
                textColor={theme.palette.secondary.main}
                last={index === steps.length - 1}
              />
            ))}
          </Stepper>
        </Stack>
      </Box>
    </Stack>
  );
}

function StepComponent(props) {
  const { title, description, index, textColor, last } = props;

  const matches = useMediaQuery((theme) => theme.breakpoints.down("md"));
  return (
    <Step active={!matches} index={index - 1} last={last}>
      <StepLabel
        sx={{ marginTop: 0 }}
        slots={{
          stepIcon: CustomStepIcon,
        }}
        slotProps={{
          stepIcon: {
            icon: index,
          },
        }}
        // StepIconComponent={(props) => (
        //   <CustomStepIcon icon={1} lineType={'purple'} {...props} />
        // )}
      >
        <Typography variant={matches ? "subtitle1" : "h6"} color={textColor}>
          {title}
        </Typography>
      </StepLabel>
      {!matches && (
        <StepContent>
          <p style={{ color: textColor }}>{description}</p>
        </StepContent>
      )}
    </Step>
  );
}
