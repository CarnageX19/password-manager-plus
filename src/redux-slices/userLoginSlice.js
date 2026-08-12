import { createSlice } from "@reduxjs/toolkit";

//userLogin slice also stores vault unlocked flag
//because logout is supposed to lock vault and clear masterkey
//creating a new slice will prompt the userSlice to send a unlockVault to that slice
const initialState = {
    userLoggedIn:null,
    masterKey:null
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
            state.masterKey = null;
        },
        lockVault:(state)=>{
            state.masterKey = null;
        },
        setMasterKey:(state,action)=>{
            state.masterKey = action.payload;
        }
    }
})

export const {setUser,logout,setMasterKey,lockVault} = userLoginSlice.actions;
export default userLoginSlice.reducer;