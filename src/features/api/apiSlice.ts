import {
  //BaseQueryFn,
  createApi,
  fetchBaseQuery,
  //TypedUseQueryStateResult,
} from "@reduxjs/toolkit/query/react";
//import { RootState } from "../../app/store";
import { getCookieValue } from "helpers/utils";
import { createSelector } from "@reduxjs/toolkit";

export interface Project {
  id: unknown;
  muscle_job: boolean;
  muscle_data: unknown;
  phylip_nj_job: boolean;
  phylip_nj_data: unknown;
  phylip_nj_data_id: unknown;
  phylip_nj_outgroup: string;
  phylip_ml_job: boolean;
  phylip_ml_data: unknown;
  phylip_ml_data_id: unknown;
  phylip_ml_outgroup: string;
  title: string;
  description: string;
  sequencing_type: string;
  project_type: string;
  read_type: string;
  annotation_type: string;
  created_date: string;
  username: string;
  uid: unknown;
  sequences: [];
  nanopore_sequences: [];
  metabarcoding: {};
  metadata: {};
}
export interface Original {
  success: string;
  project: Project;
}
/*interface ProjectAdapter {
  id: string;
  data: Original;
}*/
//const emptyProject: ProjectAdapter[] = [];
export interface DataFormat {
  id: unknown;
  sequences: [];
  nanopore: [];
  user: {
    uid: unknown;
    username: unknown;
  };
  projectInfo: {
    title: string;
    description: string;
    createdDate: unknown;
    projectType: string;
    sequencingType: string;
    readType: string;
    annotationType: string;
  };
  analysis: {
    muscleJob: boolean;
    muscleData: unknown;
    phylipNjJob: boolean;
    phylipNjData: unknown;
    phylipNjOutgroup: string;
    phylipNjId: unknown;
    phylipMlJob: boolean;
    phylipMlData: unknown;
    phylipMlOutgroup: string;
    phylipMlId: unknown;
  };
  project: Project;
}

export type ProjectUpdate = Pick<
  Project,
  "id" | "title" | "description" | "sequences" | "nanopore_sequences" | "metabarcoding" | "metadata"
>;
//const csrf = getCookieValue("csrftoken");
//const projectAdapter = createEntityAdapter<ProjectAdapter>();
//const initialState = projectAdapter.getInitialState();

export const dynamicURL = () => {
  let url = document.createElement("a");
  url.href = window.location.origin;
  if (window.location.port) {
    if (url.port === "3003") {
      url.port = "8003";
    } else {
      url.port = "8000";
    }
  }
  url.pathname = "/backend";
  console.log(url.href);
  return url.href;
};

