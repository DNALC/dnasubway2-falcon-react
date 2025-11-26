import * as React from "react";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import {
  DataGridPro,
  GridColDef,
  GridApi,
  GridRowsProp,
  GridRowId,
  GridColumnMenu,
  GridColumnMenuProps,
  GridColumnMenuItemProps,
  GridColumnHeaderParams,
  GridRowSelectionModel,
  useGridApiContext,
} from "@mui/x-data-grid-pro";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import {
  ArrowDownward,
  ArrowDropDown,
  ArrowUpward,
  Delete,
  Edit,
  Add,
  AddBox,
  Category,
  Numbers,
} from "@mui/icons-material";
import "./EditableTable.css"; // optional if you prefer external CSS
import { showSnackbar } from "features/api/snackbarActions";
import { useAppDispatch } from "app/hooks.ts";
import { selectProjectId, selectIsProjectOwner } from "features/api/apiSlice.ts";
import { useGetMetadataContentQuery, useSaveMetadataMutation } from "features/api/purpleSlice.ts";

const reservedNames = [
  "id",
  "sampleid",
  "sample id",
  "sample-id",
  "featureid",
  "feature id",
  "feature-id",
];

const exactReservedNames = [
  "#SampleID",
  "#Sample ID",
  "#OTUID",
  "#OTU ID",
  "sample_name",
];

function descriptionValid(value: string | undefined | null) {
  return !!value;
}
function sampleNameValid(
  value: string | undefined | null,
  allSampleNames?: string[]
) {
  // https://use.qiime2.org/en/latest/references/metadata.html#identifier-recommendations
  const regexp = /^[a-zA-Z0-9-.]+$/;
  if (value) {
    value = value.trim();
  }
  if (
    !value ||
    value.length > 36 ||
    reservedNames.some((r) => r.toLowerCase() === value.toLowerCase()) ||
    exactReservedNames.some((r) => r === value) ||
    value.search(regexp) === -1 ||
    value.startsWith("#")
  ) {
    return false;
  }
  if (allSampleNames) {
    const normalized = value.toLowerCase();
    const duplicates = allSampleNames.filter(
      (v) => v && v.trim().toLowerCase() === normalized
    );
    if (duplicates.length > 1) {
      return false;
    }
  }
  return true;
}

function numberValid(str: string | undefined | null) {
  if (typeof str !== "string") return false;

  if (str.trim() === "") return true;

  // Step 1: Check valid numeric format (with optional sign, decimal, and E-notation)
  const validFormat = /^[+-]?\d*\.?\d+(?:[eE][+-]?\d+)?$/;
  if (!validFormat.test(str)) return false;

  // Step 2: Convert scientific notation to decimal string safely
  const num = Number(str);
  if (!Number.isFinite(num)) return false;

  // Step 4: Count digits (excluding sign and decimal)
  const digitsOnly = str.replace(/[^0-9]/g, "");
  if (digitsOnly.length > 15) return false;

  return true;
}

function validHeaders(headers: string[]) {
  const errors: string[] = [];
  const seen = new Set();

  headers.forEach((h, i) => {
    const name = h?.trim() || "";
    const lower = name.toLowerCase();

    if (!name) {
      errors.push(`Column ${i + 1}: header cannot be empty.`);
    } else if (i > 0 && exactReservedNames.includes(name)) {
      errors.push(`Column ${i + 1}: "${h}" is a reserved name.`);
    } else if (i > 0 && reservedNames.includes(lower)) {
      errors.push(`Column ${i + 1}: "${h}" is a reserved name.`);
    } else if (seen.has(lower)) {
      errors.push(`Column ${i + 1}: duplicate header "${h}".`);
    } else {
      seen.add(lower);
    }
  });

  return errors;
}

function allAreValidNumbers(arr: Array<string>) {
  return arr.every((str) => {
    return numberValid(str);
  });
}

function allAreEmpty(arr: Array<string>) {
  return arr.every((str) => {
    if (str.trim() === "") return true;
    return false;
  });
}

