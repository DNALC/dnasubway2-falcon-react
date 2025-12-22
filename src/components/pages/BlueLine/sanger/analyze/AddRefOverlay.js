import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogContent,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListSubheader,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import React, { Fragment, useMemo, useState } from "react";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";
import { Add, AddCircleOutline, Check, Close, ExpandMore } from "@mui/icons-material";
import { apiBlueLine, useGetRefsQuery } from "features/api/blueSlice.ts";
import {
  DataGridPro,
  useGridApiContext,
  useGridApiRef,
} from "@mui/x-data-grid-pro";
import {
  selectProjectId,
  sequences,
  useUploadReferenceSetMutation,
  useGetProjectQuery,
} from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { blue } from "../../components/Colors";

function OverlayContainer(props) {
  //const {children, anchor, width=320, onClose, ...other}=props;
  const { children, anchor, onClose, ...other } = props;
  return (
    <Dialog
      {...other}
      closeAfterTransition={false}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="dialog-title"
      slotProps={{
        paper: {
          sx: {
            fontFamily: "poppins",
            minHeight: "300px",
            overflow: "hidden",
          },
        },
      }}
    >
      {children}
    </Dialog>
  );
}

function OverlayContent(props) {
  const { onClose } = props;
  return (
    <Fragment>
      <DialogContent>
        <RefGrid />
      </DialogContent>
    </Fragment>
  );
}

//Dialog overlay for adding reference data to the project
export function AddRefOverlay(props) {
  const { onClose, ...other } = props;
  return (
    <OverlayContainer {...props}>
      <DrawerHeader>
        <Stack
          direction={"row"}
          sx={{ justifyContent: "space-between", width: "100%" }}
        >
          <Typography variant="h6" id="dialog-title">
            Add Reference Data
          </Typography>
          <IconButton aria-label="close" onClick={onClose}>
            <Close />
          </IconButton>
        </Stack>
      </DrawerHeader>
      <OverlayContent {...props}></OverlayContent>
    </OverlayContainer>
  );
}

export function getUniqueValues(arr) {
  return [...new Set(arr)];
}

//Displays a list of reference data available to the user
/**
 * RefGrid component displays a list of reference data sets that can be added to a project.
 *
 * Features:
 * - Fetches and displays reference data grouped by type.
 * - Allows filtering references by type using toggle buttons.
 * - Indicates which references are already added to the project.
 * - Enables adding references to the project with feedback.
 * - Uses a custom list view cell for each row, showing type, name, and add status.
 *
 * @component
 * @returns {JSX.Element} The rendered RefGrid component.
 */
