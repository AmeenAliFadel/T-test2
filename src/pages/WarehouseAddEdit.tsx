// src/pages/WarehouseAddEdit.tsx
import { type JSX } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../redux/store'
import { addItem, updateItem } from '../redux/features/warehouse/warehouseSlice'
import WarehouseItemForm from '../components/WarehouseItemForm'
import type { Item } from '../redux/features/warehouse/warehouseSlice'

const formatDate = (d = new Date()) => d.toISOString().slice(0, 10) // format date YYYY-MM-DD

// helper: get next id across all warehouses
const getNextId = (warehouses: RootState['warehouse']['warehouses']): number => {
    let max = 0
    warehouses.forEach(w => w.items.forEach(i => { if (i.id > max) max = i.id }))
    return max + 1
}

export default function WarehouseAddEdit(): JSX.Element {
    const { warehouseId, itemId } = useParams<{ warehouseId?: string; itemId?: string }>()
    const warehouses = useSelector((s: RootState) => s.warehouse.warehouses)
    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate()

    if (!warehouseId) return <div className="p-6">Warehouse not specified</div>

    const warehouse = warehouses.find(w => w.id === warehouseId)
    if (!warehouse) return <div className="p-6">Unknown warehouse: {warehouseId}</div>

    const isEdit = Boolean(itemId)
    const existingItem = isEdit ? warehouse.items.find(i => i.id === Number(itemId)) : undefined

    // submit handler
    const handleSubmit = (payload: Omit<Item, 'lastUpdated'>) => {
        const now = formatDate()
        // remove id from payload to avoid duplicate
        const { id: payloadId, ...rest } = payload as Partial<Item> & Omit<Item, 'lastUpdated'>

        if (isEdit && existingItem) {
            // update existing item
            const updated: Item = {
                ...existingItem,
                ...rest,       // merge form fields
                lastUpdated: now,
            }
            dispatch(updateItem({ warehouseId, item: updated }))
            navigate('/warehouse')
        } else {
            // create new item
            const nextId = getNextId(warehouses)
            const newItem: Item = {
                id: nextId,
                ...rest,
                lastUpdated: now,
            }
            dispatch(addItem({ warehouseId, item: newItem }))
            navigate('/warehouse')
        }
    }

    return (
        <div className="p-6">
            {/* header */}
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">{isEdit ? 'Edit Warehouse Item' : `Add Item to ${warehouse.name}`}</h2>
                <button onClick={() => navigate(-1)} className="text-sm bg-gray-200 px-3 py-1 rounded">Back</button>
            </div>

            {/* form component */}
            <WarehouseItemForm
                initial={existingItem}
                submitLabel={isEdit ? 'Update Item' : 'Add Item'}
                onSubmit={handleSubmit}
            />
        </div>
    )
}
