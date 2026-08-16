import { createSlice } from "@reduxjs/toolkit";

const savedTheme = localStorage.getItem("pw-theme");

const initialState = {
    theme: savedTheme !== null ? savedTheme : "light"
};

const themeSlice = createSlice({
    initialState:initialState,
    name:"theme",
    reducers:{
        changeTheme:(state)=>{
            state.theme = state.theme == 'light'?'dark':'light';
        },
        setTheme:(state,action)=>{
            state.theme = action.payload;
        }
    }
})

export const {changeTheme,setTheme} = themeSlice.actions;
export default themeSlice.reducer;