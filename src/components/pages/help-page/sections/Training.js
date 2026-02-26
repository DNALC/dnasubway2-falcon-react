import React, { useState } from "react";
import { Box, Button } from "@mui/material";
import { HelpCollapsibleSection } from "../components/HelpCollapsibleSection";
import { HelpBody } from "../components/HelpBody";
import { HelpList } from "../components/HelpList";
import { HelpListItem } from "../components/HelpListItem";

export function Training() {
  const [expandedId, setExpandedId] = useState(null);
  return (
    <HelpCollapsibleSection title="DNA Subway 2.0 Educator Webinar Recording" id="webinar-recording" expandedId={expandedId} setExpandedId={setExpandedId}>
      <HelpBody>
        With the legacy platform retiring in June 2025, this webinar guides viewers through the essential transition to <em>DNA Subway 2.0</em>. It includes a walkthrough of the new mobile-first interface, demonstration of expanded Blue Line capabilities for Oxford Nanopore sequencing, and discussion of practical steps for migrating curriculum.
      </HelpBody>
      <Box><Button href="https://www.youtube.com/watch?v=zynQhhtjT-s" target="_blank" variant="outlined">View on YouTube</Button></Box>
    </HelpCollapsibleSection>
  );
}
