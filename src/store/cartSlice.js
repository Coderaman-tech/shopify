import { createSlice,PayloadAction } from "@reduxjs/toolkit";

const initialState={
    items:[]
};

const cartSlice=createSlice({
    name:'cart',
    initialState,
    reducers:{
        addItem:(state,action)=>{
            const existingItem=state.items.find((item)=>item.id===action.payload.id);
            if(existingItem){
                existingItem.quantity+=1;
            }
            else{
                state.items.push({...action.payload,quantity:1});
            }
        },
        removeItem:(state,action)=>{
            const existingItem=state.items.find((item)=>item.id===action.payload.id);
            if(existingItem){
                if(existingItem.quantity>1){
                    existingItem.quantity-=1;
                }
                else{
                    state.items=state.items.filter((item)=>item.id!=action.payload.id);
                }
            }
        },
        clearCart:(state)=>{
            state.items=[];
        }
    }

})

export const {addItem,clearCart,removeItem}=cartSlice.actions
export default cartSlice.reducer