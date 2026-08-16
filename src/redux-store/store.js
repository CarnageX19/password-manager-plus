import { configureStore } from "@reduxjs/toolkit";
import userLoginReducer from "../redux-slices/userLoginSlice";
import themeReducer from "../redux-slices/themeSlice"

export const store = configureStore({
    reducer:{
        userLoggedIn:userLoginReducer,
        currentTheme:themeReducer
    }
})

export default store;