import React from "react";
import { Link } from "@mui/material";
import { HelpSection } from "../components/HelpSection";

const tocItems = [
  { label: "Introduction", href: "#intro", level: 0 },
  { label: "User Requirements", href: "#user-requirements", level: 0 },
  { label: "Accounts & Registration", href: "#accounts", level: 0 },

  { label: "Guest Accounts", href: "#guest-accounts", level: 1 },
  { label: "Registered Accounts", href: "#registered-accounts", level: 1 },
  { label: "Lost or Forgotten Passwords", href: "#forgot-password", level: 1 },

  { label: "Blue Line – Introduction", href: "#blue-line-intro", level: 0 },
  { label: "DNA Subway 2.0 – Blue Line", href: "#blue-line", level: 0 },

  { label: "Overview", href: "#blue-line-overview", level: 1 },

  { label: "Sanger Sequencing", href: "#blue-line-sanger", level: 1 },
  { label: "SELECT — Importing Sanger Sequences", href: "#blue-line-sanger-select", level: 2 },
  { label: "EDIT — Trimming and Preparing Reads", href: "#blue-line-sanger-edit", level: 2 },
  { label: "Concept — Why Trim Sanger Sequences?", href: "#blue-line-sanger-trim-concept", level: 2 },
  { label: "Pair Sequences — Instructions", href: "#blue-line-sanger-pair", level: 2 },
  { label: "Edit Consensus — Instructions", href: "#blue-line-sanger-consensus-edit", level: 2 },
  { label: "Concept — What Is a Consensus Sequence?", href: "#blue-line-sanger-consensus-concept", level: 2 },

  { label: "Nanopore Sequencing", href: "#blue-line-nanopore", level: 1 },
  { label: "BASECALLING — Generating FASTQ files from POD5", href: "#blue-line-nanopore-basecall", level: 2 },
  { label: "SELECT — Importing Nanopore Sequences", href: "#blue-line-nanopore-select", level: 2 },
  { label: "EDIT — Filtering and Preparing Reads", href: "#blue-line-nanopore-edit-prepare", level: 2 },
  { label: "EDIT — Filtering, Trimming, and Generating Consensus", href: "#blue-line-nanopore-edit", level: 2 },
  { label: "Fastp", href: "#blue-line-nanopore-fastp", level: 2 },
  { label: "Concept — Why Filter Nanopore Reads?", href: "#blue-line-nanopore-filter-concept", level: 2 },
  { label: "Porechop", href: "#blue-line-nanopore-porechop", level: 2 },
  { label: "Concept — Why Remove Adapter Sequences?", href: "#blue-line-nanopore-adapter-concept", level: 2 },
  { label: "Medaka", href: "#blue-line-nanopore-medaka", level: 2 },
  { label: "Consensus sequences", href: "#blue-line-nanopore-consensus", level: 2 },

  { label: "ANALYZE — BLAST, MUSCLE, PHYLIP", href: "#blue-line-analyze", level: 1 },
  { label: "BLASTn — Search databases for matches", href: "#blue-line-blast", level: 1 },
  { label: "Concept — How to Interpret BLAST Results", href: "#blue-line-blast-concept", level: 1 },
  { label: "MUSCLE — Multiple sequence alignment", href: "#blue-line-muscle", level: 1 },
  { label: "Concept — Why Align Sequences?", href: "#blue-line-muscle-concept", level: 1 },
  { label: "PHYLIP — Phylogenetic tree construction", href: "#blue-line-phylip", level: 1 },
  { label: "Concept — What Can Phylogenetic Trees Tell Us?", href: "#blue-line-phylip-concept", level: 1 },
  { label: "Glossary", href: "#blue-line-glossary", level: 1 },
];

export function TableOfContents() {
  return (
    <HelpSection title="Table of Contents" id="toc">
      {tocItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          underline="none"
          color="text.primary"
          sx={{
            pl: item.level * 2,
            fontSize:
              item.level === 0
                ? "0.95rem"
                : item.level === 1
                ? "0.9rem"
                : "0.85rem",
            fontWeight: item.level === 0 ? 500 : 400,
            cursor: "pointer",
            "&:hover": {
              color: "primary.main",
              textDecoration: "underline",
            },
          }}
        >
          {item.label}
        </Link>
      ))}
    </HelpSection>
  );
}
