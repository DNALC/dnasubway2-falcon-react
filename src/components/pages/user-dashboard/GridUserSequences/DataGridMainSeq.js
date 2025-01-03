import { createTheme, Link, useMediaQuery, useTheme } from "@mui/material";
import { DataGridPro, gridClasses, GridRowEditStopReasons, GridRowModes, useGridApiRef } from "@mui/x-data-grid-pro";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { darkBlue } from "../../BlueLine/components/Colors";


export function DataGridMainSeq({props, data}){
    const theme = useTheme();
    const isBelowMd=useMediaQuery(theme.breakpoints.down('md'));
    const isListView=isBelowMd;

    const apiRef= useGridApiRef();
    const  [loading, setLoading] = useState(false);
    
    const mainTheme=createTheme({
        palette:{
          primary:{
            main:darkBlue
          }
        },
        typography:{
          fontFamily:'poppins',
          textTranform:'none',
          button:{
            textTransform:'none',
            fontFamily:'poppins'
          }
      
        },
        
        components:{
        
          MuiButton:{
            styleOverrides:{
              root:{
                boxShadow:'none'
      
      
              },
              contained:{
                "&:disabled":{
                  color:'darkgrey'
                }
                
              },
              outlined:{
                color:darkBlue,
                 borderColor:darkBlue,
                '&:disabled':{
                  borderColor:'grey',
                  color:'grey'
                }
              },
              disabled:{
                
                
              }
            }
          }
        }
      
      })
       //need field for, date, folder or file, public/private
      const [seqData, setSeqData] = useState([]);
      const [rowModesModel, setRowModesModel]=useState({})
      useEffect(()=>{
        if (data?.public_datafiles){
            const mappedData=data.public_datafiles.map((item)=>({
                id:item.datafile_id,
                title: item.name, 
                owner: item.username,
                associated_abi:item.associated_abi

            }));
            setSeqData(mappedData)
        }
      }, [data])
      const [overlayState, setOverlayState] =useState({
        overlay: null,
        params: null,
      });
      const handleCloseOverlay = () => {
        setOverlayState({ overlay: null, params: null });
        };
     const handleDelete = useCallback(
        (ids) => {
            apiRef.current.updateRows(ids.map((id) => ({ id, _action: 'delete' })));
        },
        [apiRef],
        //not deleting from backend currently 
        );
     const handleRowEditStop = (params, event) => {
        if (params.reason === GridRowEditStopReasons.rowFocusOut) {
            event.defaultMuiPrevented = false;
        }
        };
    const handleEditClick = (id) => () => {
        setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.Edit } });
        };
    const handleSaveClick = (id) => () => {
        setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.View } });
        };
    const handleCancelClick = (id) => () => {
        setRowModesModel({
            ...rowModesModel,
            [id]: { mode: GridRowModes.View, ignoreModifications: true },
        });
            }

    const handleRowModesModelChange = (newRowModesModel) => {
        setRowModesModel(newRowModesModel);
        };
    
    const handleUpdate = React.useCallback(
            (id, field, value) => {
              const updatedAt = new Date().toISOString();
              apiRef.current.updateRows([{ id, [field]: value, updatedAt }]);
            },
            [apiRef],
          );
    const columns=useMemo(
        ()=>[
            {
                field:'title',
                headerName:'Title',
                display:'flex',
                flex:1,
                editable:true,
                hideable:false,
                renderCell:(params)=>{
                    return(
                        <Link
                        href={`/sequences/view`}
                        style={{
                            textDecoration: "underline",
                            color: "inherit",
                            width: "100%",
                            display: "block",
                            fontWeight:'500',
                            fontFamily:'poppins',
                          }}
                        >
                            {params.value}
                        </Link>
                    )
                }
            }
        ]
    )
    
    const getRowHeight = React.useCallback(
        () => (isListView ? 'auto' : undefined),
        [isListView],);
return(
    <DataGridPro
    rows={seqData}
    columns={columns}
    loading={loading}
    sx={{
    
              
        fontFamily:'poppins',
          border: 0,
          borderRadius: 0,
          [`& .${gridClasses.cell}`]: { display: 'flex', alignItems: 'center' },
          [`&.${gridClasses['root--densityCompact']} .${gridClasses.cell}`]: {
            py: 1,
          },
          [`&.${gridClasses['root--densityStandard']} .${gridClasses.cell}`]: {
            py: 1.5,
          },
          [`&.${gridClasses['root--densityComfortable']} .${gridClasses.cell}`]: {
            py: 2,
          },
        }}
    >

    </DataGridPro>
)
}