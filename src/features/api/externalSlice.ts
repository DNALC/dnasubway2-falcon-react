import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const externalApi=createApi({
    reducerPath:'externalApi',
    baseQuery:fetchBaseQuery({
        baseUrl:'https://www.googleapis.com/customsearch/v1',
       
    }),
    endpoints:(builder)=>({
        getSearch: builder.query({
            query:(query)=>({
              url:`?q=${encodeURIComponent(query)}&key=AIzaSyAPBaSI8KMJog1cue5RJlk6__VuuA3n2EU&cx=018435877264904384749:ir52msyfye4&searchType=image&num=10&safe=high`   
            })
        }),
      getWiki:builder.query({
          query:(query)=>({
            url:`https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(query)}&prop=extracts&format=json&exintro=&explaintext=&redirects=true&origin=*`
          })
      }),
       getEOL:builder.query({
          query:(query)=>({
            url:`https://eol.org/api/search/1.0.json?q=${encodeURIComponent(query)}&page=1&per_page=10`
          })
      }),
    })
})



export const {
  useGetSearchQuery,
  useGetWikiQuery,
  useGetEOLQuery,
}=externalApi;




