import { createSlice } from "@reduxjs/toolkit"
import { nanoid } from "nanoid"

const tasksInitialState = [
{ id: 0, text: "Learn HTML and CSS", completed: true },
  { id: 1, text: "Get good at JavaScript", completed: true },
  { id: 2, text: "Master React", completed: false },
  { id: 3, text: "Discover Redux", completed: false },
  { id: 4, text: "Build amazing apps", completed: false },
]

const TaskSlice = createSlice({
    name: 'tasks',
    initialState: tasksInitialState,
    reducers: {
        AddTask: {
            reducer(state, action) {
                state.push(action.payload)
            },
            prepare(text) {
                return {
                    payload: {
                        id: nanoid(),
                        completed: false,
                        text
                    }
                }
            }
        },
        deleteTasks: {
            reducer(state, action) {
                const index = state.tasks.filter(task => task.id !== action.payload)
            },
            prepare(id) {
                return {
                    payload: id
                }
            }
        },
        toggleCompleted: {
            reducer(state, action) {
                for (const task of state) {
                    if (task.id === action.payload) {
                        task.completed = !task.completed
                    }
                }
            },
            prepare(id) {
                return {
                    payload: id
                }
            }
        }
    }
})

export const { AddTask, deleteTasks, toggleCompleted } = TaskSlice.actions

export const TaskReducer = TaskSlice.reducer