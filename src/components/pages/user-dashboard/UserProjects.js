//import { Add, ArrowForward, ArrowForwardIos, Cancel, Delete, Edit, KeyboardArrowRight, Save } from "@mui/icons-material";
import { Cancel, Check, Close, Delete, Edit, Save } from "@mui/icons-material";
//import { Box, Button, ButtonBase, Chip, Fab, Grid, IconButton, Link, Paper, SpeedDial, SpeedDialAction, SpeedDialIcon, Stack, TextField, Typography } from "@mui/material";
import { Box, ButtonBase, IconButton, TextField, Typography } from "@mui/material";
//import { Chip, Stack } from "@mui/material";
//import Grid2 from "@mui/material/Grid2";
//import { useGridKeyboardNavigation } from "@mui/x-data-grid/internals";
//import { date } from "is_js";
//import { MaterialReactTable, MRT_TablePagination, useMaterialReactTable } from "material-react-table";
import { MaterialReactTable, MRT_TablePagination } from "material-react-table";
import React, { useCallback, useEffect, useMemo, useState } from "react";
//import { useKeyboardSensor } from "react-beautiful-dnd";
import { blue, green, purple } from "../BlueLine/components/Colors";
//import { grey } from "../BlueLine/components/Colors";
//import { fontFamily, maxWidth } from "@mui/system";
//import { fontFamily } from "@mui/system";
//import { MRT_ToggleDensePaddingButton } from "material-react-table/dist";
//import { motion } from "framer-motion";
//import { Card } from "react-bootstrap";
import { postData } from "../FetchData";

const colors = {
  Blue: blue,
  Purple: purple,
  Green: green
};
/*const actions = [
  {name: "Blue Line"},
  {name: "Green Line"}
];*/

