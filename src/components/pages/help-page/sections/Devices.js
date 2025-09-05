import React from "react";

import { HelpSection } from "../components/HelpSection";
import { HelpBody } from "../components/HelpBody";

export default function Devices() {
  return (
    <HelpSection title="Device Requirements">
      <HelpBody>
        DNA Subway is designed for use on most modern web browsers on either a
        Desktop, laptop, tablet, or smartphone. No special software or
        adjustments are required from the user.
      </HelpBody>
      <HelpBody>
        <strong>Note:</strong> Some tablets or smartphone devices have
        limitations in uploading files and data via the web. Where applicable,
        we will provide warnings or additional advice.
      </HelpBody>
      <HelpBody>
        DNA Subway has also been designed with increased accessibility features,
        including for those using screen readers and/or with specific visual
        requirements.
      </HelpBody>
    </HelpSection>
  );
}
