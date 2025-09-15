import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice"
const store=configureStore({
    reducer:{
        cart:cartReducer,
    }
})

export const RootState=store.getState;
export const AddDispatch=store.dispatch;
export default store;