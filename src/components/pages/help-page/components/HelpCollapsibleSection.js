import React, { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stack,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { ExpandMore } from "@mui/icons-material";

function CollapseToggle({
  mode,        // "fixed" | "sticky"
  onClick,
  title,
}) {
  const isFixed = mode === "fixed";

  return (
    <Box
      sx={{
        position: isFixed ? "fixed" : "sticky",
        bottom: isFixed ? 16 : 0,
        left: isFixed ? 0 : undefined,
        right: isFixed ? 0 : undefined,
        display: "flex",
        justifyContent: "center",
        py: isFixed ? 0 : 2,
        zIndex: isFixed ? 1300 : 1,
        background: isFixed
          ? "none"
          : "linear-gradient(to top, rgba(255,255,255,1), rgba(255,255,255,0))",
      }}
    >
      <Button
        variant="contained"
        onClick={onClick}
        startIcon={
          <ExpandMore sx={{ transform: "rotate(180deg)" }} />
        }
      >
        Collapse “{title}”
      </Button>
    </Box>
  );
}

export function HelpCollapsibleSection({
  id,
  title,
  children,
  expandedId,
  setExpandedId,
}) {
  const expanded = expandedId === id;
  const headerRef = useRef(null);
  const contentRef = useRef(null);
  const endRef = useRef(null);
  const firstExpandRef = useRef(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [contentVisible, setContentVisible] = useState(false);
  const [endVisible, setEndVisible] = useState(false);
  const [debouncedEndVisible, setDebouncedEndVisible] = useState(false);
  const pendingScrollRef = useRef(null);
  useEffect(() => {
    const id = setTimeout(() => setDebouncedEndVisible(endVisible), 10);
    return () => clearTimeout(id);
  }, [endVisible]);
  const handleToggle = () => {
    setExpandedId(expanded ? null : id);
  };
  useEffect(() => {
    if (!expanded) {
      setHeaderVisible(true);
      setContentVisible(false);
      setEndVisible(false);
      firstExpandRef.current = false;
      return;
    }

    const headerObserver = new IntersectionObserver(
      ([entry]) => setHeaderVisible(entry.isIntersecting),
      { threshold: 0 }
    );

    const contentObserver = new IntersectionObserver(
      ([entry]) => {
        // HACK: treat the first state after expanding as true regardless
        if (!firstExpandRef.current) {
          firstExpandRef.current = true;
          setContentVisible(true);
          return;
        }
        setContentVisible(entry.isIntersecting);
      },
      { threshold: 0 }
    );

    const endObserver = new IntersectionObserver(
      ([entry]) => setEndVisible(entry.isIntersecting),
      { threshold: 0, rootMargin: `0px 0px -8px 0px`, }
    );

    headerRef.current && headerObserver.observe(headerRef.current);
    contentRef.current && contentObserver.observe(contentRef.current);
    endRef.current && endObserver.observe(endRef.current);

    return () => {
      headerObserver.disconnect();
      contentObserver.disconnect();
      endObserver.disconnect();
    };
  }, [expanded]);
  useEffect(() => {
    const run = () => {
      const hash = window.location.hash;
      if (!hash) return;

      const targetId = hash.slice(1);
      if (!targetId) return;

      const accordionEl = document.getElementById(id);
      if (!accordionEl) return;

      const targetEl = accordionEl.querySelector(
        `#${CSS.escape(targetId)}`
      );

      if (!targetEl) return;

      pendingScrollRef.current = targetEl;
      setExpandedId(id);
    };

    run();

    window.addEventListener("hashchange", run);
    return () => window.removeEventListener("hashchange", run);
  }, [id, setExpandedId]);
  const isFixedCandidate =
    expanded && contentVisible && !headerVisible && !endVisible;

  const isStickyCandidate =
    expanded && contentVisible && !headerVisible && endVisible;

  const endRect = endRef.current?.getBoundingClientRect();
  const nearBottom = endRect && endRect.bottom >= window.innerHeight - 2;

  const showSticky = isStickyCandidate || (isFixedCandidate && nearBottom);
  const showFixed = !showSticky && isFixedCandidate;
  return (
    <>
      <Accordion
        id={id}
        expanded={expanded}
        elevation={0}
        disableGutters
        sx={{
          mb: 1,
          border: "1px solid rgba(0,0,0,0.12) !important",
          p: 1,
        }}
        TransitionProps={{
          onEntered: () => {
            if (pendingScrollRef.current) {
              pendingScrollRef.current.scrollIntoView({
                block: "start",
                behavior: "smooth",
              });
              pendingScrollRef.current = null;
            }
          },
        }}
      >
        <AccordionSummary
          ref={headerRef}
          expandIcon={<ExpandMore />}
          onClick={handleToggle}
          sx={{
            px: 0,
            pb: 3,
            "& .MuiAccordionSummary-content": {
              margin: 0,
            },
          }}
        >
          <Typography
            variant="h6"
            fontWeight={500}
            sx={{ color: "primary.main" }}
          >
            {title}
          </Typography>
        </AccordionSummary>

        <AccordionDetails sx={{ px: 0 }}>
          <Box ref={contentRef}>
            <Stack gap={4}>
              {children}
              {showSticky && (
                <CollapseToggle
                  mode="sticky"
                  onClick={handleToggle}
                  title={title}
                />
              )}
              <Box ref={endRef} />
            </Stack>
          </Box>
        </AccordionDetails>
      </Accordion>
      {showFixed && (
        <CollapseToggle
          mode="fixed"
          onClick={handleToggle}
          title={title}
        />
      )}
    </>
  );
}
