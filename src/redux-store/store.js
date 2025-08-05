import { configureStore } from "@reduxjs/toolkit";
import userLoginReducer from "../redux-slices/userLoginSlice";

export const store = configureStore({
    reducer:{
        userLoggedIn:userLoginReducer
    }
})

export default store;