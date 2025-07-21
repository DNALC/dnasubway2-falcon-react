import { createSelector, EntityState } from "@reduxjs/toolkit";
import { api } from "./apiSlice.ts";
import { showSnackbar } from "./snackbarActions.js";
import { fetchBaseQuery } from "@reduxjs/toolkit/query";




export const apiBlueLine=api.injectEndpoints({
    
    endpoints:(builder)=>({
//Fetch ref data and sample sets 
        getRefs:builder.query({
        
            query: ()=>'reference_sets',
             providesTags:(result, error)=>[{type:'Reference'}],
         }),
         getSamples:builder.query({
             query: ()=>'sample_sets',
              providesTags:(result, error)=>[{type:'Sample'}],
          }),
          getNanoSamples:builder.query({
             query: ()=>'nanopore_sample_sets',
            providesTags:(result, error)=>[{type:'NanoSample'}],
          }),
// Sanger sequencing upload types 
   pasteFile:builder.mutation({
            query:(body)=>({
                url:"upload_fasta_content",
                method:'POST',
                body:body
            }),
            invalidatesTags:['Project']
          }),

        uploadFromCollection:builder.mutation({
            query:(body)=>({
                url:"duplicate_datafiles",
                method:'POST',
                body:body
            }),
            invalidatesTags:['Project']
          }),
          importDNALC:builder.mutation({
            query:(body)=>({
                url:'dnalc_import',
                method:'POST',
                body:body
            }),
            invalidatesTags:['Project']
          }),
              uploadBoldData: builder.mutation({
                query:(body)=>({
                    url:'upload_bold_data',
                    method:'POST',
                    body:body,

                }),
                invalidatesTags:['Project']
            }),
           uploadSangerFiles: builder.mutation({
                query:(body)=>({
                    url:'upload_sanger_files',
                    method:'POST',
                    body:body,

                }),
                invalidatesTags:['Project']
            }),
          
           uploadGenbankData: builder.mutation({
                query:(body)=>({
                    url:'upload_genbank_data',
                    method:'POST',
                    body:body,

                }),
                invalidatesTags:['Project']
            }),
// Nanopore upload types
           uploadNanoSampleSet: builder.mutation({
                query:(body)=>({
                    url:'upload_nanopore_sample_set',
                    method:'POST',
                    body:body,
                    

                }),
                invalidatesTags:['Project']
            }),
            uploadNanoFiles: builder.mutation({
                query:(body)=>({
                    url:'upload_nanopore_files',
                    method:'POST',
                    body:body,
                    

                }),
                invalidatesTags:['Project']
            }),
            uploadNanoDirectory: builder.mutation({
                query:(body)=>({
                    url:'upload_nanopore_directory',
                    method:'POST',
                    body:body,
                    

                }),
               
                invalidatesTags:['Project']
            }),
// Nanopore sequence options
            deleteNanoporeFile:builder.mutation({
                query:(body)=>({
                    url:'delete_nanopore_file',
                    method:'POST',
                    body:body
                }),
                   invalidatesTags:['Project']
            }),
            renameNanoporeFile:builder.mutation({
                query:(body)=>({
                    url:'rename_nanopore_file',
                    method:'POST',
                    body:body,
                }),
                async onQueryStarted({...body}, lifecycleApi) {
                    const getRenamePatchResults=lifecycleApi.dispatch(
                        api.util.updateQueryData('getProject', undefined, draft=>{
                           
                            const seq=draft.nanopore.find(seq=>seq.id===body.nanoporeSeqId)
                            if(seq){
                                seq.name=body.seqName
                            }
                        } )
                    )
                    try{
                      
                        await lifecycleApi.queryFulfilled
                    }catch(err){
                        getRenamePatchResults.undo()
                        lifecycleApi.dispatch(showSnackbar(`Failed: Sample sets and reference data cannot be renamed.`, 'error'))
                    // console.log(err.error.data.error)
                    }
                },
                invalidatesTags:['Project']
            }),
// Sanger sequence options
            toggleSequenceRepo:builder.mutation({
                query:({id, name, state})=>({
                    url:'toggle_sequence_repository',
                    method:'POST',
                    body:{'datafile_id':id},
                    

                }),
                async onQueryStarted({id, name, state}, lifecycleApi) {
                    const getRenamePatchResults=lifecycleApi.dispatch(
                        
                        api.util.updateQueryData('getProject', undefined, draft=>{
                           
                           let seq
                           if (draft.projectInfo.sequencingType==='sanger'){
                            seq=draft.sequences.find(seq=>seq.file_id===id)

                           }else{
                            seq=draft.nanopore.find(seq=>seq.nanopore_sequence_id===id)
                           }
                            if(seq){
                                seq.in_sequence_repository=!seq.in_sequence_repository
                            }
                        } )
                    )  
                   
                    try{
                      
                        await lifecycleApi.queryFulfilled
                        lifecycleApi.dispatch(showSnackbar(state?`${name} has been removed from your sequence collection.`:`${name} has been saved to your sequence collection.`, 'success'))
                    }catch(err){
                        getRenamePatchResults.undo()
                        lifecycleApi.dispatch(showSnackbar(`Failed: An error occured please try again.`, 'error'))
                    // console.log(err.error.data.error)
                    }
                },
                  invalidatesTags:['Project']
            }),

            deleteSangerFile:builder.mutation({
                query:(body)=>({
                    url:'delete_sanger_file',
                    method:'POST',
                    body:body
                }),
                   invalidatesTags:['Project']
            }),
            toggleSequenceReadType:builder.mutation({
                query:(body)=>({
                    url:'toggle_sequence_read_type',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:['Project']
            }),
            renameSangerFile:builder.mutation({
                query:(body)=>({
                    url:'rename_sanger_file',
                    method:'POST',
                    body:body,
                }),
                async onQueryStarted({...body}, lifecycleApi) {
                    const getRenamePatchResults=lifecycleApi.dispatch(
                        api.util.updateQueryData('getProject', undefined, draft=>{
                           
                            const seq=draft.sequences.find(seq=>seq.file_id===body.sangerSeqId)
                            if(seq){
                                seq.display_name=body.seqName
                            }
                        } )
                    )
                    try{
                      
                        await lifecycleApi.queryFulfilled
                    }catch(err){
                        getRenamePatchResults.undo()
                        lifecycleApi.dispatch(showSnackbar(`Failed: Sample sets and reference data cannot be renamed.`, 'error'))
                    // console.log(err.error.data.error)
                    }
                },
                 invalidatesTags:['Project']
            }),
// Sanger edit
    //ABI
            getAbiData: builder.query({
                query: (body) => ({
                    url: "abi_data",
                    method: 'POST',
                    body: body
                }),
            }),
            getAbiFile: builder.query<Blob, string>({
              query: (filePath) => ({
                url: filePath,
                responseHandler: (response) => response.blob(),
              }),
            }),
            getAzentaFileQuality: builder.query({
                query: ({ o, f }) => ({
                    url: "azenta_file_quality",
                    method: 'GET',
                    params: { o, f },
                }),
            }),
    // trim
            undoTrim:builder.mutation({
                query:(body)=>({
                    url:'undo_trim',
                    method:'POST',
                    body:body

                }),
                invalidatesTags:[{type:'Project'}]

            }),
            trimSequence:builder.mutation({
                query:(body)=>({
                    url:'trim_sequence',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]

            }),
            trimAll:builder.mutation({
                query:(body)=>({
                    url:'project_trim_sequences',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]

            }),
             suggestTrim:builder.mutation({
                query:(body)=>({
                    url:'suggest_trim',
                    method:'POST',
                    body:body
                }),

            }),
    // pair
            pairSequence:builder.mutation({
                query:(body)=>({
                    url:'consense_sequence',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]
                
            }),
            autoPairSequences:builder.mutation({
                query:(body)=>({
                    url:'auto_pair_sequences',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]
                
            }),
             undoPair:builder.mutation({
                query:(body)=>({
                    url:"undo_consensus",
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]

             }),
             phylipNJ:builder.mutation({
                query:(body)=>({
                    url:'phylip_nj_sequence',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]

             }),
             phylipML:builder.mutation({
                query:(body)=>({
                    url:'phylip_ml_sequence',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]

             }),
             uploadBlast:builder.mutation({
                query:(body)=>({
                    url:'upload_blast_results',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]

             }),
             blastSequence:builder.mutation({
                query:(body)=>({
                    url:'blast_sequence',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]

             }),
             runMuscle:builder.mutation({
                query:(body)=>({
                    url:'muscle_sequence',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]

             }),
             trimMuscle:builder.mutation({
                query:(body)=>({
                    url:'trim_muscle_alignment',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]

             }),
             undoMuscleTrim:builder.mutation({
                query:(body)=>({
                    url:'undo_muscle_trim',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]

             }),
// Nanopore Edit
              runFastp:builder.mutation({
                query:(body)=>({
                    url:'run_fastp',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}],
            

             }),
             runPorechop:builder.mutation({
                query:(body)=>({
                    url:'run_porechop',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]

             }),
             runMedaka:builder.mutation({
                query:(body)=>({
                    url:'run_medaka',
                    method:'POST',
                    body:body
                }),
                invalidatesTags:[{type:'Project'}]

             }),
           
         getFastpData:builder.query({
            query:(url)=>({
                url:url,
                method:'GET',
                
            })
         })
    
       
         
    })
 })


export const {
    useGetRefsQuery, 
    useGetNanoSamplesQuery, 
    useGetSamplesQuery, 
    useUploadNanoSampleSetMutation, 
    useRenameNanoporeFileMutation, 
    useUndoTrimMutation, 
    useTrimSequenceMutation, 
    usePairSequenceMutation,
    useAutoPairSequencesMutation,
    useUndoPairMutation,
    usePhylipMLMutation,
    usePhylipNJMutation,
    useUploadBlastMutation,
    useUploadNanoFilesMutation,
    useUploadNanoDirectoryMutation,
    useToggleSequenceRepoMutation,
    useImportDNALCMutation,
    useTrimMuscleMutation,
    useUndoMuscleTrimMutation,
    useBlastSequenceMutation,
    useRenameSangerFileMutation,
    useUploadGenbankDataMutation,
    useUploadBoldDataMutation,
    useUploadSangerFilesMutation,
    useRunFastpMutation,
    useRunMedakaMutation,
    useRunPorechopMutation,
    useDeleteSangerFileMutation,
    useToggleSequenceReadTypeMutation,
    useDeleteNanoporeFileMutation,
    useGetFastpDataQuery,
    useRunMuscleMutation,
    useTrimAllMutation,
    useSuggestTrimMutation,
    useGetAbiDataQuery,
    useLazyGetAbiFileQuery,
    useLazyGetAzentaFileQualityQuery,
    useUploadFromCollectionMutation,
    usePasteFileMutation,
    

}=apiBlueLine

