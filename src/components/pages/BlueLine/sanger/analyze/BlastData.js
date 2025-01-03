import { useEffect, useMemo, useRef, useState } from 'react';
import {
    MaterialReactTable,
    MRT_ExpandButton,
    MRT_GlobalFilterTextField,
    MRT_TablePagination,
    MRT_ToolbarAlertBanner,
    useMaterialReactTable,
     MRT_ColumnDef,
     MRT_RowSelectionState,
} from 'material-react-table';
import React from 'react';

import { Box, Button, IconButton, Modal, Stack, useMediaQuery, useTheme } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { blue } from '../../components/Colors.js';
import { postData } from '../../../FetchData.js';


// //example data type
// type BlastResults = {

//     accession: string;
//     bitscore: number;
//     details: string; 
//     evalue: string;
//     length: number;
//     mismatches: number;
//     sequence: string;
// };


// const data: BlastResults[] = [
//     {
//          accession: 'MN702128.1',
//          details: 'Vitis aestivalis voucher 12535 GAI-like protein 1 (GAI1) gene, partial cds MN702132.1 Vitis aestivalis voucher 12558 GAI-like protein 1 (GAI1) gene,partial cds MN702139.1 Vitis aestivalis voucher 12575 GAI-like protein 1 (GAI1) gene,partial cds',
//          length: 933,
//          bitscore: 493,
//          evalue: '5e-136',
//          mismatches: 238
//     },
//     {
//         accession: 'MN702129.1',
//         details: ' Vitis aestivalis voucher 12537 GAI-like protein 1 (GAI1) gene, partial cds',
//         length: 933,
//         bitscore: 490,
//         evalue: '6e-135',
//         mismatches: 239
//     },


// ];

