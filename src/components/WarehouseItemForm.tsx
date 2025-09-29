import { useState, type FormEvent } from 'react'
import type { Item } from '../redux/features/warehouse/warehouseSlice'

type Props = {
    initial?: Partial<Item> // prefill data if editing
    submitLabel?: string  // button text
    onSubmit: (payload: Omit<Item, 'lastUpdated'>) => void
}

// helper to format date (YYYY-MM-DD)
const formatDate = (d = new Date()) => d.toISOString().slice(0, 10)

export default function WarehouseItemForm({ initial = {}, submitLabel = 'Save', onSubmit }: Props) {
    // form state
    const [name, setName] = useState(initial.name ?? '')
    const [category, setCategory] = useState(initial.category ?? '')
    const [quantity, setQuantity] = useState<number>(initial.quantity ?? 0)
    const [unit, setUnit] = useState(initial.unit ?? '')
    const [price] = useState<number | undefined>((initial as any).price) // optional readonly
    const [status, setStatus] = useState<Item['status']>((initial as any).status ?? 'In Stock')

    // handle form submit
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        if (!name.trim()) return alert('Name required')
        const payload: Omit<Item, 'lastUpdated'> = {
            id: initial.id ?? -1,           // use existing id or temporary
            name: name.trim(),
            category: category.trim(),
            quantity: Number(quantity),
            unit: unit.trim(),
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
                        min={0}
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
                    <label className="block mb-1">Price (optional)</label>
                    <input
                        value={price ?? ''}
                        readOnly
                        className="w-full border rounded px-3 py-2 bg-gray-50"
                    />
                </div>
            </div>

            {/* Status */}
            <div className="mb-4">
                <label className="block mb-1">Status</label>
                <select
                    value={status}
                    onChange={e => setStatus(e.target.value as Item['status'])}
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
