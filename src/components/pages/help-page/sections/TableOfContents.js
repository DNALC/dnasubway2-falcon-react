import React from "react";
import { Box, IconButton, Drawer, Link, useMediaQuery, useTheme } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { HelpSection } from "../components/HelpSection";
import { purpleLineTocItems } from "./PurpleLine";

const commonTocItems = [
  { label: "Introduction", href: "#intro", level: 0 },
  { label: "User Requirements", href: "#user-requirements", level: 0 },
  { label: "Accounts & Registration", href: "#accounts", level: 0 },
  { label: "Guest Accounts", href: "#guest-accounts", level: 1 },
  { label: "Registered Accounts", href: "#registered-accounts", level: 1 },
  { label: "Lost or Forgotten Passwords", href: "#forgot-password", level: 1 },
];

const blueLineTocItems = [
  { label: "DNA Subway 2.0 – Blue Line", href: "#blue-line", level: 0 },
  { label: "Introduction", href: "#blue-line-intro", level: 1 },
  { label: "Overview", href: "#blue-line-overview", level: 1 },
  { label: "Sanger SELECT", href: "#blue-line-sanger-select", level: 1 },
  { label: "Nanopore SELECT", href: "#blue-line-nanopore-basecall", level: 1 },
  { label: "Sanger EDIT", href: "#blue-line-sanger-edit", level: 1 },
  { label: "Pair Sequences — Instructions", href: "#blue-line-sanger-pair", level: 2 },
  { label: "Edit Consensus — Instructions", href: "#blue-line-sanger-consensus-edit", level: 2 },
  { label: "Nanopore EDIT", href: "#blue-line-nanopore-edit-prepare", level: 1 },
  { label: "Fastp", href: "#blue-line-nanopore-fastp", level: 2 },
  { label: "Porechop", href: "#blue-line-nanopore-porechop", level: 2 },
  { label: "Medaka", href: "#blue-line-nanopore-medaka", level: 2 },
  { label: "Consensus sequences", href: "#blue-line-nanopore-consensus", level: 2 },
  { label: "ANALYZE — BLAST, MUSCLE, PHYLIP", href: "#blue-line-analyze", level: 1 },
  { label: "BLASTn — Search databases for matches", href: "#blue-line-blast", level: 2 },
  { label: "MUSCLE — Multiple sequence alignment", href: "#blue-line-muscle", level: 2 },
  { label: "PHYLIP — Phylogenetic tree construction", href: "#blue-line-phylip", level: 2 },
  { label: "Glossary", href: "#blue-line-glossary", level: 1 },
];

export function TableOfContents({ lineType = "blue" }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [open, setOpen] = useState(false);
  const lineItems = lineType === "purple" ? purpleLineTocItems : blueLineTocItems;
  const tocItems = [...commonTocItems, ...lineItems];

  const tocContent = (
    <Box sx={{ margin: isMobile ? "12px" : "auto" }}>
      <HelpSection id="toc">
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
            onClick={() => isMobile && setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </HelpSection>
    </Box>
  );

  if (isMobile) {
    return (
      <>
        <IconButton
          onClick={() => setOpen(true)}
          sx={{
            position: "fixed",
            top: 70,
            left: 0,
            zIndex: 1200,
            bgcolor: "background.paper",
            boxShadow: 1,
          }}
        >
          <MenuIcon />
        </IconButton>
        <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
          {tocContent}
        </Drawer>
      </>
    );
  }

  return (
    <Box
      sx={{
        flex: "0 0 250px",
        position: "sticky",
        top: "5em",
        border: "1px solid",
        borderColor: "divider",
        p: 2,
        bgcolor: "grey.50",
        maxHeight: "90vh",
        overflowY: "auto",
        alignSelf: "flex-start",
      }}
    >
      {tocContent}
    </Box>
  );
}
