import React, { useState } from "react";
import { Box, Button } from "@mui/material";
import { HelpCollapsibleSection } from "../components/HelpCollapsibleSection";
import { HelpBody } from "../components/HelpBody";
import { HelpList } from "../components/HelpList";
import { HelpListItem } from "../components/HelpListItem";

export function Training() {
  const [expandedId, setExpandedId] = useState(null);
  return (
    <HelpCollapsibleSection title="DNA Subway 2.0 Educator Webinar - February 24" id="february-24-training" expandedId={expandedId} setExpandedId={setExpandedId}>
      <HelpBody>
        With the legacy platform retiring in June 2025, this workshop guides educators through the essential transition to <em>DNA Subway 2.0</em>. We will conduct a live walkthrough of the new mobile-first interface, demonstrate the expanded Blue Line capabilities for Oxford Nanopore sequencing, and cover the practical steps for migrating your curriculum. Join us to ensure your lab materials are updated and ready for the next academic year.
      </HelpBody>
      <HelpBody>
        Join <strong>Jason Williams</strong> on February 24<sup>th</sup> for a live, virtual demonstration of <em>DNA Subway 2.0</em>, with a walk-through of the new interface, enhanced Blue Line analysis tools, and more. This is your chance to ask questions, troubleshoot, and receive personalized guidance on how to integrate <em>DNA Subway 2.0</em> into your teaching.
      </HelpBody>
      <HelpBody>
        The session will cover the same material, sign up for the most suitable date and time.
      </HelpBody>
      <HelpList>
        <HelpListItem>Tuesday, February 24, 2026 7:00 p.m.–8:00 p.m. Eastern Time</HelpListItem>
        <HelpListItem>A Zoom link will be provided to participants after registration</HelpListItem>
      </HelpList>
      <Box><Button href="https://cshl-dnalc.zoom.us/webinar/register/WN_31dQAQ_qSFKkdhZO4Gi9hA#/registration" target="_blank" variant="outlined">Register</Button></Box>
    </HelpCollapsibleSection>
  );
}
