import React from "react";

import { HelpSection } from "../components/HelpSection";
import { HelpSubsection } from "../components/HelpSubsection";
import { HelpBody } from "../components/HelpBody";
import { HelpList } from "../components/HelpList";
import { HelpListItem } from "../components/HelpListItem";
import { HelpOrderedList } from "../components/HelpOrderedList";
import { KeyboardArrowRight } from "@mui/icons-material";
import { Box, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Accounts() {
  const navigate = useNavigate();
  return (
    <HelpSection title="Accounts & Registration" id="accounts">
      <HelpSubsection title="Guest Accounts" id="guest-accounts">
        <HelpBody>
          Users may explore DNA Subway as a guest without creating an account.
        </HelpBody>
        <HelpBody><strong>Guest account limitations:</strong></HelpBody>
        <HelpList>
          <HelpListItem>Work is not saved beyond a single session.</HelpListItem>
          <HelpListItem>Features requiring elevated permissions—such as Nanopore basecalling—are unavailable.</HelpListItem>
          <HelpListItem>Uploaded data may have size limits.</HelpListItem>
        </HelpList>
        <HelpBody>
          <strong><em>To use a guest account:</em></strong>
        </HelpBody>
        <HelpOrderedList>
	  <HelpListItem>Visit{" "}<a href="https://dnasubway.org/">dnasubway.org</a></HelpListItem>
	  <HelpListItem>Select “Continue as Guest” from the navigation bar.</HelpListItem>
        </HelpOrderedList>
      </HelpSubsection>
      <HelpSubsection title="Registered Accounts" id="registered-accounts">
        <HelpBody>
          Creating an account allows work to be saved across sessions and unlocks additional features.
        </HelpBody>
        <HelpBody><strong>Benefits:</strong></HelpBody>
        <HelpList>
          <HelpListItem>Persistent project storage — data will be saved for 6 months. <strong style={{ color: 'darkred' }}>You must login and request data preservation when system reminders notify you of data storage expiration.</strong></HelpListItem>
          <HelpListItem><span style={{ color: 'darkred' }}>Access to classroom features (for verified educators)</span></HelpListItem>
          <HelpListItem>Eligibility for Nanopore basecalling (verified faculty only)</HelpListItem>
        </HelpList>
        <HelpBody><strong>Recommended:</strong></HelpBody>
        <HelpBody>
          Use a school‑associated email for account creation (e.g., “.edu” email address domains).
        </HelpBody>
        <HelpBody><strong><em>To register:</em></strong></HelpBody>
        <HelpOrderedList>
	  <HelpListItem>Visit{" "}<a href="https://dnasubway.org/">dnasubway.org</a></HelpListItem>
	  <HelpListItem>Click “Create Account”</HelpListItem>
	  <HelpListItem>Complete the registration form</HelpListItem>
        </HelpOrderedList>
      </HelpSubsection>

      <HelpSubsection title="Lost or Forgotten Passwords" id="forgot-password">
        <HelpBody>
          <strong><em>To reset a password:</em></strong>
        </HelpBody>
        <HelpOrderedList>
	  <HelpListItem>Visit{" "}<a href="https://dnasubway.org/sign-in">dnasubway.org/sign-in</a></HelpListItem>
	  <HelpListItem>Click “Forgot password?”</HelpListItem>
	  <HelpListItem>Follow the email instructions to reset your credentials</HelpListItem>
        </HelpOrderedList>
      </HelpSubsection>
    </HelpSection>
  );
}
