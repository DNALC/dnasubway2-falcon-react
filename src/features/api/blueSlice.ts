import { createSelector, EntityState } from "@reduxjs/toolkit";
import { api } from "./apiSlice.ts";
import { showSnackbar } from "./snackbarActions.js";
import { fetchBaseQuery } from "@reduxjs/toolkit/query";



export const apiBlueLine=api.injectEndpoints({
    
    endpoints:(builder)=>({
        
        getRefs:builder.query({
        
            query: ()=>'reference_sets'
         }),
         getSamples:builder.query({
             query: ()=>'sample_sets'
          }),
          importDNALC:builder.mutation({
            query:(body)=>({
                url:'dnalc_import',
                method:'POST',
                body:body
            }),
            invalidatesTags:['Project']
          }),
          getNanoSamples:builder.query({
             query: ()=>'nanopore_sample_sets'
          }),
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
            renameNanoporeFile:builder.mutation({
                query:(body)=>({
                    url:'rename_nanopore_file',
                    method:'POST',
                    body:body,
                    

                }),
                async onQueryStarted({...body}, lifecycleApi) {
                    const getRenamePatchResults=lifecycleApi.dispatch(
                        api.util.updateQueryData('getProject', undefined, draft=>{
                           
                            const seq=draft.nanopore.find(seq=>seq.nanopore_sequence_id===body.nanoporeSeqId)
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
            }),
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
            }),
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
            pairSequence:builder.mutation({
                query:(body)=>({
                    url:'consense_sequence',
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
                })

             }),
             phylipML:builder.mutation({
                query:(body)=>({
                    url:'phylip_ml_sequence',
                    method:'POST',
                    body:body
                })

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
             trimMuscle:builder.mutation({
                query:(body)=>({
                    url:'trim_muscle_alignment',
                    method:'POST',
                    body:body
                })

             }),
             undoMuscleTrim:builder.mutation({
                query:(body)=>({
                    url:'undo_muscle_trim',
                    method:'POST',
                    body:body
                })

             }),
    
       
         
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
    
   
    

}=apiBlueLine

