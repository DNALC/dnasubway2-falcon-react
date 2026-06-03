//import { createSelector, EntityState } from "@reduxjs/toolkit";
import { api } from "./apiSlice.ts";
//import { showSnackbar } from "./snackbarActions.js";
//import { fetchBaseQuery } from "@reduxjs/toolkit/query";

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
    uploadCyverseMetabarcoding: builder.mutation({
      query: (body) => ({
        url: "upload_cyverse_metabarcoding",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    uploadCyverseMetadata: builder.mutation({
      query: (body) => ({
        url: "upload_cyverse_metadata",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    uploadMetadata: builder.mutation({
      query: (formData: FormData) => ({
        url: "upload_metadata",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Project"],
    }),
    saveMetadata: builder.mutation({
      query: (body) => ({
        url: "save_metadata",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    createMetadata: builder.mutation({
      query: (body) => ({
        url: "create_metadata",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    deleteMetabarcoding: builder.mutation({
      query: (body) => ({
        url: "delete_metabarcoding",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    renameMetabarcoding: builder.mutation({
      query: (body) => ({
        url: "rename_metabarcoding",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    deleteMetadata: builder.mutation({
      query: (body) => ({
        url: "delete_metadata",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    renameMetadata: builder.mutation({
      query: (body) => ({
        url: "rename_metadata",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    validateMetadata: builder.mutation({
      query: (body) => ({
        url: "validate_metadata",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    demux: builder.mutation({
      query: (body) => ({
        url: "demux",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    dada2: builder.mutation({
      query: (body) => ({
        url: "dada2",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    pronameImport: builder.mutation({
      query: (body) => ({
        url: "proname_import",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    pronameFilter: builder.mutation({
      query: (body) => ({
        url: "proname_filter",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    pronameRefine: builder.mutation({
      query: (body) => ({
        url: "proname_refine",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    pronameTaxonomy: builder.mutation({
      query: (body) => ({
        url: "proname_taxonomy",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    rarefaction: builder.mutation({
      query: (body) => ({
        url: "rarefaction",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    coremetrics: builder.mutation({
      query: (body) => ({
        url: "coremetrics",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    ancom: builder.mutation({
      query: (body) => ({
        url: "ancom",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    stopJob: builder.mutation({
      query: (body) => ({
        url: "stop_job",
        method: "POST",
        body: body,
      }),
    }),
    setJobPrimary: builder.mutation({
      query: (body) => ({
        url: "set_job_primary",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    setJobName: builder.mutation({
      query: (body) => ({
        url: "set_job_name",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    getMetadataContent: builder.query({
      query: (id) => ({
        url: "metadata_content",
        method: "GET",
	params: { id },
      }),
      transformResponse: (response) => ({
        header_data: response.header ?? [],
        load_data: response.rows ?? [],
        types: response.q2_types ?? [],
      }),
    }),
    getUbiomeClassifiers: builder.query({
      query: (id) => ({
        url: "ub_classifiers",
        method: "GET",
      }),
      transformResponse: (response) => response.classifiers ?? [],
    }),
    jobInfo: builder.query({
      query: (jid) => ({
        url: "job_info",
        method: "GET",
	params: { jid },
      }),
      transformResponse: (response) => response.job_details ?? {},
    }),
  }),
});

export const {
  useUploadMetabarcodingMutation,
  useUploadCyverseMetabarcodingMutation,
  useUploadCyverseMetadataMutation,
  useUploadMetadataMutation,
  useDeleteMetabarcodingMutation,
  useRenameMetabarcodingMutation,
  useDeleteMetadataMutation,
  useRenameMetadataMutation,
  useCreateMetadataMutation,
  useValidateMetadataMutation,
  useDemuxMutation,
  useDada2Mutation,
  usePronameImportMutation,
  usePronameFilterMutation,
  usePronameRefineMutation,
  usePronameTaxonomyMutation,
  useRarefactionMutation,
  useCoremetricsMutation,
  useAncomMutation,
  useSetJobPrimaryMutation,
  useSetJobNameMutation,
  useStopJobMutation,
  useSaveMetadataMutation,
  useGetMetadataContentQuery,
  useGetUbiomeClassifiersQuery,
  useJobInfoQuery,
} = apiPurpleLine;
