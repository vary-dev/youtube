import { useState } from "react"
import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-gray-950 dark:bg-[#0f0f0f] dark:text-gray-100 transition-colors">

      <Navbar onMenuClick={() => setSidebarOpen(true)} />

      <div className="flex">

        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 lg:px-8">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

export default MainLayout