function RefGrid() {
  const { data: projectData } = useGetProjectQuery();
  const projectTitle = projectData?.projectInfo?.title ?? "";
  const isForensicProject = /forensic/i.test(projectTitle);
  const EXPANDABLE_GROUPS = [
    {
      id: "haplogroup",
      label: "Modern Human / By haplogroup",
      type: "mtDNA",
      match: (row) => row.name?.startsWith("Haplogroup"),
      indent: 3,
      sortOrder: 0,
    },
    ...(isForensicProject
      ? [
        {
          id: "geneology",
          label: "(DNALC Only) Genetic Geneology Activity",
          type: "mtDNA",
          match: (row) => row.name?.startsWith("Ozcorp"),
          indent: 3,
          sortOrder: 0,
        },
      ]
    : []),
  ];
  const [openGroups, setOpenGroups] = useState({});
  const apiRef = useGridApiRef();
  const data = apiBlueLine.endpoints.getRefs.useQueryState().data || {};
  const seqs = sequences();
  const pid = selectProjectId();
  const typeList = Object.entries(data)
    .map(([key, value]) => {
      const child = value.map((value) => ({ ...value, type: key }));
      return child;
    })
    .flat();
  const [uploadReferenceSet, { isLoading, error, isSuccess, isError }] =
    useUploadReferenceSetMutation();
  const dispatch = useAppDispatch();
  const handleAdd = async (id) => {
    let resp;
    try {
      apiRef.current?.updateRows([{ id: id, inProject: true }]);
      resp = await uploadReferenceSet({ pid: pid, reference_id: id }).unwrap();
      dispatch(showSnackbar("Reference data added to project.", "success"));
    } catch (err) {
      console.error(err);
    }
  };

  const finalList = typeList.map((item) => {
    const inProject = seqs.some(
      (seq) => seq.source === "reference" && seq.source_origin === item.id
    );
    return {
      ...item,
      inProject: inProject,
    };
  });
  const filteredFinalList = useMemo(() => {
    if (isForensicProject) {
      return finalList;
    }

    return finalList.filter(
      (row) => !row.name?.startsWith("Ozcorp")
    );
  }, [finalList, isForensicProject]);

  const toggleGroup = (id) => {
    setOpenGroups((s) => ({
      ...s,
      [id]: !s[id],
    }));
  };

  const rows = useMemo(() => {
    return buildExpandableRows({
      rows: filteredFinalList,
      groups: EXPANDABLE_GROUPS,
      openState: openGroups,
    });
  }, [filteredFinalList, openGroups]);

  const [type, setType] = useState("All");
  const handleChange = (event, newType) => {
    if (newType != null) {
      setType(newType);
    }
  };
  const predefinedFilters = [
    { label: "All", filterModel: { items: [] } },
    ...getUniqueValues(finalList.map((item) => item.type)).map((item) => ({
      label: item,
      filterModel: {
        items: [{ field: "type", operator: "contains", value: item }],
      },
    })),
  ];

  const columns = useMemo(() => [
    {
      field: "id",
      flex: 1,
      renderCell: ListViewCell,
    },
    {
      field: "type",
    },
  ]);
  function ListViewCell(params) {
    if (params.row.isGroupParent) {
      const open = openGroups[params.row.groupId];
      return (
        <Stack
          direction="row"
          alignItems="center"
          height="100%"
          gap={1}
          sx={{ cursor: params.row.disabled ? "default" : "pointer", bgcolor: open ? "action.hover" : "transparent", fontWeight: 600, userSelect: "none" }}
          onClick={() => !params.row.disabled && toggleGroup(params.row.groupId)}
        >
          <IconButton size="small" disabled={params.row.disabled}>
            <ExpandMore sx={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s ease" }} />
          </IconButton>
          <Typography fontWeight={600}>{params.row.name}</Typography>
        </Stack>
      );
    }
    return (
      <Stack
        direction={"row"}
        sx={{ alignItems: "center", height: "100%", pl: params.row.isGroupChild ? params.row.indent : 0, }}
        gap={1}
      >
        <IconButton
          onClick={() => handleAdd(params.row.id)}
          disabled={params.row.inProject}
          // loading={isLoading}
          // loadingIndicator={<CircularProgress disableShrink size={16}></CircularProgress>}
          aria-label={
            params.row.inProject
              ? "added to project"
              : "add reference data to project"
          }
        >
          {params.row.inProject ? (
            <Check color="success" />
          ) : (
            <Add sx={{ fill: blue }} />
          )}
        </IconButton>
        <Chip label={params.row.type} size="small"></Chip>
        <Typography>{params.row.name}</Typography>
      </Stack>
    );
  }

  function buildExpandableRows({
    rows,
    groups,
    openState,
  }) {
    const rowsByType = rows.reduce((acc, row) => {
      acc[row.type] ||= [];
      acc[row.type].push(row);
      return acc;
    }, {});
    const output = [];

    Object.entries(rowsByType).forEach(([type, typeRows]) => {
      let remaining = [...typeRows];

      const anchoredGroups = groups.filter((g) => g.type === type);

      anchoredGroups.forEach((group) => {
        const children = remaining.filter(group.match);

        if (!children.length) return;

        remaining = remaining.filter((r) => !group.match(r));

        output.push({
          id: `__group_${group.id}__`,
          name: group.label,
          type: type,
          isGroupParent: true,
          groupId: group.id,
          disabled: false,
        });

        if (openState[group.id]) {
          output.push(
            ...children.map((child) => ({
              ...child,
              isGroupChild: true,
              groupId: group.id,
              indent: group.indent ?? 2,
            }))
          );
        }
      });

      output.push(...remaining);
    });

    return output;
  }

  const listColDef = {
    field: "listColumn",
    renderCell: ListViewCell,
  };

  return (
    <Stack gap={1}>
      <Stack direction={"row"}>
        <ToggleButtonGroup exclusive value={type}>
          {predefinedFilters.map(({ label, filterModel }, index) => {
            return (
              <ToggleButton
                key={label}
                value={label}
                onClick={() => {
                  apiRef.current.setFilterModel(filterModel);
                  setType(label);
                }}
              >
                {label}
              </ToggleButton>
            );
          })}
        </ToggleButtonGroup>
      </Stack>
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          height: "400px",
        }}
      >
        <DataGridPro
          hideFooter
          apiRef={apiRef}
          rows={rows}
          rowHeight={45}
          rowSelection={false}
          listView={true}
          listViewColumn={listColDef}
          columns={columns}
        ></DataGridPro>
      </div>
    </Stack>
  );
}

function RefListItem(props) {
  const { value, name, ...other } = props;
  return (
    <ListItem key={value}>
      <ListItemButton>
        <IconButton aria-label="add to project">
          <Add />
        </IconButton>
        <ListItemText>{name}</ListItemText>
      </ListItemButton>
    </ListItem>
  );
}
