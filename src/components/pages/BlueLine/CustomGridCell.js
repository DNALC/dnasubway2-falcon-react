import React, { useState } from "react";
import {
  Box,
  ButtonBase,
  IconButton,
  Input,
  Stack,
  Typography,
} from "@mui/material";
import {
  Bookmark,
  BookmarkBorder,
  Check,
  Close,
  DriveFileRenameOutline,
  Info,
  RemoveCircleOutline,
  SwapHoriz,
} from "@mui/icons-material";

import {
  GridExpandMoreIcon,
  gridFilteredDescendantCountLookupSelector,
  GRID_TREE_DATA_GROUPING_FIELD,
  GridKeyboardArrowRight,
  useGridApiContext,
  useGridSelector,
} from "@mui/x-data-grid-pro";

import { Icon } from "../Icons";
import { CustomGridMenu } from "./CustomGridMenu";
import {
  selectProjectId,
  selectSequencingType,
  selectIsProjectOwner,
} from "features/api/apiSlice.ts";
import {
  useDeleteSangerFileMutation,
  useRenameSangerFileMutation,
  useToggleSequenceReadTypeMutation,
  useToggleSequenceRepoMutation,
} from "features/api/blueSlice.ts";
import { blue, darkBlue } from "./components/Colors";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";

/**
 * CustomGridCell is a React component used to render a custom cell within a data grid,
 * supporting features such as row expansion, inline renaming, sequence actions, and contextual menus.
 *
 * Used in nanopore and sanger view data grids in the select stop.
 *
 * @component
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - Child components or elements to render inside the cell.
 * @param {string|number} props.id - The unique identifier for the row.
 * @param {string} props.field - The field name for the cell.
 * @param {object} props.rowNode - The row node object containing metadata about the row.
 * @param {function} props.viewClick - Callback function to handle viewing the sequence.
 *
 * @returns {JSX.Element} The rendered custom grid cell.
 */
