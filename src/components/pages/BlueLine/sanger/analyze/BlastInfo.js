import { Stack } from "@mui/material";
import { InfoBody, InfoHeader, InfoSubheader, InfoTerm } from "components/pages/InfoDrawer";
import React, { Fragment } from "react";

export default function BlastInfo(){
    return(

    <Fragment>
        <Stack gap={2}>
            <InfoHeader>BLAST</InfoHeader>
            <InfoBody>
            BLAST (Basic Local Alignment Search Tool) is a search tool that is used to quickly compare sequence information and identify any close matches to your sequence in existing sequence databases.
            A BLAST search can also provide a means to add samples to your project for use in phylogenetic analysis with MUSCLE and PHYLIP.

            </InfoBody>
            <Stack gap={1}>

            
            <InfoSubheader>
                The Process
            </InfoSubheader>
            <InfoBody>
             To execute a BLAST search, your query sequences are sent to a server at NCBI in Bethesda, Maryland. 
             There, the BLAST algorithm will attempt to match the primer sequences to the millions of DNA sequences stored in its database.
            </InfoBody>
            </Stack>
            <Stack gap={1.5}>
                <InfoSubheader>Terminology</InfoSubheader>
                <InfoTerm term={'Bit score'}>
                A formula that takes into account gaps in the sequence; the higher the score, the better the alignment. 
                </InfoTerm>

                <InfoTerm term={'Expectation (e) value'}>
                The number of alignments with the query sequence that would be expected to occur by chance in the database. The lower the e value, the higher the probability that the hit is related to the query. For example, an e value of 0 means that a search with your sequence would be expected to turn up no matches by chance. Longer query sequences generally yield lower e values. An alignment is considered significant if it has an e value of less than 0.1.
                </InfoTerm>

                <InfoTerm term='Accession #'>
                    A unique identifier given to a sequence when it is submitted to a database such as GenBank.
                </InfoTerm>                
                <InfoTerm term='Mismatches'>
                     The number of mismatches over the length of the alignment gives a rough idea of how closely two sequences match.
                </InfoTerm>
                <InfoTerm term={'Alignment (aln.) length'}>
                    The length of the BLAST result sequence alignment.

                </InfoTerm>
                
            </Stack>

        </Stack>
    </Fragment>
    )

}