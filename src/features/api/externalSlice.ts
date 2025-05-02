import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const googleApi=createApi({
    reducerPath:'googleApi',
    baseQuery:fetchBaseQuery({
        baseUrl:'https://customsearch.googleapis.com/v1',
        mode:'no-cors',
        prepareHeaders:(headers, {getState})=>{
        
           
            const apiKey=process.env.REACT_APP_GOOGLE_CSE_API_KEY;
            return headers;
         },
    }),
  
    endpoints:(builder)=>({
        getSearch: builder.query({
            query:(query)=>({
              url:'/',
              params:{
                key: 'AIzaSyAPBaSI8KMJog1cue5RJlk6__VuuA3n2EU',
                cx: '018435877264904384749:ir52msyfye4',
                q:query,
                safe:'high',
                searchType:'image',
                num:10,
                start:1,
              }  
                
            })
        })
    })
})

export const {useGetSearchQuery}=googleApi