const BlastData = ({ projectData, currentId, handleParentModalClose }) => {

  const [open, setOpen] = useState(false); // Track modal state
  const [modalContent, setModalContent] = useState({});
  const [searchData, setSearchData] = useState(null); // For Google search images

  const handleOpen = (blastDescription) => {
    
    const wikiSearchTerm = parseTerm(blastDescription);
    if (wikiSearchTerm) {
      fetchWikipediaIntro(wikiSearchTerm);
      getEOLData(wikiSearchTerm);
      fetchGoogleImages(wikiSearchTerm);  // Fetch Google search images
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
  }

  async function getEOLData(taxon) {
    const eolApiUrl = `https://eol.org/api/search/1.0.json?q=${encodeURIComponent(taxon)}&page=1&per_page=10`;
    try {
      const response = await fetch(eolApiUrl);
      const data = await response.json();

      if (data && data.results && data.results.length > 0) {
        const result = data.results.map((item) => ({
          link: item.link,
          title: item.title.replace(/<\/?[^>]+(>|$)/g, ""),
        }));
        displayEOLLinks(taxon, result);
      }
    } catch (error) {
      console.error('Error fetching EOL data:', error);
    }
  }

  function fetchWikipediaIntro(term) {
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(term)}&prop=extracts&format=json&exintro=&explaintext=&redirects=true&origin=*`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        const pages = data.query.pages;
        const pageId = Object.keys(pages)[0];
        if (pageId === '-1') {
          console.log('No article found for this term.');
        } else {
          const introText = pages[pageId].extract;
          const articleUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(term)}`;
          const limitedIntroText = limitIntroText(introText);

          // Set the modal content with fetched data
          setModalContent((prevContent) => ({
            ...prevContent,
            wiki: { introText: limitedIntroText, articleUrl },
          }));
        }
      })
      .catch((error) => {
        console.error('Error fetching Wikipedia content:', error);
      });
  }

  function limitIntroText(text) {
    const maxLength = 128;
    if (text.length > maxLength) {
      const cutoffIndex = text.lastIndexOf(' ', maxLength);
      return cutoffIndex > 0 ? text.substring(0, cutoffIndex) : text.substring(0, maxLength);
    }
    return text;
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
      return words.length > 1 && words[1] !== "sp" && /^[A-Za-z]+$/.test(words[1])
        ? `${words[0]} ${words[1]}`
        : words[0];
    }
    return null;
  }
  function fetchGoogleImages(searchQuery) {
    // Fetch the data from your API (adjust the URL as needed)
    fetch(`https://www.googleapis.com/customsearch/v1?q=${encodeURIComponent(searchQuery)}&key=AIzaSyAPBaSI8KMJog1cue5RJlk6__VuuA3n2EU&cx=018435877264904384749:ir52msyfye4&searchType=image&num=10&safe=high`)
      .then((response) => response.json())
      .then((data) => {
        if (data.items) {
          setSearchData(data);
        }
      })
      .catch((error) => {
        console.error("Error fetching search results:", error);
      });
  }
  const renderImages = () => {
    if (!searchData) return null;

    let numCount = 0;
    const imgElements = [];

    // Use a Set to prevent duplicates based on `displayLink`
    const displayLinkSet = new Set();

    searchData.items.forEach(item => {
      if (numCount > 4) return;  // Limit to 5 images
      if (!item.image || !item.image.thumbnailLink || displayLinkSet.has(item.displayLink)) {
        return;
      }

      displayLinkSet.add(item.displayLink);  // Mark this link as processed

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
  const ref=useRef(null)
    const blastResults = projectData?.project?.sequences?.find((seq) => seq.file_id === currentId)?.blast_results || [];
    const columns = useMemo(
        () => [
           
             {
                accessorKey: 'bitscore',
                header: 'Bit Score',
                size:90,
                grow:false
            }, {
                accessorKey: 'evalue',
                header: 'e',
                size:40,
                grow:false

            },
            {
                accessorKey: 'details',
                header: 'Details',
                grow:true,
                // muiTableBodyCellProps: ({ cell }) => ({
                 
                //   onClick:() => handleOpen(cell.getValue()),
                //   sx:{cursor:'pointer', color: '#3C679A', fontWeight: 'bold' },
                  
                // })
                
                Cell: ({ cell }) => (
                  <span
                    onClick={() => handleOpen(cell.getValue())} // Pass the blast description
                    style={{ cursor: 'pointer', color: '#3C679A', fontWeight: 'bold' }}
                  >
                    {cell.getValue()}
                  </span>
              ),
            },    
             {
                accessorKey: 'accession', //access nested data with dot notation
                header: 'Accession #',
                size:130,
                grow:false
            }, 
            {
                accessorKey: 'length', 
                header: 'Aln. Length',
                size:110,
                grow:false
            },
          
            {
                accessorKey: 'mismatches',
                header: 'Mismatches',
                size:110,
                grow:false

            },
            
        ],
        [],
    );
    const [rowSelection, setRowSelection] = useState<MRT_RowSelectionState>({});
    
    const table = useMaterialReactTable({
        columns,
        data: blastResults.length > 0 ? blastResults : [],
        enableRowSelection:true,
        enableDensityToggle:false,
        enableGlobalFilter:true,
        enableColumnFilterModes:false,
        enableColumnFilters:false,
        enableColumnActions:false,
        enableFullScreenToggle:false,
        positionToolbarAlertBanner:'none',
        onRowSelectionChange: setRowSelection, 
        state: { rowSelection },
        displayColumnDefOptions:{
          'mrt-row-select':{
            size:30
          }
        },
        muiTablePaperProps:{
            elevation:0,
            sx:{
              maxHeight:'100%',
                paddingY:0
            }

       },
       muiSelectCheckboxProps:{

       },

    muiPaginationProps:{
       showRowsPerPage:false},
      renderBottomToolbar:({table})=>(
    <Stack direction='column' justifyContent={'right'}> 
    <Box justifyContent={'right'}>
  
    </Box>
            <Box
            sx={{
            display:'flex',
            justifyContent: 'right',
            alignItems: 'center',
            }}>
              <Stack direction='column'>
               <MRT_TablePagination table={table}></MRT_TablePagination>
             
                
                </Stack>
              
            </Box>
        </Stack>
    ),
        initialState:{density:'compact'},
        layoutMode:'grid'
    });

        useEffect(()=>{
           const selectedIndex=Object.keys(rowSelection);

        }, [rowSelection])
    return (
    <Stack maxHeight={'100%'}>
      <MaterialReactTable table={table} />
      <Stack direction={'row'} justifyContent={'right'} display={'flex'} maxHeight={'100%'} gap={2}>
           <Box>
                <Button
                sx={{
                   
                }}
               
                disabled={!table.getIsSomeRowsSelected()}
                variant='contained'
                onClick={async () => {
                    //select output data
                    const selectedRows = table.getSelectedRowModel().flatRows; //read entire rows
                    const selectedIds = selectedRows.map(row => row.original.id);
                    const resp = await postData("upload_blast_results", {pid: projectData.project.id, blast_result_ids: selectedIds});
                    if (resp && !resp.error && resp.status !== "error") {
                        let message = "";
                        if (resp.warnings) {
                            message += resp.warnings.join("\n") + "\n";
                        }
                        if (resp.sequences_added) {
                            message += "Blast results added.";
                        } else {
                            message += "No blast results added.";
                        }
                        alert(message);
                    }
                }}
                >
                    Add to project
                </Button></Box>
                <Box>
                <Button
                sx={{
               
                    color:blue,
                    borderColor:blue
                }}
               
                variant='outlined'
                onClick={handleParentModalClose}
                >
                    Close
                </Button>
             </Box>
             
            </Stack>
      {/* Modal */}
      <Modal open={open} onClose={handleClose}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '80%',
            maxWidth: '400px',
            backgroundColor: 'white',
            borderRadius: 1,
            boxShadow: 24,
            p: 4,
          }}
        >
          {/* Display BLAST description at the top */}
          {modalContent.blastDescription && (
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 2 }}>
              <span style={{ fontWeight: 'bold'}}>{modalContent.blastDescription}</span>
              <IconButton
                onClick={handleClose}
                aria-label="close"
                size="small"
                sx={{ marginLeft: 1 }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </div>
          )}
          {/* Google Images */}
          {searchData && (
            <div id="img_container">
              {renderImages()}
            </div>
          )}
          <div id="wiki_header">
            <strong>Wikipedia:&nbsp;</strong>
            {modalContent.wiki ? (
              <>
                <span>{modalContent.wiki?.introText} ...&nbsp;</span>
                <a href={modalContent.wiki?.articleUrl} target="_blank" rel="noopener noreferrer">more</a>
              </>
            ) : (
              <span>No entries</span>
            )}
          </div>
          <div id="eol_header">
            <strong>EOL:&nbsp;</strong>
            {modalContent.eolLinks ? (
              <>
                {modalContent.eolLinks?.map((link) => (
                  <span key={"link_" + link.title}>
                    <a href={link.link} target="_blank" rel="noopener noreferrer">{link.title}</a>
                    <span>&nbsp;</span>
                    {link.isLast && (
                      <a href={`https://eol.org/search?ie=UTF-8&search_type=text&q=${encodeURIComponent(modalContent.taxon)}`} target="_blank" rel="noopener noreferrer">more</a>
                    )}
                  </span>
                ))}
              </>
            ) : (
              <span>No entries</span>
            )}
          </div>
        </Box>
      </Modal>
    </Stack>
    );
};

export default BlastData;
