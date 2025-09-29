import './index.css'
import { Provider } from 'react-redux'
import { store } from "./redux/store"

import React from "react"
import ReactDOM from "react-dom/client"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import "./index.css"

import Layout from './Layouts/Layout'
import Inventory from "./pages/Inventory"
import Warehouse from "./pages/Warehouse"
import AddEditItem from "./pages/AddEditItem" // page for Add/Edit inventory item
import WarehouseAddEdit from './pages/WarehouseAddEdit' // page for Add/Edit warehouse item

// --- Define app routes ---
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // main layout with sidebar
    children: [
      { index: true, element: <Inventory /> }, // default page: inventory

      { path: "inventory", element: <Inventory /> }, // inventory list

      { path: "inventory/new", element: <AddEditItem /> }, // add new inventory item
      { path: "inventory/:id/edit", element: <AddEditItem /> }, // edit inventory item by id

      { path: "warehouse", element: <Warehouse /> }, // warehouse overview
      { path: "warehouse/:warehouseId/new", element: <WarehouseAddEdit /> }, // add new item to warehouse
      { path: "warehouse/:warehouseId/edit/:itemId", element: <WarehouseAddEdit /> }, // edit warehouse item
    ],
  },
])

// --- Render app ---
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}> {/* redux store provider */}
      <RouterProvider router={router} /> {/* react-router */}
    </Provider>
  </React.StrictMode>
)
