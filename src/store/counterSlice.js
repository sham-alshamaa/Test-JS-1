import { createSlice } from "@reduxjs/toolkit";

// name
// intialstate
// reducer

const counterSlice = createSlice({
    name : "counter",
    initialState : {value : 0},
    reducers :{
        increment : (state) => {
            state.value+=1;
        },
        decrement : (state) => {
            state.value-=1;
        },
        Reset : (state) => {
            state.value=0;
        }
    }
});

export const {increment , decrement , Reset} = counterSlice.actions;
export default counterSlice.reducer;