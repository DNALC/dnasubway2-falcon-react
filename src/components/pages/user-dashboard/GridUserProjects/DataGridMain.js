//import { Person, Preview, Public, PublicOff } from "@mui/icons-material";
import "./survey.css";
import {
  //Add,
  //Cancel,
  Check,
  Close,
  Delete,
  //Edit,
  Info,
} from "@mui/icons-material";
//import { createTheme, CssBaseline, Stack, ThemeProvider, Typography } from "@mui/material";
import {
  //Box,
  //Button,
  Link,
  Tab,
  Tabs,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  DataGridPro,
  GridActionsCellItem,
  gridClasses,
  //GridRowEditStopReasons,
  GridRowModes,
  //GridSaveAltIcon,
  useGridApiRef,
} from "@mui/x-data-grid-pro";
//import { Fragment, useRef } from "react";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import ListCell from "./ListCell";
import { Toolbar } from "./Toolbar";
import { ProjectIcon } from "./ProjectIcon";
import { formatDate } from "./DateFormatter";
import { DetailsDrawer } from "./DetailsDrawer";
//import { blue, lightGrey } from "../../BlueLine/components/Colors";
import { darkBlue, medGrey } from "../../BlueLine/components/Colors";
import { ActionDrawer } from "./ActionDrawer";
//import { useLoaderData } from "react-router-dom";
import {
  api,
  selectUserProjectData,
  //selectUserProjects,
  selectPublicProjectData,
  //selectPublicProjects,
  useDeleteProjectMutation,
  //useGetPublicProjectsQuery,
} from "features/api/apiSlice.ts";
import { useAppSelector } from "app/hooks.ts";
import ConfirmationModal from "components/pages/BlueLine/ConfirmationModal";

function getRows(projects) {
  const rows = projects?.map((item) => ({
    type:
      item.project_type === "PHY"
        ? "Blue"
        : item.project_type === "NGS"
        ? "Green"
        : item.project_type === "UB"
        ? "Purple"
        : item.project_type === "SGA"
        ? "Orange"
        : "Other",
    title: item.title,
    date: item.created_date,
    id: item.id,
    description: item.description,
    owner: item.username,
    username: item.username,
    seqType: item.sequencing_type,
    readType: item.read_type,
    annotationType: item.annotation_type,
    public: item.public === true ? "Public" : "Private",
  }));
  return rows;
}
const useGridRows = () => {
  const projects = useAppSelector(selectUserProjectData);
  const [rows, setRows] = useState(getRows(projects));

  useEffect(() => {
    setRows(getRows(projects));
  }, [projects]);
  return rows;
};
const usePublicGridRows = () => {
  /*const { data } = useGetPublicProjectsQuery();
  const publicProjects = data?.projects ?? [];*/
  const publicProjects = useAppSelector(selectPublicProjectData);
  const [publicRows, setPublicRows] = useState(getRows(publicProjects));

  useEffect(() => {
    setPublicRows(getRows(publicProjects));
  }, [publicProjects]);

  return publicRows;
};
function a11yProps(index) {
  return {
    id: `projects-tab-${index}`,
    "aria-controls": `projects-tabpanel-${index}`,
  };
}

function getCookie(name) {
  const match = document.cookie.match(
    new RegExp("(?:^|;\\s*)" + name + "=([^;]*)")
  );
  return match ? match[1] : null;
}

