import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
    name: "todo",
    initialState: {
        tasks: [],
        editIndex: null,
        error: ""
    },
    reducers: {
        addTask: (state, action)=>{
            if(action.payload.trim() === ""){
                state.error = "please Enter a task!"
                
                return;
            }
            if(state.editIndex === null){
                state.tasks.push(action.payload)
                console.log(true,action.payload);

            }
            else{
                state.tasks[state.editIndex] = action.payload;
                state.editIndex = null
            }
            state.error = ""
        },
        setEditIndex: (state,action)=>{
            state.editIndex = action.payload
        },
        deleteTask: (state,action)=>{
            state.tasks = state.tasks.filter((_,index)=> index !== action.payload)
        }
    }
})
export const { addTask,setEditIndex,deleteTask } = todoSlice.actions
export default todoSlice