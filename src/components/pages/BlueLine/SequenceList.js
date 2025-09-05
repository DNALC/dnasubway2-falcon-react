import {
  ArrowForward,
  ArrowForwardIos,
  Edit,
  Info,
  InfoOutlined,
  KeyboardArrowRight,
  Remove,
} from "@mui/icons-material";
import {
  Box,
  Button,
  FormControlLabel,
  IconButton,
  Paper,
  Slide,
  Switch,
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import Flex from "components/common/Flex";
import React from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import { sequences } from "features/api/apiSlice.ts";

export default function SequenceList() {
  const seqs = sequences() || [];
  const [checked, setChecked] = React.useState(false);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const view = (
    <Box>
      <h5>Sequence Info</h5>
    </Box>
  );
  const map = seqs?.map((seq, i) => (
    <TableRow className="flex-fill">
      <TableCell align="left">
        {seq}
        <IconButton className=" justify-content-end" aria-label="info">
          <InfoOutlined />
        </IconButton>
      </TableCell>
      <TableCell align="right">
        <IconButton className=" justify-content-end" aria-label="edit">
          <Edit></Edit>
        </IconButton>
        <IconButton className=" justify-content-end" aria-label="delete">
          <DeleteIcon></DeleteIcon>
        </IconButton>
      </TableCell>
    </TableRow>
  ));
  return (
    <Flex direction="column">
      <Flex>
        <h5>Project Sequences</h5>
      </Flex>
      <TableContainer component={Box}>
        <Table size="small">
          <TableHead>{map}</TableHead>
        </Table>
      </TableContainer>
    </Flex>
  );
}
