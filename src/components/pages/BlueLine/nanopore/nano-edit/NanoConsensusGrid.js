import React, { useState } from "react";
import { useAppSelector } from "app/hooks.ts";
import {
  DataGridPro,
  gridClasses,
  useGridApiContext,
  useGridApiRef,
  GRID_TREE_DATA_GROUPING_FIELD,
} from "@mui/x-data-grid-pro";
import { selectNano, sequences, selectProjectId, selectIsProjectOwner } from "features/api/apiSlice.ts";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Input,
  Menu,
  MenuItem,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { CustomGridMenu } from "../../CustomGridMenu";
import {
  Bookmark,
  BookmarkBorder,
  Check,
  Close,
  ContentCopy,
  DriveFileRenameOutline,
  Info,
  SaveAlt,
} from "@mui/icons-material";
import { useRenameNanoporeFileMutation, useToggleSequenceRepoMutation } from "features/api/blueSlice.ts";
import { downloadFASTA, downloadTextFile } from "helpers/downloadFasta";
//getRows and useGridRows ensure the grid updates when sequences change
function getRows(seqs) {
  const rows = seqs
    ?.filter((item) => item.read_type === "C")
    ?.map((item) => ({
      id: item.file_id,
      name: item.display_name,
      pairedId: item.paired_id,
      consensusId: item.consensus_id,
      forwardAlign: item.forward_align,
      consensusName: item.consensus_name,
      forwardName: item.forward_display_name,
      forwardId: item.forward_file_id,
      reverseAlign: item.reverse_align,
      reverseName: item.reverse_display_name,
      reverseId: item.reverse_file_id,
      readType: item.read_type,
      isLowQuality: item.low_quality,
      sequenceRead: item.sequence,
      isReference: item.is_reference,
      source: item.source,
      sourceOrigin: item.source_origin,
      isPublic: item.is_public,
      inRepo: item.in_sequence_repository,
    }));
  return rows;
}
const useGridRows = (seqs) => {
  return React.useMemo(() => getRows(seqs), [seqs]);
};

async function writeClipboardText(text) {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    }
  } catch (error) {
    console.error(error.message);
  }
}

function CustomCell(props) {
  const { id, row, isBelowMd } = props;
  const nanoSeqs = useAppSelector(selectNano) || [];
  const isProjectOwner = selectIsProjectOwner();
  const pid = selectProjectId() || "";
  const apiRef = useGridApiContext();

  const [editMode, setEditMode] = useState(false);
  const value = apiRef.current.getCellValue(id, GRID_TREE_DATA_GROUPING_FIELD);
  const params = apiRef.current.getCellParams(
    id,
    GRID_TREE_DATA_GROUPING_FIELD
  );
  const fromSample = !(
    params.row.source === "nanopore" &&
    nanoSeqs.find(
      s => s.nanopore_sequence_id === params.row.sourceOrigin
    )?.sample_set === false
  );
  const [inputValue, setInputValue] = useState(value);
  const [name, setName] = useState(params.row.name);
  const [renameNanopore, { ...renameOther }] = useRenameNanoporeFileMutation();
  const [toggleRepo, { ...repoOther }] = useToggleSequenceRepoMutation();
  const [open, setOpen] = useState(false);
  const handleRepo = () => {
    const currentVal = row?.inRepo;
    apiRef.current.updateRows([{ id: row.id, inRepo: !currentVal }]);
    toggleRepo({ id: row.id, name: row.name, state: row.inRepo });
  };
  const handleChange = (e) => {
    setInputValue(e.target.value);
  };
  const handleCancel = () => {
    setEditMode(false);
  };
  const handleConfirm = async () => {
    const newName = inputValue;
    if (newName !== value && row.source === "nanopore") {
      try {
        let resp;
        resp = await renameNanopore({
          pid: pid,
          seqName: newName,
          nanoporeSeqId: row.sourceOrigin,
        });
        setName(newName);
        apiRef.current.updateRows([{ id: id, name: newName }]);
      } catch (err) {
        console.error(err);
      }
    }
    setEditMode(false);
  };

  return (
    <Stack
      direction="row"
      sx={{
        height: "100%",
        justifyContent: "center",
        flex: 1,
        alignItems: "center",
      }}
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
        <Stack sx={{ flex: 1 }}>
          <Typography variant="body1">
            {row.name}
          </Typography>
        </Stack>
      )}
      {isProjectOwner && editMode ? (
        <Stack direction={"row"}>
          <IconButton
            aria-label="confirm renaming"
            onClick={handleConfirm}
          >
            <Check fontSize="small" color="success" />
          </IconButton>
          <IconButton
            aria-label="cancel renaming"
            onClick={handleCancel}
          >
            <Close fontSize="small" color="error" />
          </IconButton>
        </Stack>
      ) : (
      <CustomGridMenu
        items={[
          {
            label: "View Sequence",
            onClick: () => setOpen(true),
            icon: <Info />,
          },
          ...(isProjectOwner ? [
          {
            label: "Rename Consensus",
            onClick: () => setEditMode(true),
            icon: <DriveFileRenameOutline />,
            disabled: fromSample,
          },
          {
            label: row.inRepo ? "Remove from Collection" : "Save to Collection",
            onClick: () => handleRepo(),
            icon: row.inRepo ? <Bookmark /> : <BookmarkBorder />,
          }] : []),
        ]}
      ></CustomGridMenu>)}
      <ViewSequenceModal
        sequence={row.sequenceRead}
        name={row.name}
        open={open}
        onClose={() => setOpen(false)}
        isBelowMd={isBelowMd}
      />
    </Stack>
  );
}

