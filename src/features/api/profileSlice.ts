import { api } from "./apiSlice.ts";


export const profileAPI=api.injectEndpoints({
    endpoints:(builder)=>({
        getLogout:builder.query({
            query:()=>'logout',
            
        }),
        logout:builder.mutation({
            query:()=>({
                url:'logout',
                method:'POST'
            }),
            invalidatesTags:[{type:'Profile'}]

        }),
        guestLogin:builder.mutation({
            query:()=>({
                url:'guest',
                method:'POST',
            }),
            invalidatesTags:[{type:'Profile'}]

        })
    
    })
})

export const {
    useGetLogoutQuery,
    useGuestLoginMutation,
    useLogoutMutation,

}=profileAPI