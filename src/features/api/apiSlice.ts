import { BaseQueryFn, createApi, fetchBaseQuery, TypedUseQueryStateResult } from '@reduxjs/toolkit/query/react'
import { RootState } from '../../app/store'
import { getCookieValue } from 'helpers/utils'
import { createEntityAdapter, createSelector } from '@reduxjs/toolkit'

export interface Project{
    
    id:unknown
muscle_job:boolean
muscle_data:unknown
phylip_nj_job:boolean
phylip_nj_data:unknown
phylip_nj_data_id:unknown
phylip_nj_outgroup:string
phylip_ml_job:boolean
phylip_ml_data:unknown
phylip_ml_data_id:unknown
phylip_ml_outgroup:string
title:string
description:string
sequencing_type:string
project_type:string
created_date:string
username:string
uid:unknown
sequences:[]
nanopore_sequences:[]
}
export interface Original{
    success:string,
    project:Project
}
interface ProjectAdapter{
    id: string
    data: Original
}
const emptyProject: ProjectAdapter[]=[]
export interface DataFormat{
    id:unknown
    sequences:[]
    nanopore:[]
    user:{
        uid:unknown
        username:unknown

    }
    projectInfo:{
        title:string
        description:string
        createdDate:unknown
        projectType:string
        sequencingType:string
    }
    analysis:{
        muscleJob:boolean
        muscleData:unknown
        phylipNjJob:boolean
        phylipNjData:unknown
        phylipNjOutgroup:string
        phylipNjId:unknown
        phylipMlJob:boolean
        phylipMlData:unknown
        phylipMlOutgroup:string
        phylipMlId:unknown
    }
    project:Project
}

export type ProjectUpdate=Pick<Project,'id'|'title'|'description'|'sequences'|'nanopore_sequences'>
const csrf=getCookieValue('csrftoken')
const projectAdapter=createEntityAdapter<ProjectAdapter>()
const initialState=projectAdapter.getInitialState()



export const dynamicURL=()=>{
    let url=document.createElement('a');
    url.href=window.location.origin;
    if (window.location.port){
        if(url.port==='3003'){
            url.port='8003'
        }else{
            url.port='8000' 
        }
       
    } 
    url.pathname='/backend'
    console.log(url.href)
    return(url.href)
}


export const api = createApi({
    tagTypes:['Project', 'Profile', 'Sequences','UserProjects', 'Repo','Reference','Sample','NanoSample', 'UNAUTHORIZED', 'UNKNOWN'],
    reducerPath:'api',
    refetchOnMountOrArgChange:true,
    baseQuery:fetchBaseQuery({
        credentials:'include',
	    baseUrl:dynamicURL(),
      
        prepareHeaders:(headers)=>{
           const csrf=getCookieValue('csrftoken')
            headers.set('Authorization', `Basic c3JvYmluc286ZG5hbGM=`)
            headers.set('X-CSRFToken', csrf)
         
        return headers
    },
    }),
    endpoints: builder => ({
      
  
        getProfile:builder.query({
            query:()=>'profile',
            providesTags:(result, error) => [{ type: 'Profile'}],
        }),
        getUserProjects:builder.query({
            query:()=>'user_projects',
        
            providesTags:(result, error)=>[{type:'UserProjects'}],
        }),    


        getSequenceRepo:builder.query({
            
            query:(id)=>({
                url:'get_sequence_repository_datafiles',
                params:id
                
            }),
            transformResponse:(response, meta, arg)=>{
                return[...response.sequence_repository_datafiles]
                
                
            }
        }),
          getProject:builder.query<DataFormat, void>({
            query: ()=>'project_info'+window.location.search,
            providesTags: (result, error) => result ?[{ type: 'Project', id:result?.id}]: error?.status===401 ?['UNAUTHORIZED']:['UNKNOWN'],
            transformResponse: (response:Original, meta, arg)=>{
             return{   
                id:response.project.id,
                project:response.project,
                sequences:response.project.sequences,
                nanopore:response.project.nanopore_sequences,
                analysis:{
                    muscleJob:response.project.muscle_job,
                    muscleData:response.project.muscle_data,
                    phylipNjJob:response.project.phylip_nj_job,
                    phylipNjData:response.project.phylip_nj_data,
                    phylipNjId:response.project.phylip_nj_data_id,
                    phylipNjOutgroup:response.project.phylip_nj_outgroup,
                    phylipMlJob:response.project.phylip_ml_job,
                    phylipMlData:response.project.phylip_ml_data,
                    phylipMlId:response.project.phylip_ml_data_id,
                    phylipMlOutgroup:response.project.phylip_ml_outgroup
                },
                user:{
                    uid:response.project.uid,
                    username:response.project.username
                },
                projectInfo:{
                    title:response.project.title,
                    description:response.project.description,
                    createdDate:response.project.created_date,
                    projectType:response.project.project_type,
                    sequencingType:response.project.sequencing_type,
                }
            }
        }
        }),
      
        editProject: builder.mutation<Project, ProjectUpdate>({
            query: (body)=>({
                url:`/update_project`,
                method:'POST',
                body:body,
                

            }),
           
        }),
        uploadReferenceSet: builder.mutation<Project, ProjectUpdate>({
            query:(body)=>({
                url:'/upload_reference_sets',
                method:'POST',
                body:body,
               
                
            }),
            invalidatesTags:['Project']
        }),
        deleteProject:builder.mutation({
            query:(body)=>({
                url:'/remove_project',
                method:'POST',
                body:body
            }),
            invalidatesTags:[{type:'UserProjects'}]
        }),
        createProject:builder.mutation({
            query:(body)=>({
                url:'/project',
                method:'POST',
                body:body
            }),
            invalidatesTags:[{type:'UserProjects'}]
        }),
        duplicateFile:builder.mutation({
            query:(body)=>({
                url:'duplicate_datafiles',
                method:'POST',
                body:body
            }),
            invalidatesTags:[{type:'Project'}]
        }),
         resetPasswordInfo:builder.query({
              query:(params)=>({
                url:'token_user',
                params:params
                
            }),
        }),
        validateAccount:builder.query({
            query:(params)=>({
                url:'user_registered',
                params:params})

        }),
    }),
    
})