function ProjectsTable({projects}) {
  const [projectData, setProjectData] = useState([]);
  const [editingRow, setEditingRow] = useState(null);
  const [editedData, setEditedData] = useState({ title: "", description: "" });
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
      }));
      setProjectData(mappedProjects);
    }
  }, [projects])

  const handleEditClick = (row) => {
    setEditingRow(row.original.id);
    setEditedData({ title: row.original.title, description: row.original.description });
  };

  const handleSaveClick = useCallback(async (row) => {
    const response = await postData("update_project", { pid: row.original.id, title: editedData.title, description: editedData.description });
    if (response.success === "Project updated successfully") {
      const updatedProjects = projectData.map((item) =>
        item.id === row.original.id
          ? { ...item, title: editedData.title, description: editedData.description }
          : item
      );
      setProjectData(updatedProjects);
    } else {
      console.error("Failed to delete the project:", response);
    }
    setEditingRow(null);
  }, [editedData, projectData]);

  const handleCancelClick = () => {
    setEditingRow(null);
  };

  const handleDeleteClick = useCallback(async (row) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      const response = await postData("remove_project", { pid: row.original.id });
      if (response.success === "Project deleted successfully") {
        const updatedData = projectData.filter((project) => project.id !== row.original.id);
        setProjectData(updatedData);
      } else {
        console.error("Failed to delete the project:", response);
      }
    }
  }, [projectData]);

  const columns = useMemo(
    () => [
      {
        accessorKey: "title",
        header: "Title",
        Cell: ({ renderedCellValue, row }) => 
          editingRow === row.original.id ? (
            <TextField
              fullWidth
              value={editedData.title}
              onChange={(e) => setEditedData({ ...editedData, title: e.target.value })}
              onKeyDown={(e) => e.key === "Escape" ? handleCancelClick() : ""}
            />
          ) : ( 
            <ButtonBase sx={{ textAlign: "left", width: "100%" }}>
              <a 
                href={`starter${row.original.id ? "?pid=" + row.original.id : ""}`} // Use href for navigation
                style={{
                  textDecoration: "underline",
                  color: "inherit",
                  width: "100%",
                  display: "block",
                }}
              >
                <Typography
                  variant="body1"
                  fontFamily="open sans"
                  fontWeight={700}
                >
                  {renderedCellValue}
                </Typography>
              </a>
            </ButtonBase>
          ),
      },
      {
        accessorKey: "description",
        header: "Description",
        Cell: ({ renderedCellValue, row }) =>
          editingRow === row.original.id ? (
            <TextField
              fullWidth
              value={editedData.description}
              onChange={(e) => setEditedData({ ...editedData, description: e.target.value })}
              onKeyDown={(e) => e.key === "Escape" ? handleCancelClick() : ""}
            />
          ) : (
            renderedCellValue
          ),
      },
      {
        accessorKey: "date",
        header: "Date",
      },
      {
        accessorKey: "type",
        header: "Type",
      },
      {
        id: "actions",
        header: "Actions",
        Cell: ({ row }) => (
          <Box display="flex" gap={1}>
            {editingRow === row.original.id ? (
              <>
                <IconButton
                  color="primary"
                  aria-label='confirm renaming'
                  onClick={() => handleSaveClick(row)}
                >
                  <Check></Check>
                </IconButton>
                <IconButton
                aria-label="cancel renaming"
                  color="default"
                  onClick={handleCancelClick}
                >
                  <Close />
                </IconButton>
              </>
            ) : (
              <>
                <IconButton
                aria-label="rename project"
                  color="primary"
                  onClick={() => handleEditClick(row)}
                >
                  <Edit />
                </IconButton>
                <IconButton
                aria-label="delete project"
                  color="error"
                  onClick={() => handleDeleteClick(row)}
                >
                  <Delete />
                </IconButton>
              </>
            )}
          </Box>
        ),
        enableSorting: false,
        enableColumnFilter: false,
      },
    ],
    [editingRow, editedData, handleDeleteClick, handleSaveClick],
  );

  /*const [chipColor, setChipColor] = useState({
    variant: "outlined",
    color: null,
    backgroundColor: null,
  });

  const handleChip = () => {
    setChipColor({
      variant:'filled',
    })
  }*/

  return (
    <MaterialReactTable
      columns={columns}
      data={projectData}
      sx={{ boxShadow: "none", width: "100%" }}
      layoutMode="grid"
      muiTablePaperProps={{
        elevation:0,
        sx: {
          fontFamily: "poppins",
          boxShadow: 0,
        },
      }}
      defaultColumn={{
        muiTableBodyCellProps: {
          sx: { fontFamily: "poppins", border: "1", borderColor: "divider" },
        },
        muiTableHeadCellProps:{
          sx: { fontFamily: "poppins" },
        },
      }}
      muiTableBodyRowProps={({ row }) => ({
        sx: {
          borderLeft: 4,
          borderColor: colors[row.getValue('type')],
        }
      })}
      renderTopToolbar={({ table }) =>
        <Box>
        {/*
          <Stack direction={'row'} gap={1}>
            <Chip
              label="View All"
              size="small"
              variant="outlined"
              sx={{
                border: `2px solid ${grey}`,
                color: grey,
                fontWeight: "bold",
                fontFamily: "poppins",
              }}
              onClick={() => table.resetColumnFilters()}
            >
            </Chip>
            <Chip
              label="Blue"
              size="small"
              variant="outlined"
              currentChipColor={blue}
              sx={{
                border: `2px solid ${blue}`,
                color: blue,
                fontWeight:"bold",
                fontFamily: "poppins",
              }}
              onClick={() => table.setColumnFilters(prev =>
                [...prev, {
                  id: "type",
                  value: "Blue"
                }]
              )}
            >
            </Chip>
            <Chip
              label="Green"
              size="small"
              variant="outlined"
              currentChipColor={green}
              sx={{
                border: `2px solid ${green}`,
                color: green,
                fontWeight:"bold",
                fontFamily: "poppins",
              }}
              onClick={() => table.setColumnFilters(prev =>
                [...prev, {
                  id: "type",
                  value: "Green"
                }]
              )}
            >
            </Chip>
            <Chip
              label="Purple"
              size="small"
              variant="outlined"
              currentChipColor={purple}
              sx={{
                border: `2px solid ${purple}`,
                color: purple,
                fontWeight:"bold",
                fontFamily: "poppins",
              }}
              onClick={() => table.setColumnFilters(prev =>
                [...prev, {
                  id: "type",
                  value: "Purple"
                }]
              )}
            >
            </Chip>
          </Stack>
        */}
        </Box>
      }
      renderBottomToolbar={({ table }) => (
        <Box display={'flex'} justifyContent={'right'}>
          <MRT_TablePagination table={table}/>  
        </Box>
      )}
    />  
  );
}
/*function StartButtons({color, title, description}){
  //console.log({color})
  return(
    <ButtonBase
      sx={{
        WebkitTextFillColor: "white",
        alignItems: "start",
        justifyContent: "center",
        height: "100%",
        width: "220px",
        backgroundColor: color,
        textAlign: "start",
        borderRadius: 2,
        py: 1,
        px: 2
      }}
    >
      <Stack direction={'column'}>
        <Typography
          variant="h5"
          fontWeight={500}
          fontFamily={"poppins"}
          align="center"
        >
          {title}
        </Typography>
        <Typography
          fontWeight={500}
          fontFamily={"poppins"}
          align="center"
        >
          {description}
        </Typography>
      </Stack>
    </ButtonBase>
  ); 
}*/

export default function UserProjects({projects}) {
  /*const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleClick = () => setOpen(true);*/
  return (
    <ProjectsTable projects={projects}></ProjectsTable>  
  );
}
