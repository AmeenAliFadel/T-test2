import { useNavigate, useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '../redux/store'
import ItemForm from '../components/ItemForm'
import { addItem, updateItem } from '../redux/features/inventory/inventorySlice'

// helper to format date (YYYY-MM-DD)
const formatDate = (d = new Date()) => d.toISOString().slice(0, 10)

export default function AddEditItem() {
    const { id } = useParams<{ id?: string }>()      // get id from URL
    const isEdit = Boolean(id)                        // determine add vs edit
    const items = useSelector((s: RootState) => s.inventory.items)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    // get existing item if editing
    const existing = isEdit ? items.find(it => it.id === Number(id)) : undefined

    // handle form submission
    const handleSubmit = (data: any) => {
        const now = formatDate()

        if (isEdit && existing) {
            // update existing item
            const updated = {
                ...existing,
                ...data,       // spread new values
                lastUpdated: now,
            }
            dispatch(updateItem(updated))
            navigate('/')    // go back to inventory list
        } else {
            // create new item with unique id
            const maxId = items.length ? Math.max(...items.map(i => i.id)) : 0
            const newItem = {
                id: maxId + 1,
                ...data,
                lastUpdated: now,
            }
            dispatch(addItem(newItem))
            navigate('/inventory')  // go back to inventory list
        }
    }

    return (
        <div className="p-6">
            {/* Page header */}
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">{isEdit ? 'Edit Item' : 'Add New Item'}</h2>
                <button onClick={() => navigate(-1)} className="text-sm bg-gray-200 px-3 py-1 rounded">Back</button>
            </div>

            {/* Item form component */}
            <ItemForm
                initial={existing}
                onSubmit={handleSubmit}
                submitLabel={isEdit ? 'Update Item' : 'Add Item'}
            />
        </div>
    )
}
