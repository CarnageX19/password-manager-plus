import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    userLoggedIn:null
}

const userLoginSlice = createSlice({
    initialState:initialState,
    name:'userLoggedIn',
    reducers:{
        setUser:(state,action)=>{
            state.userLoggedIn = action.payload;
        },
        logout:(state)=>{
            state.userLoggedIn = null;
        }
    }
})

export const {setUser,logout} = userLoginSlice.actions;
export default userLoginSlice.reducer;