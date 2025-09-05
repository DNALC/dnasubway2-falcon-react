import React from "react";

import { HelpSection } from "../components/HelpSection";
import { HelpSubsection } from "../components/HelpSubsection";
import { HelpBody } from "../components/HelpBody";
import { Help, KeyboardArrowRight } from "@mui/icons-material";
import { Box, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Accounts() {
  const navigate = useNavigate();
  return (
    <HelpSection title="Accounts & Registration">
      <HelpSubsection title="Registered Accounts">
        <HelpBody>
          It is strongly recommended that users create a registered account to
          use DNA Subway.
        </HelpBody>
        <HelpBody>
          Creating a registered account allows you to save your work for future
          sessions, and access additional features not available to guest users.
          Users who have created an account and verified their email address can
          request access to advanced features like nanopore basecalling and
          exporting to GenBank through their profile settings.
        </HelpBody>

        <HelpBody>
          <strong>Note:</strong> We recommend users register with a school or
          institution email address when possible.
        </HelpBody>
        <Box>
          <Button
            variant="outlined"
            onClick={() => navigate("/create-account")}
            endIcon={<KeyboardArrowRight />}
          >
            Create an Account
          </Button>
        </Box>
        {/* <HelpBody sx={{ fontWeight: 500 }}>
          <a href="https://dnasubway.org/create-account">
            Click here to create an account
          </a>{" "}
        </HelpBody> */}
      </HelpSubsection>

      <HelpSubsection title="Guest Accounts">
        <HelpBody>
          If you do not wish to create a registered account, you may use DNA
          Subway as a guest. However, guest accounts will not have their work
          saved beyond a single session and some functionalities will be
          limited. Guest accounts are also disallowed from features which
          require additional approval (e.g. basecalling of Oxford Nanopore
          reads, upload of large datasets).
        </HelpBody>
        <HelpBody>
          To use Subway as a guest user, visit{" "}
          <a href="https://dnasubway.org/">dnasubway.org</a> and select
          “Continue as Guest” from the navigation bar located at the top of the
          page.
        </HelpBody>
        <HelpBody>
          <strong>Note: </strong>
          If you intend to use Subway frequently, or if you want to save your
          work for future sessions, create a registered account.
        </HelpBody>
      </HelpSubsection>
      <HelpSubsection title="Account Recovery">
        <HelpBody>
          If you have forgotten your account sign in credentials, you can reset
          your password by clicking the "Reset Password" button below. An email
          will be sent to your registered email address with instructions to
          reset your password.
        </HelpBody>
        <HelpBody>
          If you need further assistance, please contact us at{" "}
          <a href="mailto:dnalcadmin@cshl.edu">dnalcadmin@cshl.edu</a>.
        </HelpBody>
        <Box>
          <Button
            variant="outlined"
            onClick={() => navigate("/forgot")}
            endIcon={<KeyboardArrowRight />}
          >
            Reset Password
          </Button>
        </Box>
      </HelpSubsection>
    </HelpSection>
  );
}
