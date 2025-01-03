import React from "react";
import { Card } from "react-bootstrap";
import { postData, fixup } from "../components/FetchData.tsx";
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";

export default function NanoEditContainer({selectedData}){
    console.log(selectedData)
    return(
    <Card>
        <Card.Body>

  {selectedData && selectedData.fastp_result &&
    <iframe width='100%' title='fastp-iframe'src={fixup(selectedData.fastp_result.html_file)}></iframe>
  }
        </Card.Body>
    </Card>
    );
}
