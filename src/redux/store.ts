import { configureStore } from '@reduxjs/toolkit'
import inventoryReducer from './features/inventory/inventorySlice'
import warehouseReducer from './features/warehouse/warehouseSlice'
export const store = configureStore({
    reducer: {
        inventory: inventoryReducer,
        warehouse: warehouseReducer,
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
