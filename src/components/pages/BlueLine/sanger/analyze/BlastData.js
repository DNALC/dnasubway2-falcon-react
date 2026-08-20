import { Fragment, useState } from "react";
import React from "react";
//import {Worker as JestWorker} from 'jest-worker';
import {
  Box,
  Dialog,
  DialogContent,
  IconButton,
  ImageList,
  ImageListItem,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer.js";
import { Close } from "@mui/icons-material";
import {
  sequences,
  useGetSearchMutation,
} from "features/api/apiSlice.ts";
import { externalApi } from "features/api/externalSlice.ts";
import BlastOverlayGrid from "./BlastOverlayGrid.js";

function limitIntroText(text) {
  const maxLength = 128;
  if (text.length > maxLength) {
    const cutoffIndex = text.lastIndexOf(" ", maxLength);
    return cutoffIndex > 0
      ? text.substring(0, cutoffIndex)
      : text.substring(0, maxLength);
  }
  return text;
}

/**
 * Displays Blast search results in a dialog overlay data grid.
 *
 * BlastData component displays BLAST search results for a selected sequence,
 * including related images, Wikipedia introduction, and Encyclopedia of Life (EOL) links.
 * It provides a modal dialog with detailed information fetched from external APIs
 * based on the BLAST result description.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {string|number} props.currentId - The ID of the currently selected sequence.
 *
 * @returns {JSX.Element} The rendered BlastData component.
 *
 * @example
 * <BlastData currentId={selectedId} />
 */
const BlastData = ({ currentId }) => {
  const [open, setOpen] = useState(false); // Track modal state
  const [modalContent, setModalContent] = useState({});
  const [searchData, setSearchData] = useState(null); // For Google search images
  const seqs = sequences();
  const [getSearch] = useGetSearchMutation();
  const [wikiData] = externalApi.endpoints.getWiki.useLazyQuery();
  const [eolData] = externalApi.endpoints.getEOL.useLazyQuery();

  //to determine if blast result is in the project already based on if there is a matching accession number in the sequence names
  const handleOpen = (blastDescription) => {
    // Parse the blastDescription to extract the search term for Wikipedia and EOL

    const wikiSearchTerm = parseTerm(blastDescription);

    if (wikiSearchTerm) {
      getWikipediaIntro(wikiSearchTerm);
      getEOLData(wikiSearchTerm);
      getGoogleImages(wikiSearchTerm);
      //  // Fetch Google search images
    }
    setModalContent((prevContent) => ({
      ...prevContent,
      blastDescription,
      wikiSearchTerm,
    }));
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setModalContent({});
    setSearchData(null); // Clear search data on close
  };

  async function getEOLData(taxon) {
    try {
      let data;
      data = await eolData(taxon).unwrap();
      if (data && data.results && data.results.length > 0) {
        const result = data.results.map((item) => ({
          link: item.link,
          title: item.title.replace(/<\/?[^>]+(>|$)/g, ""),
        }));
        displayEOLLinks(taxon, result);
      }
    } catch (error) {
      console.error("Error fetching EOL data:", error);
    }
  }

  function getWikipediaIntro(term) {
    wikiData(term)
      .unwrap()
      .then((data) => {
        const pages = data.query.pages;
        const pageId = Object.keys(pages)[0];
        if (pageId === "-1") {
          console.log("No article found for this term.");
        } else {
          const introText = pages[pageId].extract;
          const articleUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(
            term
          )}`;
          const limitedIntroText = limitIntroText(introText);

          // Set the modal content with fetched data
          setModalContent((prevContent) => ({
            ...prevContent,
            wiki: { introText: limitedIntroText, articleUrl },
          }));
        }
      })
      .catch((error) => {
        console.error("Error fetching Wikipedia content:", error);
      });
  }

  function displayEOLLinks(taxon, eolData) {
    const eolLinks = eolData.slice(0, 3).map((item, index) => ({
      link: item.link,
      title: item.title,
      isLast: index === 2 && eolData.length > 3,
    }));

    setModalContent((prevContent) => ({
      ...prevContent,
      eolLinks,
      taxon,
    }));
  }

  function parseTerm(blastResult) {
    const regex = /(PREDICTED:\s+)?([A-Z][a-z]+(?:\s+\(.*?\))?(?:\s+[a-z]+)?)/;
    const match = blastResult.match(regex);
    if (match) {
      const term = match[2].trim();
      const words = term.split(/\s+/);
      return words.length > 1 &&
        words[1] !== "sp" &&
        /^[A-Za-z]+$/.test(words[1])
        ? `${words[0]} ${words[1]}`
        : words[0];
    }
    return null;
  }
  async function getGoogleImages(searchQuery) {
    // Fetch the data from your API (adjust the URL as needed)
    try {
      let resp;
      resp = await getSearch({query: searchQuery}).unwrap();
      resp.items && setSearchData(resp);
      // console.log(resp)
    } catch (error) {
      console.error(error);
    }
  }
  const renderImages = () => {
    if (!searchData) return null;

    let numCount = 0;
    const imgElements = [];

    // Use a Set to prevent duplicates based on `displayLink`
    const displayLinkSet = new Set();

    searchData.items.forEach((item) => {
      if (numCount > 4) return; // Limit to 5 images
      if (
        !item.image ||
        !item.image.thumbnailLink ||
        displayLinkSet.has(item.displayLink)
      ) {
        return;
      }

      displayLinkSet.add(item.displayLink); // Mark this link as processed

      imgElements.push(
        <img
          key={"img_" + item.displayLink}
          src={item.image.thumbnailLink}
          alt="search-thumbnail"
          style={{ padding: "2px" }}
        />
      );
      numCount++;
    });

    return imgElements;
  };

  //should be memoized or stable
  const blastResults =
    seqs?.find((seq) => seq.file_id === currentId)?.blast_results || [];

  return (
    <Fragment>
      <BlastOverlayGrid
        handleOpen={handleOpen}
        blastResults={blastResults}
      ></BlastOverlayGrid>

      {/* Modal */}
      <Dialog
        closeAfterTransition={false}
        open={open}
        onClose={handleClose}
        maxWidth="md"
        aria-labelledby="dialog-title"
        slotProps={{
          paper: {
            sx: {
              fontFamily: "poppins",
              overflow: "hidden",
              maxHeight: "100dvh",
            },
          },
        }}
      >
        <DrawerHeader>
          <Stack
            direction={"row"}
            sx={{ justifyContent: "space-between", width: "100%" }}
          >
            <Typography variant="h6" id="dialog-title">
              BLAST Results
            </Typography>
            <IconButton aria-label="close" onClick={handleClose}>
              <Close />
            </IconButton>
          </Stack>
        </DrawerHeader>

        <DialogContent>
          <Stack gap={1}>
            {/* Display BLAST description at the top */}

            <div
              style={{ display: "flex", alignItems: "center", marginBottom: 2 }}
            >
              <span style={{ fontWeight: "bold" }}>
                {modalContent.blastDescription || "No Content"}
              </span>
            </div>

            {/* Google Images */}
            {searchData ? (
              <ImageList sx={{ width: "100%" }} variant="masonry" cols={2}>
                {renderImages().map((item, index) => (
                  <ImageListItem key={index} sx={{ maxInlineSize: "250px" }}>
                    {item}
                  </ImageListItem>
                ))}
              </ImageList>
            ) : (
              <Box
                sx={{
                  minHeight: "100px",
                  backgroundColor: "rgba(0,0,0, .05)",
                  borderRadius: 1,
                  p: 2,
                }}
              >
                <Typography>Collecting Images...</Typography>
              </Box>
            )}

            <div id="wiki_header">
              <strong>Wikipedia:&nbsp;</strong>
              {modalContent.wiki ? (
                <>
                  <span>{modalContent.wiki?.introText}... &nbsp;</span>
                  <Link
                    sx={{ textWrap: "nowrap" }}
                    aria-label="To learn more, open the Wikipedia article in a new window."
                    href={modalContent.wiki?.articleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Learn More
                  </Link>
                </>
              ) : (
                <span>No entries</span>
              )}
            </div>
            <div id="eol_header">
              <strong>Encyclopedia of Life (EOL):&nbsp;</strong>
              {modalContent.eolLinks ? (
                <Stack direction={"row"} sx={{ flexWrap: "wrap" }} gap={1}>
                  {modalContent.eolLinks?.map((link, index) => (
                    <span key={"link_" + link.title + index}>
                      <Link
                        href={link.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.title}
                      </Link>
                      <span>&nbsp;</span>
                      {link.isLast && (
                        <Link
                          href={`https://eol.org/search?ie=UTF-8&search_type=text&q=${encodeURIComponent(
                            modalContent.taxon
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          More Results
                        </Link>
                      )}
                    </span>
                  ))}
                </Stack>
              ) : (
                <span>No entries</span>
              )}
            </div>
          </Stack>
        </DialogContent>
      </Dialog>
    </Fragment>
  );
};

export default BlastData;