export const api = createApi({
  tagTypes: [
    "Project",
    "Profile",
    "Sequences",
    "UserProjects",
    "PublicProjects",
    "Repo",
    "UserNanoporeSequences",
    "Reference",
    "Sample",
    "NanoSample",
    "BasecallJobs",
    "BasecallOutputs",
    "UNAUTHORIZED",
    "UNKNOWN",
  ],
  reducerPath: "api",
  refetchOnMountOrArgChange: true,
  baseQuery: fetchBaseQuery({
    credentials: "include",
    baseUrl: dynamicURL(),

    prepareHeaders: (headers) => {
      const csrf = getCookieValue("csrftoken");
      headers.set("Authorization", `Basic c3JvYmluc286ZG5hbGM=`);
      headers.set("X-CSRFToken", csrf);

      return headers;
    },
  }),
  endpoints: (builder) => ({
    getProfile: builder.query({
      query: () => "profile",
      providesTags: (result, error) => [{ type: "Profile" }],
    }),
    getUserProjects: builder.query({
      query: () => "user_projects",

      providesTags: (result, error) => [{ type: "UserProjects" }],
    }),
    getPublicProjects: builder.query({
      query: () => "public_projects",

      providesTags: (result, error) => [{ type: "PublicProjects" }],
    }),

    getSequenceRepo: builder.query({
      query: (id) => ({
        url: "get_sequence_repository_datafiles",
        params: id,
      }),
      transformResponse: (response, meta, arg) => {
        return [...response.sequence_repository_datafiles];
      },
      providesTags: (result, error) => [{ type: "Repo" }],
    }),

    getRepo: builder.query({
      query: (id) => ({
        url: "repository",
        params: id,
      }),
      providesTags: (result, error) => [{ type: "Repo" }],
    }),
    getPublicDatafiles: builder.query({
      query: (id) => ({
        url: "get_public_datafiles",
        params: id,
      }),
      transformResponse: (response, meta, arg) => {
        return [...response.public_datafiles];
      },
      providesTags: (result, error) => [{ type: "Repo" }],
    }),
    getUserId: builder.mutation({
      query: (params) => ({
        url: "user_id",
        params: params,
      }),
    }),
    getUserNanoporeSeqs: builder.query({
      query: (id) => ({
        url: "user_nanopore_sequences",
      }),
      transformResponse: (response, meta, arg) => {
        return response.saved;
      },
      providesTags: (result, error) => [{ type: "NanoporeSequences" }],
    }),
    getProject: builder.query<DataFormat, void>({
      query: () => "project_info" + window.location.search,
      providesTags: (result, error) =>
        result
          ? [{ type: "Project", id: result?.id }]
          : error?.status === 401
          ? ["UNAUTHORIZED"]
          : ["UNKNOWN"],
      transformResponse: (response: Original, meta, arg) => {
        return {
          id: response.project.id,
          project: response.project,
          sequences: response.project.sequences,
          nanopore: response.project.nanopore_sequences,
          metabarcoding: response.project.metabarcoding,
          metadata: response.project.metadata,
          demux: response.project.demux,
          dada2: response.project.dada2,
          rarefaction: response.project.rarefaction,
          coremetrics: response.project.coremetrics,
          ancom: response.project.ancom,
          pronameImport: response.project.proname_import,
          pronameFilter: response.project.proname_filter,
          pronameRefine: response.project.proname_refine,
          used_coremetrics_metadata: response.project.used_coremetrics_metadata,
          analysis: {
            muscleJob: response.project.muscle_job,
            muscleData: response.project.muscle_data,
            phylipNjJob: response.project.phylip_nj_job,
            phylipNjData: response.project.phylip_nj_data,
            phylipNjId: response.project.phylip_nj_data_id,
            phylipNjOutgroup: response.project.phylip_nj_outgroup,
            phylipMlJob: response.project.phylip_ml_job,
            phylipMlData: response.project.phylip_ml_data,
            phylipMlId: response.project.phylip_ml_data_id,
            phylipMlOutgroup: response.project.phylip_ml_outgroup,
          },
          user: {
            uid: response.project.uid,
            username: response.project.username,
          },
          projectInfo: {
            title: response.project.title,
            description: response.project.description,
            createdDate: response.project.created_date,
            projectType: response.project.project_type,
            sequencingType: response.project.sequencing_type,
            readType: response.project.read_type,
            annotationType: response.project.annotation_type,
          },
        };
      },
    }),

    editProject: builder.mutation<Project, ProjectUpdate>({
      query: (body) => ({
        url: `/update_project`,
        method: "POST",
        body: body,
      }),
    }),
    toggleProjectShare: builder.mutation<Project, ProjectUpdate>({
      query: (body) => ({
        url: `/toggle_project_share_status`,
        method: "POST",
        body: body,
      }),
    }),
    toggleDataFileShare: builder.mutation<Project, ProjectUpdate>({
      query: (body) => ({
        url: `/toggle_visibility`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Sequences" }, { type: "Repo" }],
    }),
    createDatafolder: builder.mutation<Project, ProjectUpdate>({
      query: (body) => ({
        url: `/create_datafolder`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Repo" }],
    }),
    renameDatafolder: builder.mutation<Project, ProjectUpdate>({
      query: (body) => ({
        url: `/rename_datafolder`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Repo" }],
    }),
    deleteDatafolder: builder.mutation<Project, ProjectUpdate>({
      query: (body) => ({
        url: `/delete_datafolder`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Repo" }],
    }),
    addSangerToFolder: builder.mutation<Project, ProjectUpdate>({
      query: (body) => ({
        url: `/add_sanger_to_folder`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Repo" }],
    }),
    removeSangerFromFolder: builder.mutation<Project, ProjectUpdate>({
      query: (body) => ({
        url: `/remove_sanger_from_folder`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Repo" }],
    }),
    addNanoporeToFolder: builder.mutation<Project, ProjectUpdate>({
      query: (body) => ({
        url: `/add_nanopore_to_folder`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Repo" }],
    }),
    removeNanoporeFromFolder: builder.mutation<Project, ProjectUpdate>({
      query: (body) => ({
        url: `/remove_nanopore_from_folder`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Repo" }],
    }),
    uploadReferenceSet: builder.mutation<Project, ProjectUpdate>({
      query: (body) => ({
        url: "/upload_reference_sets",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    removeReferenceSet: builder.mutation<Project, ProjectUpdate>({
      query: (body) => ({
        url: "/remove_reference_sets",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Project"],
    }),
    deleteProject: builder.mutation({
      query: (body) => ({
        url: "/remove_project",
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "UserProjects" }],
    }),
    exportGenbank: builder.mutation({
      query: (body) => ({
        url: "/export_genbank",
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Sequences" }],
    }),
    createProject: builder.mutation({
      query: (body) => ({
        url: "/project",
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "UserProjects" }],
    }),
    duplicateFile: builder.mutation({
      query: (body) => ({
        url: "duplicate_datafiles",
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Project" }],
    }),
    //gets user information by the reset password token
    resetPasswordInfo: builder.query({
      query: (params) => ({
        url: "token_user",
        params: params,
      }),
    }),
    //code, password, verify
    resetPassword: builder.mutation({
      query: (body) => ({
        url: "reset",
        method: "POST",
        body: body,
      }),
    }),
    validateAccount: builder.query({
      query: (params) => ({
        url: "user_registered",
        params: params,
      }),
    }),
    verifyEmail: builder.mutation({
      query: (body) => ({
        url: "verify_email",
        method: "POST",
        body: body,
      }),
    }),
    requestEnhanced: builder.mutation({
      query: (body) => ({
        url: "request_enhanced_permission",
        method: "POST",
        body: body,
      }),
    }),
    // Basecalling

    //upload pod5 file
    uploadPod5: builder.mutation({
      query: (formData: FormData) => ({
        url: "upload_pod5",
        method: "POST",
        body: formData,
      }),
    }),

    //executing basecalling
    basecall: builder.mutation({
      query: (body) => ({
        url: "basecall",
        method: "POST",
        body: body,
      }),
    }),

    //getting basecalling jobs
    basecallingJobs: builder.query({
      query: () => "basecall_jobs",
      providesTags: (result, error) => [{ type: "BasecallJobs" }],
      transformResponse: (response, meta, arg) => {
        return [...response.basecalling_jobs];
      },
    }),
    //getting basecalling output nanopore sequences
    basecallOutputs: builder.query({
      query: () => ({
        url: "user_nanopore_sequences",
      }),
      providesTags: (result, error) => [{ type: "BasecallOutputs" }],
      transformResponse: (response, meta, arg) => {
        return [response.nanopore_sequences];
      },
    }),

    //uploading basecalling output files to project
    uploadBasecallOutput: builder.mutation({
      query: (body) => ({
        url: "upload_user_nanopore_file",
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Project" }],
    }),

    // Admin
    adminRequestList: builder.query({
      query: () => ({
        url: "list_enhanced_permission_requests",
      }),
    }),
    latestJobs: builder.query({
      query: () => ({
        url: "latest_jobs" + window.location.search,
      }),
    }),
    adminUpdatePermission: builder.mutation({
      query: (body) => ({
        url: "update_enhanced_permission",
        method: "POST",
        body: body,
      }),
    }),
    getSearch: builder.mutation({
      query: (body) => ({
        url: "google_image_search",
        method: "POST",
        body: body,
      }),
    }),
  }),
});

export const {
  useGetProjectQuery,
  useGetProfileQuery,
  useGetUserProjectsQuery,
  useGetPublicProjectsQuery,
  useEditProjectMutation,
  useToggleProjectShareMutation,
  useToggleDataFileShareMutation,
  useCreateDatafolderMutation,
  useRenameDatafolderMutation,
  useDeleteDatafolderMutation,
  useAddSangerToFolderMutation,
  useRemoveSangerFromFolderMutation,
  useAddNanoporeToFolderMutation,
  useRemoveNanoporeFromFolderMutation,
  useUploadReferenceSetMutation,
  useRemoveReferenceSetMutation,
  useGetRepoQuery,
  useGetSequenceRepoQuery,
  useGetPublicDatafilesQuery,
  useGetUserIdMutation,
  useGetUserNanoporeSeqsQuery,
  useDeleteProjectMutation,
  useCreateProjectMutation,
  useExportGenbankMutation,
  useDuplicateFileMutation,
  useResetPasswordInfoQuery,
  useValidateAccountQuery,
  useLazyValidateAccountQuery,
  useVerifyEmailMutation,
  useRequestEnhancedMutation,
  useBasecallMutation,
  useUploadPod5Mutation,
  useAdminRequestListQuery,
  useLatestJobsQuery,
  useAdminUpdatePermissionMutation,
  useBasecallOutputsQuery,
  useBasecallingJobsQuery,
  useUploadBasecallOutputMutation,
  useResetPasswordMutation,
  useGetSearchMutation,
} = api;

export const selectProjectResult = api.endpoints.getProject.select();

//select all sequences
export const selectAllSequences = createSelector(
  selectProjectResult,
  (projectResult) => projectResult?.data?.sequences
);
export const selectNano = createSelector(
  selectProjectResult,
  (projectResult) => projectResult?.data?.nanopore
);
export const selectMetabarcoding = createSelector(
  selectProjectResult,
  (projectResult) => projectResult?.data?.metabarcoding
);
export const selectMetadata = createSelector(
  selectProjectResult,
  (projectResult) => projectResult?.data?.metadata
);
//select all sequences with a certain source
export const selectSequencesBySource = createSelector(
  selectAllSequences,
  (state, source) => source,
  (sequences, source) =>
    sequences.filter((sequence) => sequence.source === source) || []
);

//select sequence by id
export const selectSequenceById = createSelector(
  selectAllSequences,
  (state, id) => id,
  (sequences, id) => sequences?.filter((sequence) => sequence.file_id === id)
);

export const selectFromProject = createSelector(
  (id) => api.endpoints.getProject.select(),
  (id) => id
);

export const selectSeqType = createSelector(
  selectProjectResult,
  (data) => data?.data?.projectInfo?.sequencingType
);
/*export const selectRead = createSelector(
  selectProjectResult,
  (data) => data?.data?.projectInfo?.readType
);*/
export const selectSequences = createSelector(
  (result) => result?.data,
  (data) => data?.sequences
);

export const selectNanoSeqs = createSelector(
  (result) => result?.data,
  (data) => data?.nanopore
);

export const selectProjectInfo = createSelector(
  selectProjectResult,
  (result) => result?.data,
  (data) => data?.projectInfo
);

export const selectUserProjects = api.endpoints.getUserProjects.select();
export const selectUserProjectData = createSelector(
  selectUserProjects,
  (result) => result?.data?.projects ?? []
);
export const selectPublicProjects = api.endpoints.getPublicProjects.select();
export const selectPublicProjectData = createSelector(
  selectPublicProjects,
  (result) => result?.data?.projects ?? []
);

export const sequences = () =>
  api.endpoints.getProject.useQueryState()?.data?.sequences || [];
export const selectUserId = () =>
  api.endpoints.getProfile.useQueryState()?.data?.id || "";
export const selectProjectId = () =>
  api.endpoints.getProject.useQueryState()?.data?.id || "";
export const selectIsProjectOwner = () => {
  const userId = api.endpoints.getProfile.useQueryState()?.data?.id;
  const projectUserId = api.endpoints.getProject.useQueryState()?.data?.user?.uid;

  return userId && projectUserId ? userId === projectUserId : false;
};
export const selectSequencingType = () =>
  api.endpoints.getProject.useQueryState()?.data?.projectInfo.sequencingType ||
  "";
export const selectReadType = () =>
  api.endpoints.getProject.useQueryState()?.data?.projectInfo.readType ||
  "";
export const selectAnnotationType = () =>
  api.endpoints.getProject.useQueryState()?.data?.projectInfo.annotationType ||
  "";
export const selectProjectType = () =>
  api.endpoints.getProject.useQueryState()?.data?.projectInfo.projectType ||
  "";
export const selectNanoporeSeqs = () =>
  api.endpoints.getProject.useQueryState()?.data?.nanopore || [];
export const ProjectSeqs = () =>
  useGetProjectQuery(undefined, {
    selectFromResult: (result) => ({
      ...result,
      sequences: selectSequences(result),
    }),
  });

export const ProjectInfo = () =>
  useGetProjectQuery(undefined, {
    selectFromResult: (result) => ({
      //   ...result,
      projectInfo: selectProjectInfo(result),
    }),
  });
