import { configureStore } from "@reduxjs/toolkit";
import { TaskReducer } from "./taskSlice";
import { FiltersReducer } from "./filtersSlice";


export const store = configureStore({
    reducer: {
        tasks: TaskReducer,
        filters: FiltersReducer
    }
})