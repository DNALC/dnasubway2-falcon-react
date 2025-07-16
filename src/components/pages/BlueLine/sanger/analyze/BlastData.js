import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import {
    MaterialReactTable,
    MRT_ExpandButton,
    MRT_GlobalFilterTextField,
    MRT_TablePagination,
    MRT_ToolbarAlertBanner,
    useMaterialReactTable,
     MRT_ColumnDef,
     MRT_ToggleGlobalFilterButton,
     MRT_ShowHideColumnsMenu,
     MRT_ShowHideColumnsButton,
} from 'material-react-table';
import React from 'react';
//import {Worker as JestWorker} from 'jest-worker';
import { Box, Button, ButtonBase, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, ImageList, ImageListItem, Link, Modal, Stack, Typography, useMediaQuery, useTheme } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { blue } from '../../components/Colors.js';
import { DrawerHeader } from 'components/pages/user-dashboard/GridUserProjects/ProjectDrawer.js';
import { Close } from '@mui/icons-material';
import { useParams, useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from 'app/hooks.ts';
import { useSelector } from 'react-redux';
import { api, selectAllProjects, selectProjectId, selectSequencesBySource, sequences, useGetProjectQuery } from 'features/api/apiSlice.ts';
import { InfoDrawer } from 'components/pages/InfoDrawer.js';
import BlastInfo from './BlastInfo.js';
import { useUploadBlastMutation } from 'features/api/blueSlice.ts';
import { showSnackbar } from 'features/api/snackbarActions.js';
import { ButtonTooltip } from 'components/pages/ButtonTooltip.js';
import { externalApi, useGetSearchQuery } from 'features/api/externalSlice.ts';
import BlastOverlayGrid from './BlastOverlayGrid.js';



function limitIntroText(text) {
  const maxLength = 128;
  if (text.length > maxLength) {
    const cutoffIndex = text.lastIndexOf(' ', maxLength);
    return cutoffIndex > 0 ? text.substring(0, cutoffIndex) : text.substring(0, maxLength);
  }
  return text;
}


const BlastData = ({ currentId, handleParentModalClose }) => {
  

  
  const [open, setOpen] = useState(false); // Track modal state
  const [modalContent, setModalContent] = useState({});
  const [searchData, setSearchData] = useState(null); // For Google search images
  const blastSeqs=useAppSelector((state)=>selectSequencesBySource(state, 'hit'))
  const dispatch=useAppDispatch();
  const seqs=sequences()
  const [uploadBlast, {...blastOther}]=useUploadBlastMutation();
  const [googleData, {googleOther}]=externalApi.endpoints.getSearch.useLazyQuery();
  const [wikiData, {wikiOther}]=externalApi.endpoints.getWiki.useLazyQuery();
  const [eolData, {eolOther}]=externalApi.endpoints.getEOL.useLazyQuery();
  const existingAccessions=blastSeqs?.map((seq)=>seq?.name?.split("|"));
  // console.log(blastSeqs?.map((seq)=>seq?.name?.split("|")))
  const pid=selectProjectId()
  const handleOpen = (blastDescription) => {
    console.log(blastDescription)

    const wikiSearchTerm = parseTerm(blastDescription);
  
    if (wikiSearchTerm) {
    const query=encodeURIComponent(wikiSearchTerm)

        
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
  }

  async function getEOLData(taxon) {
    const eolApiUrl = `https://eol.org/api/search/1.0.json?q=${encodeURIComponent(taxon)}&page=1&per_page=10`;
    try {
      let data
      data=await eolData(taxon).unwrap()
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

  function getWikipediaIntro(term) {
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(term)}&prop=extracts&format=json&exintro=&explaintext=&redirects=true&origin=*`;
    wikiData(term)
      .unwrap()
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
  async function getGoogleImages(searchQuery) {
    // Fetch the data from your API (adjust the URL as needed)
    const query=encodeURIComponent(searchQuery)
    try {
      let resp
      resp=await googleData(searchQuery).unwrap();
      resp.items && setSearchData(resp);
      // console.log(resp)
    } catch (error) {
      console.error(error)
    }
   
    // fetch(`https://www.googleapis.com/customsearch/v1?q=${encodeURIComponent(searchQuery)}&key=AIzaSyAPBaSI8KMJog1cue5RJlk6__VuuA3n2EU&cx=018435877264904384749:ir52msyfye4&searchType=image&num=10&safe=high`)
    //   .then((response) => response.json())
    //   .then((data) => {
    //     if (data.items) {
    //       setSearchData(data);
    //     }
    //   })
    //   .catch((error) => {
    //     console.error("Error fetching search results:", error);
    //   });
  }
  const renderImages = () => {
    if (!searchData) return null;

    let numCount = 0;
    const imgElements = [];

    // Use a Set to prevent duplicates based on `displayLink`
    const displayLinkSet = new Set();

    searchData.items.forEach((item) => {
      if (numCount > 4) return;  // Limit to 5 images
      if (!item.image || !item.image.thumbnailLink || displayLinkSet.has(item.displayLink)) {
        return;
      }

      displayLinkSet.add(item.displayLink);  // Mark this link as processed

      imgElements.push(
        <img
          key={"img_" + item.displayLink }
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
    const blastResults = seqs?.find((seq) => seq.file_id === currentId)?.blast_results || [];
 
    const columns = useMemo(
        () => [
           
             {
                accessorKey: 'bitscore',
                header: 'Bit Score',
                size:120,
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
                  <ButtonBase
                  focusVisibleClassName="process-focused"
                    onClick={() => handleOpen(cell.getValue())} // Pass the blast description
                   
                    sx={{
                      color: blue, 
                      fontWeight: 'bold', 
                      textDecoration:'underline',
                      width:'100%',

                         '&.Mui-focusVisible':{
                          
                            outline:`2px solid ${blue}`, 
                            }
                    }}
                  >
                    <Typography 
                    sx={{width:'100%',overflow:'hidden', textOverflow:'ellipsis'}}
                    >
                    {cell.getValue()}
                    </Typography>
                  </ButtonBase>
              ),
            },    
             {
                accessorKey: 'accession', //access nested data with dot notation
                header: 'Accession #',
                size:150,
                grow:false
            }, 
            {
                accessorKey: 'length', 
                header: 'Aln. Length',
                size:130,
                grow:false
            },
          
            {
                accessorKey: 'mismatches',
                header: 'Mismatches',
                size:140,
                grow:false

            },
            
        ],
        [],
    );
    const [rowSelection, setRowSelection] = useState({});
  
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
       muiTableBodyProps:{
        sx:{
          '& tr:nth-of-type(odd)': {
            backgroundColor: 'rgba(0,0,0,0.04) !important'
          }
        }},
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
    renderToolbarInternalActions:({table})=>(
      <>
       <MRT_ToggleGlobalFilterButton table={table}/>
       <MRT_ShowHideColumnsButton table={table}/>
        <InfoDrawer title='BLAST'>
        <BlastInfo></BlastInfo>
      </InfoDrawer>
      </>
     

    ),
   
        initialState:{density:'compact'},
        layoutMode:'grid'
    });
    const handleAdd=async () => {
      //select output data
      const selectedRows = table.getSelectedRowModel().flatRows; //read entire rows
      const selectedIds = selectedRows.map(row => row.original.id);
      let resp
      try{
        resp = await uploadBlast({pid: pid, blast_result_ids: selectedIds});
        dispatch(showSnackbar(resp?.data?.message,'success'))
      }catch(err){
        dispatch(showSnackbar(`Failed:${err}`,'error'))
      }
    
      setRowSelection({})
  }

    return (
    <Fragment>
      
        <BlastOverlayGrid handleOpen={handleOpen} blastResults={blastResults}></BlastOverlayGrid>

{/* <DialogContent sx={{py:0}}> */}
     
      {/* <MaterialReactTable table={table} /> */}
      {/* </DialogContent>
       
      <DialogActions>
      <Stack direction={'row'} justifyContent={'right'} display={'flex'} maxHeight={'100%'} gap={2} sx={{p:2}}>
     
  
           <Box>
            <ButtonTooltip
            loading={blastOther.isLoading}
            enableConditions={true}
            conditionTest={table.getIsSomeRowsSelected()}
            onClick={handleAdd}
            buttonProps={{
              loadingIndicator:'Adding...'
            }}
            tooltipProps={{
              title:'Select BLAST results to add'
            }}
            >
              Add to Project
            </ButtonTooltip> */}
                {/* <Button
                sx={{
                   
                }}
               
                disabled={!table.getIsSomeRowsSelected()}
                variant='contained'
                onClick={async () => {
                    //select output data
                    const selectedRows = table.getSelectedRowModel().flatRows; //read entire rows
                    const selectedIds = selectedRows.map(row => row.original.id);
                    let resp
                    try{
                      resp = await uploadBlast({pid: projectData.project.id, blast_result_ids: selectedIds});
                      dispatch(showSnackbar(resp?.data?.message,'success'))
                    }catch(err){
                      dispatch(showSnackbar(`Failed:${err}`,'error'))
                    }
                  
                    setRowSelection({})
                }}
                >
                    Add to project
                </Button> */}
              {/* </Box>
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
               </DialogActions> */}
      {/* Modal */}
      <Dialog 
       closeAfterTransition={false}
      open={open} 
      onClose={handleClose}
      maxWidth='md'
      aria-labelledby='dialog-title'
      slotProps={{
        paper:{
            sx:{
                fontFamily:'poppins',
              overflow:'hidden',
              maxHeight:'100dvh'
            
            }
        }}}
      >
        <DrawerHeader>
                <Stack direction={'row'} sx={{ justifyContent:'space-between', width:'100%'}}>
                    <Typography variant="h6" id='dialog-title'>BLAST Results</Typography>
                    <IconButton aria-label='close' onClick={handleClose}><Close/></IconButton>
                </Stack>

            </DrawerHeader>
        
        <DialogContent>
        <Stack gap={1}>
          {/* Display BLAST description at the top */}
          
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 2 }}>
              <span style={{ fontWeight: 'bold'}}>{modalContent.blastDescription || 'No Content'}</span>
            </div>
     
          {/* Google Images */}
          {searchData ? (
           
              <ImageList
              sx={{width:'100%', }}
              variant='masonry'
              cols={2}
           
              >
                  {renderImages().map((item, index)=>
                <ImageListItem key={index} sx={{maxInlineSize:'250px'}}>
                   {item}
                </ImageListItem>
               )}

              </ImageList>
            
            
           
          ):
          <Box
          sx={{
            minHeight:'100px',
            backgroundColor:'rgba(0,0,0, .05)',
            borderRadius:1,
            p:2
          }}
          >
            <Typography>
              Collecting Images...
            </Typography>
          </Box>
          }
         
          <div id="wiki_header">
            <strong>Wikipedia:&nbsp;</strong>
            {modalContent.wiki ? (
              <>
                <span>{modalContent.wiki?.introText}... &nbsp;</span>
                <Link sx={{textWrap:'nowrap'}} aria-label='To learn more, open the Wikipedia article in a new window.' href={modalContent.wiki?.articleUrl} target="_blank" rel="noopener noreferrer">Learn More</Link>
              </>
            ) : (
              <span>No entries</span>
            )}
          </div>
          <div id="eol_header">
            <strong>Encyclopedia of Life (EOL):&nbsp;</strong>
            {modalContent.eolLinks ? (
              <Stack direction={'row'} sx={{flexWrap:'wrap'}} gap={1}>
                {modalContent.eolLinks?.map((link, index) => (
                  <span key={"link_" + link.title + index}>
                    <Link href={link.link} target="_blank" rel="noopener noreferrer">{link.title}</Link>
                    <span>&nbsp;</span>
                    {link.isLast && (
                      <Link href={`https://eol.org/search?ie=UTF-8&search_type=text&q=${encodeURIComponent(modalContent.taxon)}`} target="_blank" rel="noopener noreferrer">More Results</Link>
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
