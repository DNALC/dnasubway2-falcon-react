import { getCSRF } from "components/pages/FetchData";
import { client } from "../../api/client.ts";
import { createAppAsyncThunk } from "../../app/withTypes.ts";
import { createSlice } from "@reduxjs/toolkit";


export const fetchRef=createAppAsyncThunk('ref/fetchRef', async () =>{
    const csrf=await getCSRF(); 
    const response= await client.get('/backend/reference_sets',
        {
            headers:{
                "X-CSRFToken": csrf,
                'Authorization': `Basic c3JvYmluc286ZG5hbGM=`
            },
            credentials:'include',

            

        }
     )
     return response.data
},

)

const initialState={
    results:[],
    status:'idle',
    error:null
}

const refSlice=createSlice({
    name:'refSets',
    initialState,
    reducers:{

    },
    extraReducers(builder) {
        builder
        .addCase(fetchRef.pending, (state, action)=>{
            state.status='pending'
        })
        .addCase(fetchRef.fulfilled, (state, action)=>{
            state.status = 'succeeded'
            state.results = action.payload
        })
        .addCase(fetchRef.rejected, (state, action)=>{
            state.status='failed'
            state.error=action.error.message ?? 'Unknown Error'
        })
    },
})