export const {
    useGetProjectQuery, 
    useGetProfileQuery, 
    useGetUserProjectsQuery, 
    useEditProjectMutation, 
    useUploadReferenceSetMutation, 
    useGetSequenceRepoQuery,
    useDeleteProjectMutation,
    useCreateProjectMutation,
    useDuplicateFileMutation,
    useResetPasswordInfoQuery,
    useValidateAccountQuery,
    useLazyValidateAccountQuery,
    
}=api;

export const selectProjectResult = api.endpoints.getProject.select()

//select all sequences
export const selectAllSequences=createSelector(
    selectProjectResult,
    projectResult=>projectResult?.data?.sequences
)
export const selectNano=createSelector(
    selectProjectResult,
    projectResult=>projectResult?.data?.nanopore
)
//select all sequences with a certain source 
export const selectSequencesBySource=createSelector(
    selectAllSequences,
    (state, source)=>source,
    (sequences, source)=>sequences.filter(sequence=>sequence.source===source)||[]
)

//select sequence by id 
export const selectSequenceById=createSelector(
    selectAllSequences,
    (state, id)=>id,
    (sequences, id)=>sequences?.filter(sequence=>sequence.file_id===id)
)

export const selectFromProject=createSelector(
    (id)=>api.endpoints.getProject.select(),
    id=>id
)

export const selectSeqType=createSelector(
    selectProjectResult,
    data=>data?.data?.projectInfo?.sequencingType
)
export const selectSequences=createSelector(
    (result)=>result?.data,
    (data)=>data?.sequences
  )

  export const selectNanoSeqs=createSelector(
    (result)=>result?.data,
    (data)=>data?.nanopore
  )

export const selectProjectInfo=createSelector(
     selectProjectResult,
    (result)=>result?.data,
    (data)=>data?.projectInfo
)

export const selectUserProjects=api.endpoints.getUserProjects.select();
export const selectUserProjectData=createSelector(
    selectUserProjects,
    result=>result?.data?.projects,
    
)


export const sequences=()=>api.endpoints.getProject.useQueryState()?.data?.sequences ||[]
export const selectUserId=()=>api.endpoints.getProfile.useQueryState()?.data?.id ||''
export const selectProjectId=()=>api.endpoints.getProject.useQueryState()?.data?.id ||''
export const selectSequencingType=()=>api.endpoints.getProject.useQueryState()?.data?.projectInfo.sequencingType ||''
export const selectNanoporeSeqs=()=>api.endpoints.getProject.useQueryState()?.data?.nanopore||[]
export const ProjectSeqs=()=>useGetProjectQuery(undefined,{
    selectFromResult:result=>({
      ...result,
      sequences:selectSequences(result)
  
    })
  }
  )

 
  export const ProjectInfo=()=>useGetProjectQuery(undefined,{
    selectFromResult:result=>({
    //   ...result,
      projectInfo:selectProjectInfo(result)
  
    })
  }
  )