/**
 * Renders a customized DataGridPro component for displaying nanopore consensus sequence data.
 *
 * In the grid, users can view the sequence and save it to their sequence collection.
 *
 * @component
 * @returns {JSX.Element} The rendered NanoConsensusGrid component.
 *
 * @example
 * <NanoConsensusGrid />
 *
 * @description
 * - Uses Material-UI's DataGridPro for tabular display.
 * - Customizes columns and cell rendering with `CustomCell`.
 * - Applies responsive design based on screen size.
 * - Alternates row background for even/odd rows.
 * - Disables column resizing, selection, and menu features.
 * - Sets initial pagination and column visibility state.
 */
export default function NanoConsensusGrid() {
  const apiRef = useGridApiRef();
  const seqs = sequences() || [];
  const isBelowMd = useMediaQuery((theme) => theme.breakpoints.down("md"));
  const columns = [
    {
      field: "id",
    },
    {
      field: "name",
      headerName: "",
      flex: 1,
      renderCell: (params) => <CustomCell isBelowMd={isBelowMd} {...params} />,
    },
  ];
  return (
    <DataGridPro
      apiRef={apiRef}
      rows={useGridRows(seqs) || []}
      disableColumnResize
      columns={columns}
      disableRowSelectionOnClick
      disableColumnMenu
      disableColumnSelector
      initialState={{
        pagination: {
          paginationModel: { pageSize: 8, page: 0 },
        },
        columns: {
          columnVisibilityModel: {
            id: false,
          },
        },
      }}
      getRowClassName={(params) =>
        params.indexRelativeToCurrentPage % 2 === 0 ? "even" : "odd"
      }
      pagination
      pageSizeOptions={[8]}
      sx={{
        fontFamily: "poppins",
        border: 0,
        borderRadius: 0,
        [`& .${gridClasses.cell}`]: { display: "flex", alignItems: "center" },
        [`&.${gridClasses["root--densityCompact"]} .${gridClasses.cell}`]: {
          py: 1,
        },
        [`&.${gridClasses["root--densityStandard"]} .${gridClasses.cell}`]: {
          py: 1.5,
        },
        [`&.${gridClasses["root--densityComfortable"]} .${gridClasses.cell}`]: {
          py: 2,
        },
        [`& .${gridClasses.row}.even`]: {
          backgroundColor: "rgba(0,0,0,0.04)",
          "&:hover": {
            backgroundColor: "rgba(0,0,0,0.04)",
          },
        },
        [`& .${gridClasses.row}`]: {
          "&:hover": {
            backgroundColor: "rgba(0,0,0,0.00)",
          },
        },
      }}
    />
  );
}
function DownloadButton(props) {
  const { displayName, text } = props;
  const [anchorEl, setAnchorEl] = useState(null);

  const open = Boolean(anchorEl);
  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };
  return (
    <Box>
      <Button
        id="download-cons-button"
        variant="text"
        size="small"
        aria-controls={open ? "download-cons-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleOpenMenu}
        startIcon={<SaveAlt />}
        sx={{ textWrap: "nowrap" }}
      >
        Download File
      </Button>
      <Menu
        id="download-cons-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleCloseMenu}
        slotProps={{
          list: {
            "aria-labelledby": "download-cons-button",
          },
        }}
      >
        <MenuItem onClick={() => downloadFASTA(displayName, text)}>
          FASTA
        </MenuItem>

        <MenuItem onClick={() => downloadTextFile(displayName, text)}>
          Text
        </MenuItem>
      </Menu>
    </Box>
  );
}

function ViewSequenceModal(props) {
  const { open, onClose, sequence, name, isBelowMd } = props;
  const newArray = sequence ? Array.from(sequence) : [];
  return (
    <Dialog
      closeAfterTransition={false}
      open={open}
      onClose={onClose}
      aria-labelledby="dialog-title"
      maxWidth="md"
      fullScreen={isBelowMd}
    >
      <DialogTitle>
        <Stack
          direction={"row"}
          sx={{ justifyContent: "space-between", width: "100%" }}
        >
          <Typography variant="h6" id="dialog-title" sx={{ lineHeight: 2 }}>
            View Consensus Sequence
          </Typography>
          <IconButton aria-label="close" onClick={onClose}>
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>
      <DialogContent
        sx={{
          overflowY: "hidden",
        }}
      >
        <Stack>
          <Stack
            gap={1}
            direction={"row"}
            flexWrap={"wrap"}
            sx={{ justifyContent: "space-between" }}
          >
            <Typography variant="body1" fontWeight={500}>
              {name}
            </Typography>
            <Stack direction={"row"} spacing={1}>
              <Button
                size="small"
                startIcon={<ContentCopy />}
                onClick={(e) => {
                  writeClipboardText(sequence);
                  e.currentTarget.blur();
                }}
                sx={{
                  textWrap: "nowrap",
                }}
              >
                Copy to Clipboard
              </Button>
              <DownloadButton displayName={name} text={sequence} />
            </Stack>
          </Stack>
          <Box
            display="flex"
            flexWrap={"wrap"}
            overflow={"auto"}
            maxHeight={isBelowMd ? "80dvh" : "30dvh"}
          >
            {sequence
              ? newArray.map((element, idx) => (
                  <Typography
                    key={idx}
                    px={0.25}
                    fontFamily={'"Courier", monospace'}
                    color={
                      element === "A"
                        ? "green"
                        : element === "T"
                        ? "red"
                        : element === "C"
                        ? "blue"
                        : element === "G"
                        ? "black"
                        : "grey"
                    }
                  >
                    {element}
                  </Typography>
                ))
              : []}
          </Box>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
