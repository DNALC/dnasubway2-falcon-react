import React from "react";
import { HelpSection } from "../components/HelpSection";
import { HelpBody } from "../components/HelpBody";
import { HelpList } from "../components/HelpList";
import { HelpListItem } from "../components/HelpListItem";

export function BlueLineIntro() {
  return (
    <HelpSection title="Blue Line – Introduction" id="blue-line-intro">
      <HelpBody>
        The Blue Line is used to analyze short DNA sequences—most commonly DNA barcodes (e.g., ‘COI’, ‘rbcL’, ‘ITS.’). The Blue Line can be used with either Sanger or Oxford Nanopore sequencing data.
      </HelpBody>
      <HelpBody><strong>Use Blue Line to:</strong></HelpBody>
      <HelpList>
        <HelpListItem>
          Import DNA sequences.
        </HelpListItem>
        <HelpListItem>
          Assess sequence quality and clean sequence data.
        </HelpListItem>
        <HelpListItem>
          Generate consensus sequences.
        </HelpListItem>
        <HelpListItem>
          Compare sequences using BLAST.
        </HelpListItem>
        <HelpListItem>
          Align sequences using MUSCLE.
        </HelpListItem>
        <HelpListItem>
          Infer sequence relationships using PHYLIP.
        </HelpListItem>
      </HelpList>

      <HelpBody>After completing this general introduction, choose the workflow matching your sequencing method:</HelpBody>
      <HelpList>
        <HelpListItem>Blue Line – Sanger Workflow</HelpListItem>
        <HelpListItem>Blue Line – Nanopore Workflow</HelpListItem>
      </HelpList>
      <HelpBody>By studying DNA sequences, you may be able to identify species based on closely related matches or make inferences about how species are related to one another.</HelpBody>
    </HelpSection>
  );
}
