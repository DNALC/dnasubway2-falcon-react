import { createSelector, EntityState } from "@reduxjs/toolkit";
import { api } from "./apiSlice.ts";



export const apiBlueLine=api.injectEndpoints({
    
    endpoints:(builder)=>({
        
        getRefs:builder.query({
        
            query: ()=>'reference_sets'
         }),
         getSamples:builder.query({
             query: ()=>'sample_sets'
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
            renameNanoporeFile:builder.mutation({
                query:(body)=>({
                    url:'rename_nanopore_file',
                    method:'POST',
                    body:body,
                    

                }),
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

}=apiBlueLine

