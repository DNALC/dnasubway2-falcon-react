import React from "react";

import { HelpSection } from "../components/HelpSection";
import { HelpBody } from "../components/HelpBody";
import { HelpList } from "../components/HelpList";
import { HelpListItem } from "../components/HelpListItem";

export default function Devices() {
  return (
    <HelpSection title="User Requirements" id="user-requirements">
      <HelpBody>
        DNA Subway runs on modern web browsers on desktops, laptops, tablets, and smartphones. No software installation is required.
      </HelpBody>
      <HelpBody>
        <strong>Recommended:</strong>
      </HelpBody>
      <HelpList>
        <HelpListItem>Updated browser (Chrome, Firefox, Safari, Edge)</HelpListItem>
        <HelpListItem>Reliable internet connection</HelpListItem>
      </HelpList>
      <HelpBody>
        <strong>Notes:</strong>
      </HelpBody>
      <HelpList>
        <HelpListItem>Some mobile devices may limit file upload size or file‑selection behavior.</HelpListItem>
        <HelpListItem>Accessibility features, including screen‑reader support and improved contrasts, are built into the interface.</HelpListItem>
      </HelpList>
    </HelpSection>
  );
}
