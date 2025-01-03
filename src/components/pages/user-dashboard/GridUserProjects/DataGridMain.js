
import { Cancel, Delete, Edit, Info, Person, Preview, Public, PublicOff } from "@mui/icons-material";
import { createTheme, CssBaseline, Link, Stack, ThemeProvider, Typography, useMediaQuery, useTheme } from "@mui/material";
import { DataGridPro, GridActionsCellItem, gridClasses, GridRowEditStopReasons, GridRowModes, GridSaveAltIcon, useGridApiRef } from "@mui/x-data-grid-pro";
import React, { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import ListCell from "./ListCell";
import { Toolbar } from "./Toolbar";
import { ProjectIcon } from "./ProjectIcon";
import { formatDate } from "./DateFormatter";
import { DetailsDrawer } from "./DetailsDrawer";
import { blue } from "../../BlueLine/components/Colors";
import { ActionDrawer } from "./ActionDrawer";

export default function DataGridMain({props, projects}){

    const theme = useTheme();
    const isBelowMd=useMediaQuery(theme.breakpoints.down('md'));
    const isListView=isBelowMd;

    const apiRef= useGridApiRef();
    const  [loading, setLoading] = useState(false);
  
const mainTheme=createTheme({
  palette:{
    primary:{
      main:blue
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
  
    MuiInput:{
      root:{
        '&.Mui-disabled':{
          opacity:'1',
          color:'black'
        }
      }
    },
   
    MuiTextField:{
    
      styleOverrides:{
        root:{
          '&.Mui-disabled':{
          opacity:'1',
            WebkitTextFillColor:'text-primary'
          }
          
          
        }
      }
    },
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
          color:blue,
           borderColor:blue,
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

    const [projectData, setProjectData] = useState([]);
    const [rowModesModel, setRowModesModel]=useState({})
    useEffect(() => {
        if (projects?.projects) {
          const mappedProjects = projects.projects.map((item) => ({
            type:
              item.project_type === "PHY"
                ? "Blue"
                : item.project_type === "NGS"
                ? "Green"
                : item.project_type === "UB"
                ? "Purple"
                : "Other",
            title: item.title,
            date: item.created_date,
            id: item.id,
            description: item.description,
            seqType: item.sequencing_type,
            public: item.public == true ?
              'Public':
              'Private'
          }));
          setProjectData(mappedProjects);
        }
      }, [projects])
    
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


    const columns= useMemo(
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
                            href={`starter${params.row.id ? "?pid=" + params.row.id : ""}`} // Use href for navigation
                            style={{
                              textDecoration: "underline",
                              color: "inherit",
                              width: "100%",
                              display: "block",
                              fontWeight:'500',
                              fontFamily:'poppins',
                            }}>
                                {params.value}
                                </Link>
                            
                     
                    );
                },
            },
            {
                field:'description',
                headerName:'Description',
                editable:true,
                flex:2
              

            },
            {field:'type',
              headerName:'Type',
              renderCell:(params)=>{
                return(
                <ProjectIcon type={params.row.type} seqType={params.row.seqType}></ProjectIcon>
              )}

            },
            {
                field:'date',
                headerName:'Date',
                type:'date',
                valueFormatter: formatDate,

            },
        
            {field:'public',
             type:'singleSelect',
              headerName:'Status',
              valueOptions:[{value:'Public', label:'Public'}, {value:'Private', label:'Private'}],
              editable:true
            
            },
          {
            type:'actions',
            field: 'actions',
            resizable: false,
            hideable:false,
           
            getActions: (params) => {
              const isInEditMode = rowModesModel[params.id]?.mode === GridRowModes.Edit;
            
              if (isInEditMode){
                  return[
                    <GridActionsCellItem
                    icon={<GridSaveAltIcon/>}
                    label='Save'
                    onClick={handleSaveClick(params.id)}
                    />,
                    <GridActionsCellItem
                    icon={<Cancel></Cancel>}
                    label="Cancel"
                    onClick={handleCancelClick(params.id)}
                    />
                  ];

              }

              return [
             
                <GridActionsCellItem
                label='More Details'
                icon={<Info fontSize="small"/>}
                onClick={()=>{
                    setOverlayState({overlay:'details', params});
               }}
              //  showInMenu
                />,
                <GridActionsCellItem
                label='Edit'
                icon={<Edit/>}
                onClick={handleEditClick(params.id)
                }
                // showInMenu
                />,
                <GridActionsCellItem
                label="Delete"
                icon={<Delete fontSize="small" />}
                onClick={() => handleDelete([params.id])}
                // showInMenu
              />,
                
            ];
             },
          },
        ],
        [handleDelete, apiRef]
    );
    const listColDef=useMemo(
        ()=>({
            field:'listCell',
            renderCell:(params)=>(
                <ListCell
                {...params}
                onOpenActions={() => {
                    setOverlayState({ overlay: 'actions', params });
                  }}
                />
            )
        }),
        [],
    );

    const getEstimatedRowHeight = () => {
        const density = apiRef.current?.state?.density;
    
        if (isListView) {
          switch (density) {
            case 'compact':
              return 47;
            case 'standard':
              return 67;
            case 'comfortable':
              return 97;
            default:
              return 67;
          }
        } else {
          switch (density) {
            case 'compact':
              return 47;
            case 'standard':
              return 55;
            case 'comfortable':
              return 63;
            default:
              return 55;
          }
        }
      };

      const getRowHeight = React.useCallback(
        () => (isListView ? 'auto' : undefined),
        [isListView],
      );
return(
    <Fragment>
      <ThemeProvider theme={mainTheme}>
        <CssBaseline/>
        <div style={{maxWidth:'100%', height:'600', display:'flex', flexDirection:'column'}}>

            <DataGridPro
            apiRef={apiRef}
            rows={projectData}
            columns={columns}
            loading={loading}
            rowModesModel={rowModesModel}
            onRowModesModelChange={handleRowModesModelChange}
            onRowEditStop={handleRowEditStop}
            unstable_listView={isListView}
            unstable_listColumn={listColDef}
            pagination
            slots={{toolbar:Toolbar}}
            rowSelection={false}
            editMode="row"
            slotProps={{
              
              toolbar:{
                showQuickFilter: true,
                listView: isListView,
                handleDelete,
                
              },
              loadingOverlay:{
                variant:'circular-progress'
              }
            }}
            initialState={{
                density:'standard',
                sorting:{
                  sortModel:[{field:'date', sort:'desc'}]
                },
                pagination:{
                  paginationModel:{
                    pageSize: 10,
                  }
                }
            }}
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
              getRowHeight={getRowHeight}
              getEstimatedRowHeight={getEstimatedRowHeight}
              // onRowDoubleClick={(params)=>
              //   setOverlayState({ overlay: 'details', params })
              // }
              
              hideFooterSelectedRowCount
              
            >
            
            </DataGridPro>
            <DetailsDrawer
               mainTheme
        
               open={overlayState.overlay === 'details'}
               params={overlayState.params}
               listView={isListView}
               onTitleChange={(id, value)=> handleUpdate(id, 'title', value)}
               onDescriptionChange={(id, value) => handleUpdate(id, 'description', value)}
               onStatusChange={(id, value)=>handleUpdate(id, 'public', value)}
               onClose={handleCloseOverlay}

            />
            <ActionDrawer
            open={overlayState.overlay==='actions'}
            params={overlayState.params}
            onPreview={()=>
              setOverlayState({ overlay: 'details', params: overlayState.params })
            }
            onClose={handleCloseOverlay}
            ></ActionDrawer>
        </div>
      </ThemeProvider>
    </Fragment>
)    

}