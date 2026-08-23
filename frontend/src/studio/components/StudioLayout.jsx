import { Outlet } from "react-router-dom"
import StudioSidebar from "./StudioSidebar"
import StudioHeader from "./StudioHeader"

function StudioLayout() {
  return (
    <div className="h-screen flex bg-[#0f0f0f] text-white overflow-hidden">
      <StudioSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <StudioHeader />
        <main className="flex-1 overflow-y-auto bg-[#0f0f0f]">
          <div className="p-6 max-w-[1600px] mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default StudioLayout
