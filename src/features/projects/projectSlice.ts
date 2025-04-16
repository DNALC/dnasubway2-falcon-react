import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit"
import { client } from "../../api/client.ts"
import { getData } from "components/pages/FetchData"
import { api, Project, Original } from "../api/apiSlice.ts"


type ProjectUpdate=Pick<Project, 'title' | 'sequences'>
type NewProject = Pick<Project, 'title' | 'uid' | 'id' | 'project_type' | 'sequencing_type'>

interface ProjectState {
    projects:Project[],
    status: 'idle' | 'pending' | 'succeeded' | 'rejected'
    error: string | null

}

export const fetchProjects=createAsyncThunk('projects/fetchProjects',
    async ()=>{
        const response= await client.get<Project[]>('/backend/profile')
        return response.data
    },
    
)


const initialState:ProjectState ={
    projects:[],
    status:'idle',
    error:null
}

const projectsSlice=createSlice({
    name:'projects',
    initialState,
    reducers:{
        projectUpdated(state, action: PayloadAction<ProjectUpdate>){
            
        }
    }
})

