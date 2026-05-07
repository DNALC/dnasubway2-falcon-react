import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  Stack,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Paper,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Close, Download } from "@mui/icons-material";
import { dynamicURL, useGetProjectQuery } from "features/api/apiSlice.ts";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";

const createView = (path: string) =>
  `https://view.qiime2.org/?src=${encodeURIComponent(
    `${dynamicURL()}${path.startsWith("/") ? "" : "/"}${path}`,
  )}`;

function waitForElm(selector: string) {
  return new Promise((resolve) => {
    if (document.querySelector(selector)) return resolve(document.querySelector(selector));
    const observer = new MutationObserver(() => {
      const el = document.querySelector(selector);
      if (el) {
        observer.disconnect();
        resolve(el);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
}

function TsvViewer({ tsvSrc }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    const url = `${dynamicURL()}${tsvSrc.startsWith("/") ? "" : "/"}${tsvSrc}`;

    fetch(url)
      .then((res) => res.text())
      .then((text) => {
        const rows = text
          .trim()
          .split("\n")
          .map((row) => row.split("\t"));

        setData(rows);
      })
      .catch((err) => {
        console.error("Failed to load TSV:", err);
        setData([]);
      });
  }, [tsvSrc]);

  if (!data.length) return null;

  const headers = data[0];
  const body = data.slice(1);

  return (
    <TableContainer component={Paper} sx={{ height: "100%" }}>
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            {headers.map((h, i) => (
              <TableCell key={i}>{h}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {body.map((row, i) => (
            <TableRow key={i}>
              {row.map((cell, j) => (
                <TableCell key={j}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

const DownloadButton = ({ imageUrl, fileName = "result.png" }) => {
  const handleDownload = async () => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed", error);
    }
  };

  return (
    <Button
      variant="contained"
      startIcon={<Download />}
      onClick={handleDownload}
      sx={{ position: 'absolute', top: 15, right: 50, zIndex: 1000 }}
    >
      Download PNG
    </Button>
  );
};

const ZoomableImage = ({ src, alt = "result" }) => {
  const [scale, setScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  // Track offsets for panning
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const lastMousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e) => {
      e.preventDefault();
      e.stopPropagation();

      const zoomSpeed = 0.1;
      const direction = e.deltaY < 0 ? 1 : -1;

      setScale((prev) => {
        const next = prev + direction * zoomSpeed;
        return Math.min(Math.max(next, 0.5), 10); // Min 50% to 1000%
      });
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, []);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const dx = e.clientX - lastMousePos.current.x;
    const dy = e.clientY - lastMousePos.current.y;

    setOffset((prev) => ({
      x: prev.x + dx,
      y: prev.y + dy,
    }));

    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <Box
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      sx={{
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF',
        overflow: 'hidden', // We handle panning via offsets, not scrollbars
        position: 'relative',
        cursor: isDragging ? 'grabbing' : 'grab',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        touchAction: 'none',
      }}
    >
      <Box
        sx={{
          transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
          transition: isDragging ? 'none' : 'transform 0.1s ease-out',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
        }}
      >
        <Box
          component="img"
          src={src}
          alt={alt}
          draggable={false}
          sx={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        />
      </Box>
    </Box>
  );
};

export default function Qiime2ResultsDialog(props) {
  const { onClose, jobType, jobIndex = 0, resultType, ...other } = props;
  const { data } = useGetProjectQuery();
  const [header, setHeader] = useState("");
  const [iframeSrc, setIframeSrc] = useState("");
  const [pngSrc, setPngSrc] = useState("");
  const [tsvSrc, setTsvSrc] = useState("");
  const theme = useTheme();
  const isBelowMd = useMediaQuery(theme.breakpoints.down("md"));
  const listView = isBelowMd;

  useEffect(() => {
    if (!data) return;

    let title = "";
    let path = "";

    switch (jobType) {
      case "demux": {
        const demux = data?.demux;
        const result = demux?.results?.[resultType];
        if (result) {
          title = `Demultiplexing - ${resultType}`;
          path = result;
        }
        break;
      }

      case "dada2":
      case "rarefaction":
      case "coremetrics":
      case "ancom":
      case "pronameImport":
      case "pronameFilter":
      case "pronameRefine":
      case "gneiss": {
        const section = data?.[jobType];

        const finishedJobs = section?.jobs?.filter((j) => j.status === "FINISHED") || [];

        const job = finishedJobs[jobIndex];
        const result = job?.results?.[resultType];

        if (result) {
          const prettyNames = {
            dada2: "DADA2",
            rarefaction: "Alpha Rarefaction",
            coremetrics: "Core Metrics",
            gneiss: "Gneiss",
            ancom: "Ancom",
            pronameImport: "Proname Import",
            pronameFilter: "Filter Reads",
            pronameRefine: "Refine Reads",
          };
          const prettyName = prettyNames[jobType] || jobType;

          title = `${prettyName} - ${resultType}`;
          path = result;
        }
        break;
      }
      // Add other job types here:

      default:
        break;
    }

    if (path) {
      setHeader(title);
      if (path.endsWith("qza") || path.endsWith("qzv")) {
        setIframeSrc(createView(path));
        waitForElm("iframe[title='qiime2-iframe']");
      } else if (path.endsWith(".png")) {
        setPngSrc(path);
      } else if (path.endsWith(".tsv")) {
        setTsvSrc(path);
      }
    } else {
      setHeader("");
      setIframeSrc("");
      setTsvSrc("");
      setPngSrc("");
    }
  }, [data, jobType, jobIndex, resultType]);

  return (
    <Qiime2DataGridOverlay fullScreen={listView} onClose={onClose} {...other}>
      <DrawerHeader>
        <Stack direction="row" sx={{ justifyContent: "space-between", width: "100%" }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", width: "100%" }} spacing={1} alignItems="center">
            <Typography textTransform={"capitalize"} id="dialog-title">{header || "No Results"}</Typography>
            {iframeSrc && (
              <a
                href={iframeSrc}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: "0.875rem" }}
              >
                Open in new tab
              </a>
            )}
            {pngSrc && (
              <DownloadButton imageUrl={`${dynamicURL()}${pngSrc.startsWith("/") ? "" : "/"}${pngSrc}`} />
            )}
          </Stack>
          <IconButton onClick={onClose} aria-label="close">
            <Close />
          </IconButton>
        </Stack>
      </DrawerHeader>

      {iframeSrc ? (
        <iframe
          width="100%"
          height="100%"
          title="qiime2-iframe"
          src={iframeSrc}
          style={{ border: 0 }}
        />
      ) : pngSrc ? (
        <DialogContent
          sx={{
            p: 0,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            height: '100%'
          }}
        >
          <ZoomableImage
            src={`${dynamicURL()}${pngSrc.startsWith("/") ? "" : "/"}${pngSrc}`}
            alt="result"
          />
        </DialogContent>
      ) : tsvSrc ? (
        <TsvViewer tsvSrc={tsvSrc} />
      ) : (
        <Stack alignItems="center" justifyContent="center" sx={{ height: "100%" }}>
          <Typography variant="body1" color="text.secondary">
            No {resultType} result available for this step.
          </Typography>
        </Stack>
      )}

      <DialogActions>
        <Button onClick={onClose} variant="outlined" sx={{ m: 2 }}>
          Close
        </Button>
      </DialogActions>
    </Qiime2DataGridOverlay>
  );
}

function Qiime2DataGridOverlay(props) {
  const { children, anchor, ...other } = props;

  return (
    <Dialog
      {...other}
      closeAfterTransition={false}
      maxWidth="lg"
      fullWidth
      autoFocus
      aria-labelledby="dialog-title"
      sx={{ height: "100%" }}
      slotProps={{
        paper: {
          sx: { fontFamily: "poppins", height: "100%", overflow: "hidden" },
        },
      }}
    >
      {children}
    </Dialog>
  );
}
