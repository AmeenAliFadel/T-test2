import { FaBoxes } from "react-icons/fa"
import { MdInventory } from "react-icons/md"
import { NavLink } from "react-router-dom"

export default function Sidebar() {
    return (
        <aside className="w-64 bg-slate-800 text-white flex flex-col">
            {/* Logo / Brand */}
            <div className="text-2xl font-bold p-6 border-b border-slate-700">
                RestoManage
            </div>

            {/* Navigation links */}
            <nav className="flex-1 p-4 space-y-3">
                {/* Inventory link */}
                <NavLink
                    to="/inventory"
                    className={({ isActive }) =>
                        `flex items-center space-x-2 p-2 rounded hover:bg-slate-700 ${isActive ? "bg-slate-700" : ""
                        }`
                    }
                >
                    <MdInventory /> <span>Inventory</span>
                </NavLink>

                {/* Warehouse link */}
                <NavLink
                    to="/warehouse"
                    className={({ isActive }) =>
                        `flex items-center space-x-2 p-2 rounded hover:bg-slate-700 ${isActive ? "bg-slate-700" : ""
                        }`
                    }
                >
                    <FaBoxes /> <span>Warehouse</span>
                </NavLink>
            </nav>
        </aside>
    )
}
