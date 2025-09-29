// src/redux/inventorySlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

// --- Types ---
export type Status = 'In Stock' | 'Low Stock' | 'Out of Stock' // possible item statuses

export interface Item {
    id: number
    name: string
    category: string
    quantity: number
    unit: string
    price: number
    status: Status
    lastUpdated: string // format YYYY-MM-DD
}

interface InventoryState {
    items: Item[]
}

// --- LocalStorage keys & helpers ---
const LS_KEY = 'inventoryItems'

const loadFromLocalStorage = (): Item[] | null => {
    try {
        const raw = localStorage.getItem(LS_KEY)
        if (!raw) return null
        return JSON.parse(raw) as Item[]
    } catch {
        return null
    }
}

const saveToLocalStorage = (items: Item[]) => {
    try {
        localStorage.setItem(LS_KEY, JSON.stringify(items))
    } catch {
        // ignore errors
    }
}

// --- Initial state ---
const savedItems = loadFromLocalStorage()
const initialState: InventoryState = {
    items: savedItems ?? [
        { id: 1, name: 'Tomatoes', category: 'Produce', quantity: 50, unit: 'kg', price: 2.5, status: 'In Stock', lastUpdated: '2023-10-25' },
        { id: 2, name: 'Chicken Breast', category: 'Meat', quantity: 15, unit: 'kg', price: 8.0, status: 'Low Stock', lastUpdated: '2023-10-26' },
    ]
}

// --- Slice ---
const inventorySlice = createSlice({
    name: 'inventory',
    initialState,
    reducers: {
        // add a new item
        addItem: (state, action: PayloadAction<Item>) => {
            state.items.push(action.payload)
            saveToLocalStorage(state.items)
        },
        // update existing item
        updateItem: (state, action: PayloadAction<Item>) => {
            const idx = state.items.findIndex(i => i.id === action.payload.id)
            if (idx !== -1) state.items[idx] = action.payload
            saveToLocalStorage(state.items)
        },
        // delete item by id
        deleteItem: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter(i => i.id !== action.payload)
            saveToLocalStorage(state.items)
        },
    }
})

// --- Exports ---
export const { addItem, updateItem, deleteItem } = inventorySlice.actions
export default inventorySlice.reducer
