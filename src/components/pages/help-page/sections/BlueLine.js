import React from "react";
import { HelpSection } from "../components/HelpSection";
import { HelpBody } from "../components/HelpBody";
import { HelpList } from "../components/HelpList";
import { HelpListItem } from "../components/HelpListItem";
import { HelpSubsection } from "../components/HelpSubsection";
/*import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";*/
//import { ExpandMore, KeyboardArrowRight } from "@mui/icons-material";
//import SubwaySignButton from "../components/SubwaySignButton";

export function BlueLine() {
  return (
    <HelpSection title="Blue Line">
      <HelpSubsection title="Overview">
        <HelpBody>
          The DNA Subway Blue Line is mainly used to analyze short regions of
          DNA sequence, such as DNA barcodes. With Blue Line, you can explore
          how DNA sequences are related by:
        </HelpBody>
        <HelpList>
          <HelpListItem>
            Comparing sequences you collected yourself
          </HelpListItem>
          <HelpListItem>
            Using reference sequences provided within the platform
          </HelpListItem>
          <HelpListItem>
            Importing additional sequences from public databases, like GenBank
            at the National Center for Biotechnology Information (NCBI)
          </HelpListItem>
        </HelpList>

        <HelpBody>Blue Line includes tools that let you:</HelpBody>
        <HelpList>
          <HelpListItem>Check the quality of your DNA sequences</HelpListItem>
          <HelpListItem>
            Search for specific sequences in public databases
          </HelpListItem>
          <HelpListItem>
            Align multiple sequences so they can be compared
          </HelpListItem>
          <HelpListItem>
            Build phylogenetic trees to infer relationships among sequences
          </HelpListItem>
        </HelpList>
      </HelpSubsection>
      {/* <SubwaySignButton text="Edit" onClick={() => {}} />
      <Accordion
        elevation={0}
        sx={{
          border: "2px solid !important",
          borderColor: "primary.main !important",
          borderRadius: 2,
        }}
        slotProps={{
          heading: {
            component: "h6",
            sx: { color: "primary.main", fontWeight: 500 },
          },
          root: {
            sx: {
              border: "2px solid !important",
              borderColor: "primary.main !important",
              borderRadius: 2,
            },
          },
        }}
      >
        <AccordionSummary
          expandIcon={<KeyboardArrowRight />}
          aria-controls="panel1-content"
          id="panel1-header"
          elevation={0}
        >
          <Typography
            variant="h6"
            fontWeight={500}
            sx={{ color: "primary.main" }}
          >
            Sanger Sequencing
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <HelpBody>Description of Sanger sequencing coming soon.</HelpBody>
        </AccordionDetails>
      </Accordion> */}
      <HelpSubsection title="Sanger Sequencing">
        {/* <HelpBody>
          Sanger sequencing is a method for determining the nucleotide sequence
          of DNA. It is based on the selective incorporation of
          chain-terminating dideoxynucleotides by DNA polymerase during in vitro
          DNA replication.
        </HelpBody> */}
      </HelpSubsection>
      <HelpSubsection title="Nanopore Sequencing">
        {/* <HelpBody>
          Nanopore sequencing is a third-generation sequencing technology that
          enables the real-time analysis of long DNA or RNA molecules. It works
          by passing a single strand of nucleic acid through a nanopore, which
          detects changes in ionic current to identify the sequence of bases.
        </HelpBody> */}
      </HelpSubsection>

      <HelpSubsection title="Glossary"></HelpSubsection>
    </HelpSection>
  );
}

/*const glossaryTerms = [
  {
    term: "BLAST",
    definition:
      "(Basic Local Alignment Search Tool), A computer program that compares your DNA (or protein) sequence to millions of sequences in databases. It finds regions of similarity and helps identify what organism your sequence may come from or which genes it may be related to.",
  },
  {
    term: "DNA Barcode",
    definition:
      "A short piece of DNA (usually from a standard region of a gene, like COI in animals or rbcL in plants) that can be used to identify species.",
  },
  {
    term: "FASTA Format",
    definition:
      "A standard text-based way of writing DNA or protein sequences. Each sequence has two parts, a header line that starts with a > symbol and gives the sequence a name or ID. This is followed by the actual sequence, written underneath as a string of letters (A, T, C, G for DNA).",
  },
  {
    term: "GenBank",
    definition:
      "A public database containing DNA sequences submitted by researchers around the world.",
  },
  {
    term: "Homologous",
    definition:
      "A term that describes genes or sequences that share a common origin. If two sequences are homologous, it means they came from a hypothesized ancestral sequence, even if they’ve changed over time.",
  },
  {
    term: "Multiple Sequence Alignment (MSA)",
    definition:
      "A method for arranging DNA sequences side-by-side so that similarities and differences can be compared across species.",
  },
  {
    term: "Phylogenetic Tree",
    definition:
      "A branching diagram that hypothesizes how species might be related to each other based on DNA or other traits—like a family tree for organisms.",
  },
  {
    term: "Sanger Sequencing",
    definition:
      "A method for determining the order of DNA bases (A, T, C, G) in a short stretch of DNA. Sanger sequencing is often used for DNA barcoding because it produces accurate results, but it is limited to relatively short sequences (usually up to ~1,000 base pairs).",
  },
  {
    term: "Nanopore Sequencing",
    definition: "",
  },
];*/
