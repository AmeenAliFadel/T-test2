import { useState, useMemo } from "react"
import { useSelector, useDispatch } from "react-redux"
import type { RootState } from "../redux/store"
import { useNavigate } from "react-router-dom"
import { deleteItem, type Item } from "../redux/features/inventory/inventorySlice"

export default function Inventory() {
    const items = useSelector((s: RootState) => s.inventory.items)  // get all inventory items
    const dispatch = useDispatch()
    const navigate = useNavigate()

    // --- filter states ---
    const [categoryFilter, setCategoryFilter] = useState<string>("")
    const [statusFilter, setStatusFilter] = useState<string>("")
    const [search, setSearch] = useState<string>("")

    // unique categories for dropdown
    const categories = useMemo(() => {
        const set = new Set<string>()
        items.forEach(i => { if (i.category) set.add(i.category) })
        return Array.from(set).sort()
    }, [items])

    // apply filters and search
    const filteredItems = useMemo(() => {
        const q = search.trim().toLowerCase()
        return items.filter(item => {
            if (categoryFilter && item.category !== categoryFilter) return false
            if (statusFilter && item.status !== statusFilter) return false
            if (!q) return true
            // search in name, category, or unit
            return (
                item.name.toLowerCase().includes(q) ||
                item.category.toLowerCase().includes(q) ||
                item.unit.toLowerCase().includes(q)
            )
        })
    }, [items, categoryFilter, statusFilter, search])

    // delete item handler
    const onDelete = (id: number) => {
        const ok = window.confirm('Are you sure you want to delete this item?')
        if (!ok) return
        dispatch(deleteItem(id))
    }

    const clearFilters = () => {
        setCategoryFilter("")
        setStatusFilter("")
        setSearch("")
    }

    return (
        <div className="p-6">
            {/* Header and add button */}
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Inventory Management</h1>
                <button onClick={() => navigate('/inventory/new')} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    + Add Item
                </button>
            </div>

            {/* Filter controls */}
            <div className="flex gap-2 mb-4">
                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="border rounded px-3 py-2"
                >
                    <option value="">All Categories</option>
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="border rounded px-3 py-2"
                >
                    <option value="">All Statuses</option>
                    <option value="In Stock">In Stock</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                </select>

                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    type="text"
                    placeholder="Search items by name, category or unit..."
                    className="border rounded px-3 py-2 flex-1"
                />

                <button onClick={clearFilters} className="bg-gray-200 px-3 py-2 rounded hover:bg-gray-300">Clear</button>
            </div>

            {/* Showing filtered count */}
            <div className="mb-2 text-sm text-gray-600">
                <span>{filteredItems.length} of {items.length} items shown</span>
            </div>

            {/* Table */}
            <div className="overflow-x-auto bg-white rounded-lg shadow">
                <table className="min-w-full text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 border-b">Item Name</th>
                            <th className="p-3 border-b">Category</th>
                            <th className="p-3 border-b">Quantity</th>
                            <th className="p-3 border-b">Unit</th>
                            <th className="p-3 border-b">Price/Unit</th>
                            <th className="p-3 border-b">Status</th>
                            <th className="p-3 border-b">Last Updated</th>
                            <th className="p-3 border-b">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredItems.map((item: Item) => (
                            <tr key={item.id} className="text-center hover:bg-gray-50">
                                <td className="p-3 border-b">{item.name}</td>
                                <td className="p-3 border-b">{item.category}</td>
                                <td className="p-3 border-b">{item.quantity}</td>
                                <td className="p-3 border-b">{item.unit}</td>
                                <td className="p-3 border-b">${item.price.toFixed(2)}</td>
                                <td className="p-3 border-b">
                                    <span className={`px-2 py-1 rounded text-sm ${item.status === "In Stock"
                                        ? "bg-green-100 text-green-700"
                                        : item.status === "Low Stock"
                                            ? "bg-yellow-100 text-yellow-700"
                                            : "bg-red-100 text-red-700"
                                        }`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td className="p-3 border-b">{item.lastUpdated}</td>
                                <td className="p-3 border-b flex justify-center gap-2">
                                    <button onClick={() => navigate(`/inventory/${item.id}/edit`)} className="bg-orange-500 text-white px-2 py-1 rounded hover:bg-orange-600">Edit</button>
                                    <button onClick={() => navigate(`/inventory/${item.id}/edit`)} className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600">Update Stock</button>
                                    <button onClick={() => onDelete(item.id)} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">Delete</button>
                                </td>
                            </tr>
                        ))}
                        {filteredItems.length === 0 && (
                            <tr>
                                <td colSpan={8} className="p-6 text-center text-gray-500">No items match the filters</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
