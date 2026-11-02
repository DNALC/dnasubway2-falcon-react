import React, { useEffect, useRef } from "react";
import { Tabs, Tab, Typography, Box } from "@mui/material";

const BLUE_LINE_HASH_TO_TAB = {
  "blue-line-sanger-select": 0,
  "blue-line-nanopore-select": 1,
  "blue-line-nanopore-basecall": 1,
  "blue-line-sanger-edit": 0,
  "blue-line-nanopore-edit-prepare": 1,
  "blue-line-nanopore-edit": 1,
};

const BLUE_LINE_HASH_TO_HEADING = {
  "blue-line-sanger-select": "blue-line-select",
  "blue-line-nanopore-select": "blue-line-select",
  "blue-line-nanopore-basecall": "blue-line-select",
  "blue-line-nanopore-edit-prepare": "blue-line-edit",
  "blue-line-nanopore-edit": "blue-line-edit",
  "blue-line-sanger-edit": "blue-line-edit",
};

export function HelpTabs({
  heading,
  children,
  value,
  onChange,
  headingId,
  hashToTab = BLUE_LINE_HASH_TO_TAB,
  hashToHeading = BLUE_LINE_HASH_TO_HEADING,
}) {
  const shouldScrollRef = useRef(false);

  const tabs = React.Children.toArray(children);

  useEffect(() => {
    const findTabForHash = () => {
      const hash = window.location.hash.slice(1);
      if (!hash) return;

      let tabIndex = Object.prototype.hasOwnProperty.call(hashToTab, hash)
        ? hashToTab[hash]
        : null;

      // Preserve the legacy prefix behavior for existing Blue Line URLs.
      if (tabIndex === null && hash.startsWith("blue-line-sanger")) tabIndex = 0;
      if (tabIndex === null && hash.startsWith("blue-line-nanopore")) tabIndex = 1;

      if (tabIndex !== null) {
        shouldScrollRef.current = true;
        onChange(tabIndex);
      } else {
        shouldScrollRef.current = false;
      }
    };
    findTabForHash();

    window.addEventListener("hashchange", findTabForHash);
    return () =>
      window.removeEventListener("hashchange", findTabForHash);
  }, [onChange, hashToTab]);

  useEffect(() => {
    if (!shouldScrollRef.current) return;

    const hash = window.location.hash.slice(1);
    if (!hash) return;

    const targetId = hashToHeading[hash] || hash;
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    shouldScrollRef.current = false;
  }, [value, hashToHeading]);

  const handleChange = (_, newValue) => {
    window.history.pushState("", document.title, window.location.pathname + window.location.search);
    onChange(newValue);
  };

  return (
    <Box>
      {/* Heading */}
      {heading && (
        <>
        <Typography id={headingId} variant="h6" mb={2} pl={2} className="py-1 bg-1100 text-200 flex-fill" sx={{borderRadius: "2px", fontSize: "1.73rem", maxWidth: "85vw" }}>
          {heading}
        </Typography>
        <Typography variant="subtitle2">
          Choose workflow:
        </Typography>
        </>
      )}

      {/* Tab Buttons */}
      <Tabs
        value={value}
        onChange={handleChange}
        centered
        sx={{
          mb: 2,
          minHeight: 72,
          maxWidth: "85vw",
          borderBottom: "1px solid",
          "& .MuiTabs-indicator": {
            height: 4,
          }
        }}
      >
        {tabs.map((tab, i) => (
          <Tab
            key={i}
            label={tab.props.label}
            sx={{
              minHeight: 72,
              fontSize: {
                xs: "0.9rem",
                sm: "1.1rem",
                md: "1.25rem",
              },
              px: {
                xs: 1,
                sm: 2,
                md: 4,
              },
              fontWeight: 600,
            }}
          />
        ))}
      </Tabs>

      {/* Active Panel */}
      <Box sx={{ width: "100%", maxWidth: "85vw", overflowX: "hidden" }}>
        {tabs.map((tab, i) => (
          <Box
            key={i}
            hidden={value !== i}
            role="tabpanel"
          >
            {value === i && tab}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
