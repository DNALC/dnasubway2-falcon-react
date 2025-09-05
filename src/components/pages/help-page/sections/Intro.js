import React from "react";
import { HelpBody } from "../components/HelpBody";
import { HelpList } from "../components/HelpList";
import { HelpListItem } from "../components/HelpListItem";
import { HelpSection } from "../components/HelpSection";
export function Intro() {
  return (
    <HelpSection title="What is DNA Subway?">
      <HelpBody>
        DNA Subway is an educational bioinformatics platform for classroom
        analysis of DNA.
      </HelpBody>
      <HelpBody>
        Subway bundles research-grade bioinformatics tools, high-performance
        computing, and databases into workflows with an easy-to-use interface.
      </HelpBody>
      <HelpBody>"Riding" DNA Subway lines, students can:</HelpBody>
      <HelpList>
        <HelpListItem>
          Identify species using DNA barcodes and phylogenetic trees with Sanger
          or Oxford Nanopore sequencing (Blue Line - Beta release)
        </HelpListItem>
        <HelpListItem>
          Analyze metabarcoding and eDNA samples using QIIME or (Purple Line -
          Fall 2025).
        </HelpListItem>
        <HelpListItem>
          Assemble and annotate small genomes (“Orange” Line - Spring 2026)
        </HelpListItem>
      </HelpList>
    </HelpSection>
  );
}
