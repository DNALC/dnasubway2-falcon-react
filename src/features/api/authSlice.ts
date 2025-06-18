import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { RootState } from "../../app/store.ts"
import { createAppAsyncThunk } from "../../app/withTypes.ts"
import { client } from "../../api/client.js"


type AuthState={
    token: string | null
    refreshToken: string | null
    usedToken: string | null
    username: string |null 


}

const initialState: AuthState={
    token: localStorage.getItem("token"),
    refreshToken: localStorage.getItem("refreshToken"),
    usedToken: localStorage.getItem("token"),
    username:null

}



const authSlice=createSlice({
    name:'auth',
    initialState,
    reducers:{
        userLoggedIn(state, action: PayloadAction<string>) {
            state.username = action.payload
            state.token = action.payload
          },
          userLoggedOut(state) {
            state.username = null,
            state.token = null
          },
    }
})

export const { userLoggedIn, userLoggedOut } = authSlice.actions

export default authSlice.reducer

export const selectCurrentUsername = (state: RootState) => state.auth.username
