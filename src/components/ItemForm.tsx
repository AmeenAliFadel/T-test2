import { useState, type FormEvent } from 'react'
import type { Item, Status } from '../redux/features/inventory/inventorySlice'

type Props = {
    initial?: Partial<Item>             // prefill data if editing
    onSubmit: (data: Omit<Item, 'id' | 'lastUpdated'> & { id?: number }) => void
    submitLabel?: string                // button text
}

// helper to format date (YYYY-MM-DD)
const formatDate = (d = new Date()) => d.toISOString().slice(0, 10)

export default function ItemForm({ initial = {}, onSubmit, submitLabel = 'Save' }: Props) {
    // form state
    const [name, setName] = useState(initial.name ?? '')
    const [category, setCategory] = useState(initial.category ?? '')
    const [quantity, setQuantity] = useState<number>(initial.quantity ?? 0)
    const [unit, setUnit] = useState(initial.unit ?? '')
    const [price, setPrice] = useState<number>(initial.price ?? 0)
    const [status, setStatus] = useState<Status>(initial.status ?? 'In Stock')

    // handle submit
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        const payload = {
            ...(initial.id ? { id: initial.id } : {}), // include id if editing
            name: name.trim(),
            category: category.trim(),
            quantity: Number(quantity),
            unit: unit.trim(),
            price: Number(price),
            status,
            // lastUpdated handled by caller
        }
        onSubmit(payload)
    }

    return (
        <form onSubmit={handleSubmit} className="max-w-xl bg-white p-6 rounded shadow">
            {/* Name */}
            <div className="mb-4">
                <label className="block mb-1">Name</label>
                <input
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>

            {/* Category */}
            <div className="mb-4">
                <label className="block mb-1">Category</label>
                <input
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>

            {/* Quantity, Unit, Price */}
            <div className="grid grid-cols-3 gap-3 mb-4">
                <div>
                    <label className="block mb-1">Quantity</label>
                    <input
                        type="number"
                        value={quantity}
                        onChange={e => setQuantity(Number(e.target.value))}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
                <div>
                    <label className="block mb-1">Unit</label>
                    <input
                        value={unit}
                        onChange={e => setUnit(e.target.value)}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
                <div>
                    <label className="block mb-1">Price / Unit</label>
                    <input
                        type="number"
                        step="0.01"
                        value={price}
                        onChange={e => setPrice(Number(e.target.value))}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
            </div>

            {/* Status */}
            <div className="mb-4">
                <label className="block mb-1">Status</label>
                <select
                    value={status}
                    onChange={e => setStatus(e.target.value as Status)}
                    className="w-full border rounded px-3 py-2"
                >
                    <option>In Stock</option>
                    <option>Low Stock</option>
                    <option>Out of Stock</option>
                </select>
            </div>

            {/* Buttons */}
            <div className="flex gap-2">
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    {submitLabel}
                </button>
                <button
                    type="button"
                    onClick={() => {
                        // reset form
                        setName('')
                        setCategory('')
                        setQuantity(0)
                        setUnit('')
                        setPrice(0)
                        setStatus('In Stock')
                    }}
                    className="bg-gray-200 px-4 py-2 rounded"
                >
                    Reset
                </button>
            </div>
        </form>
    )
}
