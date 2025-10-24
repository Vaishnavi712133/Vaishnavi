import { createSlice } from "@reduxjs/toolkit";

let initial={
    count:0
}
export const conterSlice=createSlice({
    name:"counter",

    initialState:initial,
    reducers:{
        increment:(state)=>{//refere to the obj
            state.count=state.count+1


        }

    }
})
export const {increment} = conterSlice.actions//CounterSlice have the actions
export default conterSlice.reducer
//{}-->destructuring