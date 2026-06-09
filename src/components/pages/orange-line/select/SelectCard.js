import React from "react";
import { selectIsProjectOwner } from "features/api/apiSlice.ts";
import NanoImport from "../../BlueLine/nanopore/nano-select/NanoImport";

export default function SelectCard() {
  const isProjectOwner = selectIsProjectOwner();
  return isProjectOwner && <NanoImport />;
}