export default function DataGridMain({ pagination, listView }) {
  //const loaderData=useLoaderData();
  const projects = useAppSelector(selectUserProjectData);
  //const publicProjects = useAppSelector(selectPublicProjectData);
  const theme = useTheme();
  const isBelowMd = useMediaQuery(theme.breakpoints.down("md"));
  const isListView = isBelowMd || listView;
  const [deleteProject] = useDeleteProjectMutation();
  const apiRef = useGridApiRef();
  const [loading, setLoading] = useState(false);
  const rows = useGridRows();
  const publicRows = usePublicGridRows();
  const [open, setOpen] = useState(false);
  const [viewPublic, setViewPublic] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  //const [projectData, setProjectData] = useState([]);
  /*const status = */api.endpoints.getUserProjects.useQueryState()/*.isLoading*/;

  const [rowModesModel, setRowModesModel] = useState({});
  useEffect(() => {
    if (projects.length > 0) {
      setLoading(false);
    }
  }, [projects.length]);
  useEffect(() => {
    if (projects.length > 0) {
      // Only load once per session
      if (getCookie("surveyMonkeyShown") === "true") return;

      // Mark as shown
      document.cookie = "surveyMonkeyShown=true; path=/; SameSite=Lax";

      (function (t, e, s, o) {
        var n, c, l;
        t.SMCX = t.SMCX || [];
        if (!e.getElementById(o)) {
          n = e.getElementsByTagName(s);
          c = n[n.length - 1];
          l = e.createElement(s);
          l.type = "text/javascript";
          l.async = true;
          l.id = o;
          l.src =
            "https://widget.surveymonkey.com/collect/website/js/tRaiETqnLgj758hTBazgdxpDPjR812IDybSQzVQzcZvVoGM0swleX2wT13IHJqUC.js";
          c.parentNode.insertBefore(l, c);
        }
      })(window, document, "script", "smcx-sdk");
    }
  }, [projects.length]);

  const [overlayState, setOverlayState] = useState({
    overlay: null,
    params: null,
  });

  const handleCloseOverlay = () => {
    setOverlayState({ overlay: null, params: null });
  };

  const handleDelete = (id) => {
    apiRef.current.updateRows([{ id, _action: "delete" }]);
    deleteProject({ pid: id });
  };

  /*const handleRowEditStop = (params, event) => {
    if (params.reason === GridRowEditStopReasons.rowFocusOut) {
      event.defaultMuiPrevented = false;
    }
  };
  const handleEditClick = useCallback(
    (id) => () => {
      setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.Edit } });
    },
    [rowModesModel]
  );*/
  const handleSaveClick = useCallback(
    (id) => () => {
      setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.View } });
    },
    [rowModesModel]
  );
  const handleCancelClick = useCallback(
    (id) => () => {
      setRowModesModel({
        ...rowModesModel,
        [id]: { mode: GridRowModes.View, ignoreModifications: true },
      });
    },
    [rowModesModel]
  );

  const handleModalOpen = useCallback((id) => {
    setCurrentId(id);
    setOpen(true);
  }, []);

  const handleRowModesModelChange = (newRowModesModel) => {
    setRowModesModel(newRowModesModel);
  };

  const handleUpdate = React.useCallback(
    (id, field, value) => {
      const updatedAt = new Date().toISOString();
      apiRef.current.updateRows([{ id, [field]: value, updatedAt }]);
    },
    [apiRef]
  );

  const columns = useMemo(
    () => [
      {
        field: "title",
        headerName: "Title",
        flex: 0.5,
        minWidth: 128,

        hideable: false,
        renderCell: (params) => {
          return (
            <Link
              href={`../pages/starter${
                params.row.id ? "?pid=" + params.row.id : ""
              }`}
              style={{
                textDecoration: "underline",
                textWrap: "pretty",
                color: "inherit",
                width: "100%",
                display: "block",
                fontWeight: "500",
                fontFamily: "poppins",
              }}
            >
              {params.value}
            </Link>
          );
        },
      },
      viewPublic && {
        field: "owner",
        headerName: "Owner",

        flex: 1,
      },
      {
        field: "description",
        headerName: "Description",

        flex: 1,
      },
      {
        field: "type",
        headerName: "Type",
        renderCell: (params) => {
          return (
            <ProjectIcon
              type={params.row.type}
              seqType={params.row.seqType}
            ></ProjectIcon>
          );
        },
      },
      {
        field: "date",
        headerName: "Date",
        type: "date",
        width: 130,
        valueFormatter: formatDate,
      },

      !viewPublic && {
        field: "public",
        type: "singleSelect",
        headerName: "Status",
        valueOptions: [
          { value: "Public", label: "Public" },
          { value: "Private", label: "Private" },
        ],
      },
      {
        type: "actions",
        field: "actions",
        resizable: false,
        hideable: false,
        width: 100,
        getActions: (params) => {
          const isInEditMode =
            rowModesModel[params.id]?.mode === GridRowModes.Edit;

          if (isInEditMode) {
            return [
              <GridActionsCellItem
                icon={<Check />}
                label="Save"
                onClick={handleSaveClick(params.id)}
              />,
              <GridActionsCellItem
                icon={<Close />}
                label="Cancel"
                onClick={handleCancelClick(params.id)}
              />,
            ];
          }

          return [
            <GridActionsCellItem
              label="More Details"
              icon={<Info fontSize="small" />}
              onClick={() => {
                setOverlayState({ overlay: "details", params });
              }}
              //  showInMenu
            />,
            ...(!viewPublic
              ? [
                  <GridActionsCellItem
                    aria-haspopup={true}
                    label="Delete"
                    icon={<Delete fontSize="small" />}
                    onClick={() => handleModalOpen(params.id)}
                    // showInMenu
                  />,
                ]
              : []),
          ];
        },
      },
    ].filter(Boolean),
    [
      // handleDelete,
      handleModalOpen,
      rowModesModel,
      handleCancelClick,
      // handleEditClick,
      handleSaveClick,
      viewPublic,
    ]
  );
  const listColDef = useMemo(
    () => ({
      field: "listCell",
      renderCell: (params) => (
        <ListCell
          {...params}
          onOpenActions={() => {
            setOverlayState({ overlay: "actions", params });
          }}
        />
      ),
    }),
    []
  );

  const getEstimatedRowHeight = () => {
    const density = apiRef.current?.state?.density;

    if (isListView) {
      switch (density) {
        case "compact":
          return 47;
        case "standard":
          return 67;
        case "comfortable":
          return 97;
        default:
          return 67;
      }
    } else {
      switch (density) {
        case "compact":
          return 47;
        case "standard":
          return 55;
        case "comfortable":
          return 63;
        default:
          return 55;
      }
    }
  };

  const getRowHeight = React.useCallback(
    () => (isListView ? "auto" : "auto"),
    [isListView]
  );
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        minHeight: "200px",
      }}
    >
      {/* <Box>
        <Button onClick={() => setViewPublic(!viewPublic)}>
          View {viewPublic ? "My Projects" : "Public Projects"}
        </Button>
      </Box> */}
      <Tabs
        value={viewPublic ? 1 : 0}
        onChange={() => setViewPublic(!viewPublic)}
        aria-label="project tabs"
        sx={{ pb: 1 }}
        centered={isListView}
      >
        <Tab label="My Projects" {...a11yProps(0)} />
        <Tab label="Public Projects" {...a11yProps(1)} />
      </Tabs>
      <DataGridPro
        key={viewPublic ? "public" : "user"}
        apiRef={apiRef}
        rows={(viewPublic ? publicRows : rows) || []}
        columns={columns}
        loading={loading}
        rowModesModel={rowModesModel}
        onRowModesModelChange={handleRowModesModelChange}
        // onRowEditStop={handleRowEditStop}
        listView={isListView}
        listViewColumn={listColDef}
        slots={{ toolbar: Toolbar }}
        rowSelection={false}
        // editMode="row"
        pagination
        //hideFooter
        pageSizeOptions={[10]}
        columnHeaderHeight={45}
        autosizeOptions={{
          columns: ["title"],
          includeHeaders: true,
          includeOutliers: true,
          expand: true,
        }}
        slotProps={{
          toolbar: {
            showQuickFilter: true,
            listView: isListView,
            handleDelete,
          },
          loadingOverlay: {
            variant: "circular-progress",
          },
        }}
        initialState={{
          density: "standard",
          sorting: {
            sortModel: [{ field: "date", sort: "desc" }],
          },
          pagination: {
            paginationModel: { pageSize: 10, page: 0 },
          },
        }}
        sx={{
          color: darkBlue,
          overflow: "hidden",
          fontFamily: "poppins",
          border: 0,
          borderRadius: 0,
          [`& .${gridClasses.cell}`]: {
            display: "flex",
            alignItems: "center",
            fontSize: "14px",
            borderBottomColor: medGrey,
          },
          [`& .${gridClasses.columnHeaderTitle}`]: {
            color: darkBlue,
            fontWeight: "500",
            fontSize: "14px",
          },
          [`&.${gridClasses["root--densityCompact"]} .${gridClasses.cell}`]: {
            py: 1,
          },
          [`&.${gridClasses["root--densityStandard"]} .${gridClasses.cell}`]: {
            py: 1.5,
          },
          [`&.${gridClasses["root--densityComfortable"]} .${gridClasses.cell}`]:
            {
              py: 2,
            },
        }}
        getRowHeight={getRowHeight}
        getEstimatedRowHeight={getEstimatedRowHeight}
        // onRowDoubleClick={(params)=>
        //   setOverlayState({ overlay: 'details', params })
        // }

        hideFooterSelectedRowCount
      ></DataGridPro>
      <DetailsDrawer
        apiRef={apiRef}
        open={overlayState.overlay === "details"}
        params={overlayState.params}
        listView={isListView}
        onTitleChange={(id, value) => handleUpdate(id, "title", value)}
        onDescriptionChange={(id, value) =>
          handleUpdate(id, "description", value)
        }
        onStatusChange={(id, value) => handleUpdate(id, "public", value)}
        onClose={handleCloseOverlay}
        viewPublic={viewPublic}
      />
      <ActionDrawer
        open={overlayState.overlay === "actions"}
        params={overlayState.params}
        onPreview={() =>
          setOverlayState({ overlay: "details", params: overlayState.params })
        }
        onClose={handleCloseOverlay}
      ></ActionDrawer>
      <ConfirmationModal
        handleConfirm={() => {
          handleDelete(currentId);
          setOpen(false);
        }}
        handleCancel={() => setOpen(false)}
        open={open}
        onClose={() => setOpen(false)}
        message="Are you sure you want to delete this project?"
        id={currentId}
        api={apiRef.current}
      ></ConfirmationModal>
    </div>
  );
}
