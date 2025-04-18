import { AutoStories } from "@mui/icons-material";
import { IconButton, Stack, Typography } from "@mui/material";
import { InfoBody, InfoHeader, InfoSubheader } from "components/pages/InfoDrawer";
import React, { Fragment } from "react";

export function PhylipInfo(){
    return(
        <Fragment>
            <Stack sx={{gap:2}}>
                <InfoHeader>PHYLIP & Phylogenetic Trees</InfoHeader>
               <InfoBody>
                A phylogenetic tree is a graphical representation of relationships among taxonomic groups. 
                These phylogenetic trees are created by analyzing the similarities and differences among DNA sequences.
                Tree-building algorithms like PHYLIP (Phylogeny Inference Package) attempt to reconstruct  the order in which sequence mutations accumulated as different lineages diverged from a common ancestor.   
                </InfoBody>
                <Stack gap={1}>

               
                <InfoSubheader>
                    Maximum-Likelihood (ML)
                </InfoSubheader>
                <InfoBody>
                 The maximum-likelihood algorithm evaluates possible trees and determines which is most likely to have been produced by the observed data. Because it fits mutations to a tree, the maximum-likelihood method produces the most parsimonious tree—one that accounts for the data with the shortest branch lengths.

                </InfoBody>
                </Stack>
                <Stack gap={1}>
                <InfoSubheader>
                    Neighbor-Joining (NJ)
                </InfoSubheader>
                <InfoBody>

                The neighbor-joining algorithm builds a tree from the bottom up by comparing the evolutionary distance between pairs of DNA sequences. Sequences with best-matching sequences are linked as “neighbors” that share common nodes in the tree. Because the branch distances are produced in a pairwise manner, neighbor-joining does not optimize branch length and tree parsimony. 

                </InfoBody> 
                </Stack>
                
            </Stack>
        </Fragment>
    )
}