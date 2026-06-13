import { createSlice } from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit";

interface CounterState {
    count: number;
}

const initialState: CounterState = {
    count: 0,
};

const counterSlice = createSlice({
    name:"counter",
    initialState,
    reducers:{
        increment: (state,action:PayloadAction<number>)=>{state.count +=action.payload}
    }

})

export default counterSlice.reducer;
export const {increment}= counterSlice.actions;

