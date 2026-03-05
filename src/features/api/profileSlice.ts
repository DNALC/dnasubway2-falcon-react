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
        updateProfile:builder.mutation({
            query:(body)=>({
                url:'profile',
                method:'POST',
                body:body,
            }),
            invalidatesTags:[{type:'Profile'}]
        }),
        guestLogin:builder.mutation({
            query:()=>({
                url:'guest',
                method:'POST',
            }),
            invalidatesTags:[{type:'Profile'}]

        }),
        createAccount:builder.mutation({
            query:(body)=>({
                url:'register',
                method:'POST',
                body:body,
            }),
            invalidatesTags:[{type:'Profile'}]

        }),
        forgotPassword:builder.mutation({
            query:(body)=>({
                url:'forgot',
                method:'POST',
                body:body,
            }),
        }),
        sendFeedback: builder.mutation({
            query:(body)=>({
                url:'feedback',
                method:'POST',
                body:body,
            }),
        }),
            signIn:builder.mutation({
            query:(body)=>({
                url:'login',
                method:'POST',
                body:body,
            }),
            invalidatesTags:[{type:'Profile'}]

        })
    
    })
})

export const {
    useGetLogoutQuery,
    useGuestLoginMutation,
    useLogoutMutation,
    useUpdateProfileMutation,
    useCreateAccountMutation,
    useForgotPasswordMutation,
    useSendFeedbackMutation,
    useSignInMutation,

}=profileAPI
