import { createSelector, EntityState } from "@reduxjs/toolkit";
import { api } from "./apiSlice.ts";
import { showSnackbar } from "./snackbarActions.js";
import { fetchBaseQuery } from "@reduxjs/toolkit/query";

export const apiPurpleLine = api.injectEndpoints({
  endpoints: (builder) => ({
    // Metabarcoding file upload
    uploadMetabarcoding: builder.mutation({
      query: (formData: FormData) => ({
        url: "upload_metabarcoding",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Project"],
    }),
  }),
});

export const {
  useUploadMetabarcodingMutation,
} = apiPurpleLine;
