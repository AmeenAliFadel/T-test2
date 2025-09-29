import type { ReactNode } from "react"
import Sidebar from "../components/Sidebar"
import { Outlet } from "react-router-dom"

export default function Layout({ children }: { children?: ReactNode }) {
    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <Sidebar />

            {/* Main content */}
            <div className="flex-1 flex flex-col">
                <main className="p-6">
                    {children}
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
