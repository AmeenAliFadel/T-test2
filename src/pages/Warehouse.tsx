import { useState, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '../redux/store'
import { useNavigate } from 'react-router-dom'
import { type Warehouse, type Item, deleteItem } from '../redux/features/warehouse/warehouseSlice'

export default function WarehousePage() {
  const warehouses = useSelector((state: RootState) => state.warehouse.warehouses) // all warehouses
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // --- states ---
  const [activeTab, setActiveTab] = useState<string>('downtown') // default warehouse tab
  const [categoryFilter, setCategoryFilter] = useState<string>('')
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [search, setSearch] = useState<string>('')

  // current warehouse based on active tab
  const activeWarehouse: Warehouse | undefined = warehouses.find(w => w.id === activeTab)

  // get unique categories for dropdown
  const categories = useMemo(() => {
    if (!activeWarehouse) return []
    return Array.from(new Set(activeWarehouse.items.map(i => i.category)))
  }, [activeWarehouse])

  // filtered items based on category, status, search
  const filteredItems: Item[] = useMemo(() => {
    if (!activeWarehouse) return []
    const q = search.trim().toLowerCase()
    return activeWarehouse.items.filter(item => {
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
  }, [activeWarehouse, categoryFilter, statusFilter, search])

  // delete item handler
  const onDelete = (id: number) => {
    const ok = window.confirm('Are you sure?')
    if (!ok) return
    dispatch(deleteItem({ warehouseId: activeTab, itemId: id }))
  }

  return (
    <div className="p-6">
      {/* Header and new shipment button */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Warehouse Management</h1>
        <div className="flex gap-2">
          <button onClick={() => navigate(`/warehouse/${activeTab}/new`)} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">New Shipment</button>
        </div>
      </div>

      {/* Warehouse tabs */}
      <div className="flex gap-2 mb-4 border-b">
        {warehouses.map(w => (
          <button
            key={w.id}
            onClick={() => { setActiveTab(w.id); setCategoryFilter(''); setStatusFilter(''); setSearch('') }}
            className={`px-4 py-2 ${activeTab === w.id ? 'border-b-2 border-blue-500 font-bold' : ''}`}
          >
            {w.name}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="border rounded px-3 py-2">
          <option value="">All Categories</option>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border rounded px-3 py-2">
          <option value="">All Statuses</option>
          <option value="In Stock">In Stock</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search items..." className="border rounded px-3 py-2 flex-1" />
      </div>

      {/* Items table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Item Name</th>
              <th className="p-3 border-b">Category</th>
              <th className="p-3 border-b">Quantity</th>
              <th className="p-3 border-b">Unit</th>
              <th className="p-3 border-b">Status</th>
              <th className="p-3 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map(item => (
              <tr key={item.id} className="text-center hover:bg-gray-50">
                <td className="p-3 border-b">{item.name}</td>
                <td className="p-3 border-b">{item.category}</td>
                <td className="p-3 border-b">{item.quantity}</td>
                <td className="p-3 border-b">{item.unit}</td>
                <td className="p-3 border-b">
                  <span className={`px-2 py-1 rounded text-sm ${item.status === 'In Stock' ? 'bg-green-100 text-green-700' :
                    item.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>{item.status}</span>
                </td>
                <td className="p-3 border-b flex justify-center gap-2">
                  <button onClick={() => navigate(`/warehouse/${activeTab}/edit/${item.id}`)} className="bg-orange-500 text-white px-2 py-1 rounded hover:bg-orange-600">Edit</button>
                  <button onClick={() => onDelete(item.id)} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">Delete</button>
                </td>
              </tr>
            ))}
            {filteredItems.length === 0 && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-500">No items match the filters</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