export function CustomGridCell(props) {
  const { children, id, field, rowNode, viewClick } = props;

  const pid = selectProjectId();
  const isProjectOwner = selectIsProjectOwner();
  const apiRef = useGridApiContext();
  const filteredDescendantCountLookup = useGridSelector(
    apiRef,
    gridFilteredDescendantCountLookupSelector
  );
  const seqType = selectSequencingType();

  const filteredDescendantCount =
    filteredDescendantCountLookup[rowNode.id] ?? 0;
  const value = apiRef.current.getCellValue(id, GRID_TREE_DATA_GROUPING_FIELD);
  const params = apiRef.current.getCellParams(
    id,
    GRID_TREE_DATA_GROUPING_FIELD
  );
  const [editMode, setEditMode] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const dispatch = useAppDispatch();
  const [renameSanger] = useRenameSangerFileMutation();
  const [toggleRepo] = useToggleSequenceRepoMutation();
  const [deleteSanger] = useDeleteSangerFileMutation();
  const [toggleSequenceReadType] =
    useToggleSequenceReadTypeMutation();
  const handleClick = (event) => {
    if (rowNode.type !== "group") {
      return;
    }

    apiRef.current.setRowChildrenExpansion(id, !rowNode.childrenExpanded);
    apiRef.current.setCellFocus(id, field);
    event.stopPropagation();
  };
  const handleRepo = () => {
    const currentVal = params?.row?.inRepo;
    apiRef.current.updateRows([{ id: id, inRepo: !currentVal }]);
    toggleRepo({ id: id, name: params.row.name, state: params.row.inRepo });
  };
  const handleReadToggle = async () => {
    const currentVal = params?.row?.readType;
    apiRef.current.updateRows([
      { id: id, readType: currentVal === "F" ? "R" : "F" },
    ]);
    try {
      await toggleSequenceReadType({ pid: pid, sangerSeqId: id });
    } catch (err) {
      dispatch(showSnackbar("An error occurred, please try again.", "error"));
      console.error(err);
    }
  };
  const handleDelete = async () => {
    apiRef.current.updateRows([{ id: id, _action: "delete" }]);

    try {
      await deleteSanger({ pid: pid, sangerSeqId: id });
    } catch (err) {
      dispatch(showSnackbar("An error occurred, please try again.", "error"));
      console.error(err);
    }
  };
  const handleChange = (e) => {
    setInputValue(e.target.value);
  };
  const handleCancel = () => {
    setEditMode(false);
  };
  const handleConfirm = () => {
    const newName = inputValue;

    if (newName !== value) {
      if (seqType === "sanger") {
        renameSanger({ pid: pid, seqName: newName, sangerSeqId: id });
      }
    }
    setEditMode(false);
  };

  return (
    <Stack
      direction={"row"}
      sx={{
        gap: 1,
        alignItems: "center",
        ml: rowNode.depth * 2,
        width: "100%",
        minHeight: "48px",
      }}
    >
      {filteredDescendantCount > 0 && (
        <IconButton
          onClick={handleClick}
          tabIndex={-1}
          size="small"
          aria-label="expand row group"
        >
          {rowNode.childrenExpanded ? (
            <GridExpandMoreIcon />
          ) : (
            <GridKeyboardArrowRight />
          )}
        </IconButton>
      )}
      {!params.rowNode.isAutoGenerated ? (
        <Stack
          direction="row"
          sx={{ width: "100%", justifyContent: "space-between" }}
        >
          {editMode ? (
            <Input
              autoFocus
              defaultValue={params.row.name}
              size="small"
              sx={{ my: 1, width: "100%" }}
              onKeyDown={(e) => {
                e.key === " " && e.stopPropagation();
              }}
              onChange={handleChange}
            ></Input>
          ) : (
            <ButtonBase
              onClick={() => viewClick()}
              focusVisibleClassName="process-focused"
              sx={{
                color: darkBlue,
                my: "6px",
                textAlign: "start",
                "&.Mui-focusVisible": {
                  borderRadius: "2px",
                  outline: `2px solid ${blue}`,
                },
              }}
            >
              <Stack direction={"row"} gap={1} sx={{ alignItems: "center" }}>
                <Typography
                  sx={{
                    py: "6px",
                    alignContent: "center",
                    wordBreak: "break-all",
                  }}
                >
                  {params.row.name}
                </Typography>
                {params?.row?.isLowQuality && (
                  <Icon icon="warning" color="warning"></Icon>
                )}
              </Stack>
            </ButtonBase>
          )}
          <Box sx={{ alignContent: "center" }}>
            {editMode ? (
              <Stack direction={"row"}>
                <IconButton
                  aria-label="confirm renaming"
                  onClick={handleConfirm}
                >
                  <Check fontSize="small" color="success" />
                </IconButton>
                <IconButton aria-label="cancel renaming" onClick={handleCancel}>
                  <Close fontSize="small" color="error" />
                </IconButton>
              </Stack>
            ) : (
              <Stack direction={"row"}>
                {children}
                <CustomGridMenu
                  items={[
                    {
                      label: "View Sequence",
                      onClick: () => viewClick(),
                      icon: <Info />,
                    },
                    ...(isProjectOwner
                      ? [
                          {
                            label: "Rename Sequence",
                            onClick: () => setEditMode(true),
                            icon: <DriveFileRenameOutline />,
                            disabled:
                              params.row.source === "sample" ||
                              params.row.source === "reference",
                          },
                          {
                            label: params.row.inRepo
                              ? "Remove from Collection"
                              : "Save to Collection",
                            onClick: () => handleRepo(),
                            icon: params.row.inRepo ? (
                              <Bookmark />
                            ) : (
                              <BookmarkBorder />
                            ),
                          },
                          ...(params.row.canToggleReadType
                            ? [
                                {
                                  label:
                                    params.row.readType === "F"
                                      ? "Mark as Reverse"
                                      : "Mark as Forward",
                                  onClick: () => handleReadToggle(),
                                  icon: <SwapHoriz />,
                                },
                              ]
                            : []),
                          {
                            label: "Delete from Project",
                            onClick: () => handleDelete(),
                            icon: <RemoveCircleOutline />,
                          },
                        ]
                      : []),
		  ]}
                />
              </Stack>
            )}
          </Box>
        </Stack>
      ) : (
        <Typography
          sx={{
            py: "12px",
            overflowWrap: "anywhere",
            textTransform: "capitalize",
            fontWeight: 500,
          }}
        >
          {value}
        </Typography>
      )}
      {/* {filteredDescendantCount > 0 && (
                          <Typography>({filteredDescendantCount})</Typography>
                      )} */}
    </Stack>
  );
}
