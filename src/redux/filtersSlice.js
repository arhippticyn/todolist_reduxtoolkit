import { createSlice } from "@reduxjs/toolkit"
import { statusFilters } from "./constans"

const filtersInitialState = {
    status: statusFilters.all
}

const FiltersSlice = createSlice({
    name: 'filters',
    initialState: filtersInitialState,

    reducers: {
        setStatusFilter: {
            reducer(state, action) {
                state.status = action.payload
            },
            prepare(value) {
                return {
                    payload: value
                }
            }
        }
    }
})

export const { setStatusFilter } = FiltersSlice.actions

export const FiltersReducer = FiltersSlice.reducer