export default function MetadataEdit({ metadataId, metadataHasActiveDada2Job }) {
  const pid = selectProjectId() || "";
  const isProjectOwner = selectIsProjectOwner();
  const [saveMetadata] = useSaveMetadataMutation();
  const { data, error, isLoading } = useGetMetadataContentQuery(metadataId, { skip: !metadataId });
  const { header_data, load_data } = data || { header_data: [], load_data: [] };

  const [headers, setHeaders] = React.useState<string[]>([]);
  const [fields, setFields] = React.useState<string[]>([]);
  const [rows, setRows] = React.useState<GridRowsProp>([]);
  const [columnTypes, setColumnTypes] = React.useState<("categorical" | "numeric")[]>([]);
  const [initialColumnTypes, setInitialColumnTypes] = React.useState<("categorical" | "numeric")[]>([]);

  React.useEffect(() => {
    const { header_data, load_data, types } = data || { header_data: [], load_data: [], types: [] };
    const newFields = header_data.map((_, i) => `col${i}`);
    const newRows = load_data.map((r, idx) => {
      const obj: Record<string, any> = { id: idx + 1 };
      newFields.forEach((f, i) => (obj[f] = r[i] ?? ""));
      return obj;
    });
    const headersToRemove = new Set(["BarcodeSequence", "LinkerPrimerSequence"]);
    const filteredHeaders: string[] = [];
    const filteredFields: string[] = [];
    const filteredColumnTypes: ("categorical" | "numeric")[] = [];
    const originalIndices: number[] = [];
    if (types) {
        setInitialColumnTypes(types);
    }
    header_data.forEach((header, i) => {
      if (!headersToRemove.has(header)) {
        filteredHeaders.push(header);
        filteredFields.push(`col${filteredFields.length}`);
        if (i === 0) {
            filteredColumnTypes.push("categorical");
        } else {
            filteredColumnTypes.push(types?.[i - 1] ?? "categorical");
        }
        originalIndices.push(i);
      }
    });

    const filteredRows = newRows.map((row) => {
      const newRow: Record<string, any> = { id: row.id };
      filteredFields.forEach((field, i) => {
        const origIndex = originalIndices[i];
        newRow[field] = row[`col${origIndex}`] ?? "";
      });
      return newRow;
    });
    setHeaders(filteredHeaders);
    setFields(filteredFields);
    setColumnTypes(filteredColumnTypes);
    setRows(filteredRows);
  }, [data]);

  // derived DataGrid columns: rebuild whenever headers/fields/columnTypes change
  const [columns, setColumns] = React.useState<GridColDef[]>([]);
  React.useEffect(() => {
    setColumns(
      headers.map((headerName, i) => ({
        field: fields[i],
        headerName,
        width: 150,
        editable: isProjectOwner,
        renderHeader: (params) => (
          <span
            style={{
              fontWeight: "bold",
              backgroundColor:
                i === 0 ? "" : columnTypes[i] === "numeric" ? "pink" : "cyan",
              padding: "4px 8px",
              borderRadius: "4px",
            }}
          >
            {params.colDef.headerName}
          </span>
        ),
      }))
    );
  }, [headers, fields, columnTypes]);

  const [numToAdd, setNumToAdd] = React.useState(1);

  const [invalidCells, setInvalidCells] = React.useState<Set<string>>(
    new Set()
  );

  const [rowSelectionModel, setRowSelectionModel] =
    React.useState<GridRowSelectionModel>({
      type: 'include', // or 'exclude'
      ids: new Set<GridRowId>(['row1', 'row2']),
    });

  /*function formatTable(text: string) {
    const rows = text.split("\n").map((r) => r.split("\t"));

    // calculate max width for each column
    const colWidths: number[] = [];
    rows.forEach((row) =>
      row.forEach((cell, i) => {
        const len = cell?.length || 0;
        colWidths[i] = Math.max(colWidths[i] || 0, len);
      })
    );

    // pad each cell to column width
    const paddedRows = rows.map(
      (row) =>
        row
          .map((cell, i) => {
            const val = cell || "";
            return val.padEnd(colWidths[i], " ");
          })
          .join("  ") // double space between columns
    );

    return paddedRows.join("\n");
  }*/

  const dispatch = useAppDispatch();

  const handleSave = async () => {
    const newInvalids = new Set<string>();
    const sampleIdIndex = headers.findIndex((h) => exactReservedNames.includes(h) || reservedNames.includes(h.toLowerCase()));
    const descriptionIndex = headers.findIndex((h) => h === "Description");
    const allSampleNames = rows.map((r) =>
      String(r[fields[sampleIdIndex]] ?? "")
    );
    rows.forEach((row) => {
      fields.forEach((field, colIndex) => {
        //const header = headers[colIndex];
        const value = String(row[field] ?? "");

        // Validate based on column type or header name
        if (colIndex === sampleIdIndex) {
          if (!sampleNameValid(value, allSampleNames)) {
            newInvalids.add(`${row.id}-${field}`);
          }
        } else if (colIndex === descriptionIndex) {
          if (!descriptionValid(value)) newInvalids.add(`${row.id}-${field}`);
        } else if (columnTypes[colIndex] === "numeric") {
          if (!numberValid(value)) newInvalids.add(`${row.id}-${field}`);
        }
      });
    });

    setInvalidCells(newInvalids);

    const headerErrors = validHeaders(headers);
    if (sampleIdIndex !== 0) {
      dispatch(showSnackbar("Invalid ID column name or ID not first column.", "error"));
    } else if (headerErrors.length > 0) {
      dispatch(showSnackbar(headerErrors, "error"));
    } else if (newInvalids.size === 0) {
      const modifiedColumnTypes: string[] = [...columnTypes];
      modifiedColumnTypes[0] = "#q2:types";
      const cells = rows
        .map((row) => Object.values(row).slice(1).join("\t"))
        .join("\n");

      const output = [
        headers.join("\t"),
        modifiedColumnTypes.join("\t"),
        cells,
      ].join("\n");
      //console.log(output);
      const resp = await saveMetadata({ file_contents: output, metadata_id: metadataId, pid: pid });
      if (resp?.error) {
          dispatch(showSnackbar(resp?.error?.data?.error || "Failed to save metadata file.", "error"));
      } else {
          dispatch(showSnackbar(metadataHasActiveDada2Job ? "Metadata Duplicated (select from drop-down)" : "Metadata File Saved.", "success"));
      }
    } else {
      dispatch(showSnackbar("Fix highlighted cells before submitting.", "error"));
    }
  };

  // infer column types from the current rows/fields (not from load_data constant)
  React.useEffect(() => {
    if (initialColumnTypes.length === 0) {
      // build array of arrays for each column
      const transposed = fields.map((field) =>
        rows.map((row) => String((row as any)[field] ?? ""))
      );

      const inferredTypes = transposed.map((colValues) => {
        if (allAreEmpty(colValues)) return "categorical";
        if (allAreValidNumbers(colValues)) return "numeric";
        return "categorical";
      });

      setColumnTypes(inferredTypes);
    } else {
      setColumnTypes(["categorical"].concat(initialColumnTypes));
    }
  }, [rows, fields]);

  const [anchorEls, setAnchorEls] = React.useState<
    Record<string, HTMLElement | null>
  >({});

  const handleClick = (
    id: string | number,
    event: React.MouseEvent<HTMLElement>
  ) => {
    setAnchorEls((prev) => ({ ...prev, [id]: event.currentTarget }));
  };

  const handleClose = (id: string | number) => {
    setAnchorEls((prev) => ({ ...prev, [id]: null }));
  };

  const columnsWithActions: GridColDef[] = React.useMemo(() => {
    const actionsCol: GridColDef = {
      field: "actions",
      headerName: "",
      width: 60,
      editable: false,
      disableColumnMenu: true,
      renderCell: (params) => {
        const rowIndex = rows.findIndex((r) => r.id === params.id);
        const anchorEl = anchorEls[params.id];
        const open = Boolean(anchorEl);
        const isMultiple =
          rowSelectionModel.ids.size > 1 && rowSelectionModel.ids.has(params.id);
        const isAllSelected = rowSelectionModel.ids.size === rows.length;

        const handleAction = (action: "above" | "below" | "remove" | "removeMultiple") => {
          if (action === "remove") handleRemoveRow(rowIndex);
          else if (action === "removeMultiple") {
            const idsToRemove = Array.from(rowSelectionModel.ids);
            handleRemoveMultipleRows(idsToRemove);
          } else {
            handleAddRow(rowIndex, action);
          }
          handleClose(params.id);
        };
        if (!isProjectOwner) return;

        return (
          <>
            <IconButton
              size="small"
              onClick={(e) => handleClick(params.id, e)}
              sx={{ padding: 0.3 }}
            >
              <ArrowDropDown fontSize="small" />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={() => handleClose(params.id)}
              anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
              transformOrigin={{ vertical: "top", horizontal: "left" }}
            >
            {!isMultiple && (
              <>
              <MenuItem
                dense
                disabled={rows.length >= 96}
                onClick={() => handleAction("above")}
              >
                <ListItemIcon>
                  <ArrowUpward />
                </ListItemIcon>
                <ListItemText>Add Row Above</ListItemText>
              </MenuItem>
              <MenuItem
                disabled={rows.length >= 96}
                dense
                onClick={() => handleAction("below")}
              >
                <ListItemIcon>
                  <ArrowDownward />
                </ListItemIcon>
                <ListItemText>Add Row Below</ListItemText>
              </MenuItem>
              <MenuItem
                dense
                onClick={() => handleAction("remove")}
                disabled={rows.length <= 1}
              >
                <ListItemIcon>
                  <Delete />
                </ListItemIcon>
                <ListItemText>Remove Row</ListItemText>
              </MenuItem>
              </>
            )}
            {isMultiple && (
              <MenuItem
                dense
                onClick={() => handleAction("removeMultiple")}
                disabled={isAllSelected}
              >
                <ListItemIcon>
                  <Delete />
                </ListItemIcon>
                <ListItemText>
                  {isAllSelected ? "Cannot Remove All Rows" : "Remove Rows"}
                </ListItemText>
              </MenuItem>
            )}
            </Menu>
          </>
        );
      },
    };

    const baseCols: GridColDef[] = headers.map((headerName, i) => ({
      field: fields[i],
      headerName,
      width: 150,
      editable: isProjectOwner,
      renderHeader: (params) => (
        <span
          style={{
            fontWeight: "bold",
            backgroundColor:
              i === 0 ? "" : columnTypes[i] === "numeric" ? "pink" : "cyan",
            padding: "4px 8px",
            borderRadius: "4px",
          }}
        >
          {params.colDef.headerName}
        </span>
      ),
    }));

    return [actionsCol, ...baseCols];
  }, [headers, fields, columnTypes, rows, anchorEls]);

  const [renameDialog, setRenameDialog] = React.useState({
    open: false,
    index: -1,
    newName: "",
    error: "",
  });

  // handle adding a column at index (left or right)
  const handleAddColumn = (index: number, side: "left" | "right") => {
    const insertAt = side === "left" ? index : index + 1;

    // 1) compute new fields
    let newFields = [...fields];

    // insert new field
    const newField = `col${insertAt}`;
    newFields.splice(insertAt, 0, newField);

    // increment all later fields
    newFields = newFields.map((f, i) => {
      const match = f.match(/^col(\d+)$/);
      if (match) {
        const num = parseInt(match[1], 10);
        return i <= insertAt ? f : `col${num + 1}`;
      }
      return f;
    });

    // 2) update fields
    setFields(newFields);

    // 3) update rows according to new fields
    setRows((prevRows) =>
      prevRows.map((row) => {
        const newRow: Record<string, any> = { id: row.id };
        newFields.forEach((field, i) => {
          if (i === insertAt) {
            newRow[field] = ""; // new field
          } else if (i > insertAt) {
            const oldField = `col${i - 1}`;
            newRow[field] = row[oldField] ?? "";
          } else {
            newRow[field] = row[field] ?? "";
          }
        });
        return newRow;
      })
    );

    // 4) update headers
    setHeaders((prev) => {
      const copy = [...prev];
      copy.splice(insertAt, 0, String.fromCharCode(65 + insertAt));
      return copy;
    });

    // 5) update column types
    setColumnTypes((prev) => {
      const copy = [...prev];
      copy.splice(insertAt, 0, "categorical");
      return copy;
    });
    setInitialColumnTypes([]);
  };

  const handleRemoveColumn = (index: number) => {
    // protect first column and optionally last column
    if (index === 0 || index >= fields.length) return;

    const fieldToRemove = fields[index];

    // 1) remove header
    setHeaders((prev) => prev.filter((_, i) => i !== index));

    // 2) remove column type
    setColumnTypes((prev) => prev.filter((_, i) => i !== index));

    // 3) update fields: remove the target field, then decrement later fields
    setFields((prevFields) => {
      const newFields = prevFields
        .filter((_, i) => i !== index)
        .map((f, i) => {
          const match = f.match(/^col(\d+)$/);
          if (match) {
            let num = parseInt(match[1], 10);
            // decrement numbers for fields that were after the removed one
            if (num > index) num -= 1;
            return `col${num}`;
          }
          return f;
        });
      return newFields;
    });

    // 4) update rows: remove the deleted field, shift later field values
    setRows((prevRows) =>
      prevRows.map((row) => {
        const newRow: Record<string, any> = { id: row.id };
        fields.forEach((field, i) => {
          if (i === index) return; // skip removed field

          // compute the new field name after shifting
          let newFieldName = field;
          const match = field.match(/^col(\d+)$/);
          if (match) {
            let num = parseInt(match[1], 10);
            if (num > index) num -= 1;
            newFieldName = `col${num}`;
          }

          newRow[newFieldName] = row[field];
        });
        return newRow;
      })
    );
    setInitialColumnTypes([]);
  };
  const handleAddRow = (index: number, position: "above" | "below") => {
    setRows((prev) => {
      const newRowId = Date.now();
      const insertAt = position === "above" ? index : index + 1;
      const newRow = fields.reduce(
        (acc, f, i) => {
          if (i === 0 || i === fields.length - 1) {
            acc[f] = `S${String(insertAt + 1).padStart(2, "0")}`;
          } else {
            acc[f] = "";
          }
          return acc;
        },
        { id: newRowId } as Record<string, any>
      );
      const copy = [...prev];
      copy.splice(insertAt, 0, newRow);
      return copy;
    });
    setInitialColumnTypes([]);
  };

  const handleProcessRowUpdate = (newRow: any, oldRow: any) => {
    const updatedRows = rows.map((r) =>
      r.id === newRow.id ? { ...r, ...newRow } : r
    );

    // Update state immediately
    setRows(updatedRows);

    // Identify which field changed
    const changedField = Object.keys(newRow).find(
      (key) => newRow[key] !== (oldRow ? oldRow[key] : undefined)
    );

    if (changedField) {
      const sampleIdIndex = headers.findIndex((h) => h === "#SampleID");
      const descriptionIndex = headers.findIndex((h) => h === "Description");
      const allSampleNames = updatedRows.map((r) =>
        String(r[fields[sampleIdIndex]] ?? "").trim()
      );

      setInvalidCells((prev) => {
        const next = new Set(prev);

        if (changedField === fields[sampleIdIndex]) {
          // Revalidate all sample IDs
          updatedRows.forEach((row) => {
            const value = String(row[fields[sampleIdIndex]] ?? "").trim();
            const key = `${row.id}-${fields[sampleIdIndex]}`;
            const valid = sampleNameValid(value, allSampleNames);
            if (valid) next.delete(key);
            else next.add(key);
          });
        } else {
          // Validate only the changed field
          const newValue = newRow[changedField];
          const key = `${newRow.id}-${changedField}`;
          let isValid = true;
          if (changedField === fields[descriptionIndex]) {
            isValid = descriptionValid(newValue);
          } else if (columnTypes[headers.indexOf(changedField)] === "numeric") {
            isValid = numberValid(newValue);
          }

          if (isValid) next.delete(key);
          else next.add(key);
        }

        return next;
      });
    }
    setInitialColumnTypes([]);

    return newRow;
  };

  const handleAddMultipleRows = (count: number) => {
    if (count <= 0) return;

    setRows((prev) => {
      const startingIndex = prev.length;
      const newRows = Array.from({ length: count }, (_, i) => {
        const rowNumber = startingIndex + i + 1;
        const newRow: Record<string, any> = {
          id: Date.now() + Math.random(), // ensure unique ID
        };
        fields.forEach((f, idx) => {
          newRow[f] =
            idx === 0 || idx === fields.length - 1
              ? `S${String(rowNumber).padStart(2, "0")}`
              : "";
        });
        return newRow;
      });
      return [...prev, ...newRows];
    });
    setInitialColumnTypes([]);
  };

  const handleRemoveRow = (index: number) => {
    setRows((prev) => {
      if (prev.length <= 1) return prev; // cannot remove if only 1 row
      const copy = [...prev];
      copy.splice(index, 1);
      return copy;
    });
    setInitialColumnTypes([]);
  };

  const handleRemoveMultipleRows = (ids: (string | number)[]) => {
    setRows((prev) => prev.filter((r) => !ids.includes(r.id)));
    setInitialColumnTypes([]);
  };

  const handleRenameColumn = (index: number) => {
    if (index === 0 || index === columns.length - 1) return;
    setRenameDialog({
      open: true,
      index,
      newName: columns[index].headerName || "",
      error: "",
    });
  };

  const handleRenameSubmit = () => {
    const { index, newName } = renameDialog;
    const trimmed = newName.trim();

    // exclude current column from uniqueness check
    const existing = headers.filter((_, i) => i !== index);

    if (!trimmed)
      return setRenameDialog({ ...renameDialog, error: "Cannot be empty" });

    if (/\s/.test(trimmed))
      return setRenameDialog({
        ...renameDialog,
        error: "Cannot contain whitespace",
      });

    if (trimmed.length > 32)
      return setRenameDialog({
        ...renameDialog,
        error: "Maximum 32 characters",
      });

    if (existing.some((item) => item.toLowerCase() === trimmed.toLowerCase()))
      return setRenameDialog({ ...renameDialog, error: "Must be unique" });

    if (reservedNames.some((r) => r.toLowerCase() === trimmed.toLowerCase()))
      return setRenameDialog({ ...renameDialog, error: "Reserved name" });

    if (exactReservedNames.some((r) => r === trimmed))
      return setRenameDialog({ ...renameDialog, error: "Reserved name" });

    // Update headers (source of truth)
    setHeaders((prev) => {
      const copy = [...prev];
      copy[index] = trimmed;
      return copy;
    });

    // Also update columns for immediate render
    setColumns((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], headerName: trimmed };
      return copy;
    });

    setRenameDialog({ open: false, index: -1, newName: "", error: "" });
  };

  const handleSetType = (index: number, type: "categorical" | "numeric") => {
    const newTypes = [...columnTypes];
    newTypes[index] = type;
    setColumnTypes(newTypes);
  };

  function CustomUserItem(
    props: GridColumnMenuItemProps & {
      myCustomHandler: (colIndex: number) => void;
      myCustomValue: string;
      myIcon: React.ReactNode;
      showRightmost?: boolean;
      showLeftmost?: boolean;
      hideType?: "categorical" | "numeric";
    }
  ) {
    const {
      myCustomHandler,
      myCustomValue,
      myIcon,
      showLeftmost,
      showRightmost,
      hideType,
      colDef,
    } = props;
    const apiRef = useGridApiContext();
    // Get the index of the current column
    const allColumns = apiRef.current.getAllColumns();
    const colIndex = allColumns.findIndex((c) => c.field === colDef.field);
    // Get all row values for this column
    const rows = apiRef.current.getRowModels();
    const colValues: string[] = Array.from(rows.values()).map((row) =>
      String(row[colDef.field] ?? "")
    );

    // Check if all values are valid numbers
    const isValidNumbers = allAreValidNumbers(colValues);
    return (
      <MenuItem
        onClick={(event) => {
          event.stopPropagation();
          myCustomHandler(colIndex);
          apiRef.current.hideColumnMenu();
        }}
        dense
        disabled={
          (colIndex - 1 === 0 && !showLeftmost) ||
          (colIndex === allColumns.length - 1 && !showRightmost) ||
          (hideType === "numeric" && !isValidNumbers) ||
          hideType === columnTypes[colIndex - 1]
        }
      >
        <ListItemIcon>{myIcon}</ListItemIcon>
        <ListItemText>{myCustomValue}</ListItemText>
      </MenuItem>
    );
  }

  function CustomColumnMenu(props: GridColumnMenuProps) {
    return (
      <GridColumnMenu
        {...props}
        slots={{
          // Add new item
          removeColumn: CustomUserItem,
          insertLeft: CustomUserItem,
          insertRight: CustomUserItem,
          renameColumn: CustomUserItem,
          setCategorical: CustomUserItem,
          setNumerical: CustomUserItem,
        }}
        slotProps={{
          removeColumn: {
            displayOrder: 15,
            myCustomValue: "Remove Column",
            myIcon: <Delete />,
            myCustomHandler: (colIndex: number) =>
              handleRemoveColumn(colIndex - 1),
          },
          insertLeft: {
            displayOrder: 16,
            myCustomValue: "Insert Column Left",
            myIcon: <Add />,
            myCustomHandler: (colIndex: number) =>
              handleAddColumn(colIndex - 1, "left"),
            showRightmost: true,
          },
          insertRight: {
            displayOrder: 17,
            myCustomValue: "Insert Column Right",
            myIcon: <AddBox />,
            myCustomHandler: (colIndex: number) =>
              handleAddColumn(colIndex - 1, "right"),
            showLeftmost: true,
          },
          renameColumn: {
            displayOrder: 18,
            myCustomValue: "Rename header",
            myIcon: <Edit />,
            myCustomHandler: (colIndex: number) =>
              handleRenameColumn(colIndex - 1),
          },
          setCategorical: {
            displayOrder: 19,
            myCustomValue: "Set as categorical",
            myIcon: <Category />,
            myCustomHandler: (colIndex: number) =>
              handleSetType(colIndex - 1, "categorical"),
            hideType: "categorical",
          },
          setNumerical: {
            displayOrder: 20,
            myCustomValue: "Set as numeric",
            myIcon: <Numbers />,
            myCustomHandler: (colIndex: number) =>
              handleSetType(colIndex - 1, "numeric"),
            hideType: "numeric",
          },
        }}
      />
    );
  }
  const apiRef = React.useRef<GridApi>(null);

  const handleColumnHeaderContextMenu = (
    params: GridColumnHeaderParams,
    event: React.MouseEvent
  ) => {
    event.preventDefault(); // Prevent the default browser menu
    if (!isProjectOwner) return;

    if (apiRef.current) {
      apiRef.current.showColumnMenu(params.field);
    }
  };

  if (isLoading) {
    return (
      <Box display="flex" alignItems="center" justifyContent="center" py={2}>
        <CircularProgress size={24} />
        <Typography variant="body1" ml={1}>
          Loading...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Typography variant="body1" color="error" py={2}>
        {error?.data?.error || "Error loading metadata"}
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        overflowX: "auto",
        "@media (max-width:600px)": { fontSize: "0.8rem" },
      }}
    >
      {isProjectOwner && <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          mb: 1,
          pt: 2,
        }}
      >
        {/* Left side */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <TextField
            type="number"
            label="Samples to add"
            size="small"
            value={numToAdd}
            onChange={(e) => {
              let val = Number(e.target.value);
              const maxVal = Math.max(0, 96 - rows.length);
              if (val > maxVal) val = maxVal;
              if (val && val < 0) val = 0;
              setNumToAdd(val);
            }}
            sx={{ width: 150 }}
            inputMode="numeric" // mobile-friendly numeric keyboard
          />
          <Button
            variant="contained"
            onClick={() => handleAddMultipleRows(numToAdd)}
            disabled={numToAdd <= 0 || rows.length >= 96}
          >
            Add
          </Button>
        </Box>

        {/* Right side */}
        <Button variant="contained" color="success" onClick={handleSave}>
          {metadataHasActiveDada2Job ? 'Duplicate' : 'Save'}
        </Button>
      </Box>}
      {false && (
        <Box
          component="pre"
          sx={{
            backgroundColor: "background.paper",
            padding: 2,
            borderRadius: 1,
            overflowX: "auto",
            fontFamily: "monospace",
          }}
        >
          {formatTable(metadataSubmit)}
        </Box>
      )}{" "}
      <DataGridPro
        rowSelectionModel={rowSelectionModel}
        onRowSelectionModelChange={(newSelection) => {
          setRowSelectionModel(newSelection);
        }}
        //onColumnHeaderClick={handleColumnHeaderContextMenu}
        onColumnHeaderContextMenu={handleColumnHeaderContextMenu}
        apiRef={apiRef}
        columns={columnsWithActions}
        rows={rows}
        //disableRowSelectionOnClick
        disableColumnSorting
        disableColumnFilter
        disableColumnSelector
        disableColumnPinning
        density="compact"
        slotProps={{
          row: {
            onContextMenu: (event: React.MouseEvent<HTMLElement>) => {
              event.preventDefault();

              // Find clicked row id
              const rowEl = (event.target as HTMLElement).closest("[data-id]");
              if (!rowEl) {
                  setAnchorEls({});
                  return;
              }
              const id = Number(rowEl.dataset.id);
              const isMultiple = rowSelectionModel.ids.size > 1;
              const isAllSelected = rowSelectionModel.ids.size === rows.length;
              // Toggle context menu: if open for this row, close it
              const anchorEl = anchorEls[id];
              const isOpen = Boolean(anchorEl);

              // Check if multiple rows selected and the clicked one is in selection
              if (rowSelectionModel.ids.size > 1 && !rowSelectionModel.ids.has(id)) {
                return;
              }
              if (isOpen) {
                handleClose(id);
              } else {
                handleClick(id, event);
              }
            },
            style: { cursor: rowSelectionModel.ids.size > 0 ? 'context-menu' : 'auto' },
          },
        }}
        hideFooter
        disableColumnMenu={!isProjectOwner}
        slots={{ columnMenu: CustomColumnMenu }}
        processRowUpdate={handleProcessRowUpdate}
        getCellClassName={(params) => {
          const key = `${params.id}-${params.field}`;
          return invalidCells.has(key) ? "cell-error" : "";
        }}
      />
      <Dialog
        open={renameDialog.open}
        onClose={() => setRenameDialog({ ...renameDialog, open: false })}
      >
        <DialogTitle>Rename Column</DialogTitle>
        <DialogContent sx={{ paddingTop: "10px !important" }}>
          <TextField
            fullWidth
            label="Column Name"
            value={renameDialog.newName}
            onChange={(e) =>
              setRenameDialog({
                ...renameDialog,
                newName: e.target.value,
                error: "",
              })
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault(); // prevent form submission or newline
                handleRenameSubmit();
              }
            }}
            error={!!renameDialog.error}
            helperText={renameDialog.error}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setRenameDialog({ ...renameDialog, open: false })}
          >
            Cancel
          </Button>
          <Button variant="contained" onClick={handleRenameSubmit}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
