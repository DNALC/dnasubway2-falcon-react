import React from "react";

//Not used

export function NanoToolbarPoreChop({ projectData, selected }) {
  const selectedId =
    selected && selected.length === 1 ? selected[0] : undefined;
  const allSelectedRun =
    selected && selected.length > 0
      ? selected.every((id) => {
          const selection = projectData?.project?.nanopore_sequences.find(
            (itm) => itm.nanopore_sequence_id === id
          );
          return selection?.porechop_run ?? false;
        })
      : false;
  const allSelectedDone =
    selected && selected.length > 0
      ? selected.every((id) => {
          const selection = projectData?.project?.nanopore_sequences.find(
            (itm) => itm.nanopore_sequence_id === id
          );
          return selection?.porechop_result ?? false;
        })
      : false;
  const allHaveFastp =
    selected && selected.length > 0
      ? selected.every((id) => {
          const selection = projectData?.project?.nanopore_sequences.find(
            (itm) => itm.nanopore_sequence_id === id
          );
          return selection?.fastp_result ?? false;
        })
      : false;
}
