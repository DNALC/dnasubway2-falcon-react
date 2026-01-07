import React from "react";
import { HelpBody } from "../components/HelpBody";
import { HelpList } from "../components/HelpList";
import { HelpListItem } from "../components/HelpListItem";
import { HelpSection } from "../components/HelpSection";
export function Intro() {
  return (
    <HelpSection title="Introduction" id="intro">
      <HelpBody>
	DNA Subway is an educational bioinformatics platform that allows students to analyze DNA sequences using research‑grade computational tools through an easy‑to‑use graphical interface. The platform supports both Sanger sequencing and Oxford Nanopore sequencing workflows through the Blue Line. This document introduces platform requirements, account types, core concepts, and general orientation before users begin Sanger‑ or Nanopore‑specific workflows.
      </HelpBody>
      <HelpBody>
        <strong>Note: Current documentation supports account creation and Blue Line workflows. As more DNA Subway 2.0 workflows are released, this documentation will be updated.</strong>
      </HelpBody>
    </HelpSection>
  );
}
