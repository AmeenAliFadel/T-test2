// src/redux/features/warehouse/warehouseSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

// --- Types ---
export interface Item {
    id: number
    name: string
    category: string
    quantity: number
    unit: string
    status: 'In Stock' | 'Low Stock' | 'Out of Stock'
    lastUpdated: string // format YYYY-MM-DD
}

export interface Warehouse {
    id: string
    name: string
    items: Item[]
}

interface WarehouseState {
    warehouses: Warehouse[]
}

// --- Initial state ---
const initialState: WarehouseState = {
    warehouses: [
        {
            id: 'downtown',
            name: 'Downtown Warehouse',
            items: [
                { id: 1, name: 'Lettuce', category: 'Produce', quantity: 20, unit: 'heads', status: 'In Stock', lastUpdated: '2023-09-28' },
                { id: 2, name: 'Beef Patty', category: 'Meat', quantity: 50, unit: 'units', status: 'Low Stock', lastUpdated: '2023-09-28' },
            ],
        },
        {
            id: 'westside',
            name: 'Westside Warehouse',
            items: [
                { id: 3, name: 'Cheese', category: 'Dairy', quantity: 15, unit: 'kg', status: 'In Stock', lastUpdated: '2023-09-28' },
                { id: 4, name: 'Cola', category: 'Beverages', quantity: 0, unit: 'cases', status: 'Out of Stock', lastUpdated: '2023-09-28' },
            ],
        },
        { id: 'eastside', name: 'Eastside Warehouse', items: [] },
        { id: 'uptown', name: 'Uptown Warehouse', items: [] },
    ],
}

// --- Slice ---
const warehouseSlice = createSlice({
    name: 'warehouse',
    initialState,
    reducers: {
        // Add a new item to a specific warehouse
        addItem: (state, action: PayloadAction<{ warehouseId: string, item: Item }>) => {
            const wh = state.warehouses.find(w => w.id === action.payload.warehouseId)
            if (wh) wh.items.push(action.payload.item)
        },
        // Update an existing item in a warehouse
        updateItem: (state, action: PayloadAction<{ warehouseId: string, item: Item }>) => {
            const wh = state.warehouses.find(w => w.id === action.payload.warehouseId)
            if (!wh) return
            const index = wh.items.findIndex(i => i.id === action.payload.item.id)
            if (index !== -1) wh.items[index] = action.payload.item
        },
        // Delete an item from a warehouse by id
        deleteItem: (state, action: PayloadAction<{ warehouseId: string, itemId: number }>) => {
            const wh = state.warehouses.find(w => w.id === action.payload.warehouseId)
            if (!wh) return
            wh.items = wh.items.filter(i => i.id !== action.payload.itemId)
        },
    },
})

// --- Exports ---
export const { addItem, updateItem, deleteItem } = warehouseSlice.actions
export default warehouseSlice.reducer
