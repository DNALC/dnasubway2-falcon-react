import { createSlice } from "@reduxjs/toolkit"
import { createAppAsyncThunk } from "../../app/withTypes.ts"

import { getData } from "components/pages/FetchData"
import { RootState } from "../../app/store.ts"
import { selectCurrentUsername } from "features/api/authSlice.js"


interface User{
    id:string
    name:string
}
export const fetchUsers=createAppAsyncThunk('users/fetchUsers', async () => {
    const response=await getData('profile')
    return response.data
})



const initialState: User[] = []

const usersSlice=createSlice({
    name:'users',
    initialState,
    reducers:{},
    extraReducers(builder) {
        builder.addCase(fetchUsers.fulfilled, (state, action) =>{
            return action.payload
        })
    },

})

export default usersSlice.reducer

export const selectAllUsers = (state: RootState) => state.users
export const selectUserById = (state:RootState, userId:string|null)=>
    state.users.find((user)=>user.id===userId)

export const selectCurrentUser = (state: RootState) => {
    const currentUsername = selectCurrentUsername(state)
    return selectUserById(state, currentUsername)
  }



