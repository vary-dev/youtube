import { NavLink, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import {
  LayoutDashboard,
  Film,
  BarChart3,
  MessageSquare,
  Settings,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { getChannel } from "../api/studioApi"

const NAV_ITEMS = [
  { path: "/studio", label: "Dashboard", icon: LayoutDashboard, end: true },
  { path: "/studio/content", label: "Content", icon: Film },
  { path: "/studio/analytics", label: "Analytics", icon: BarChart3 },
  { path: "/studio/comments", label: "Comments", icon: MessageSquare },
  { path: "/studio/customization", label: "Customization", icon: Settings },
]

function StudioSidebar() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [channel, setChannel] = useState(null)

  useEffect(() => {
    if (user?.channelId) {
      const channelId = typeof user.channelId === "object" ? user.channelId._id : user.channelId
      getChannel(channelId)
        .then((res) => setChannel(res.data))
        .catch(() => {})
    }
  }, [user])

  const sidebarWidth = collapsed ? "w-[72px]" : "w-[240px]"

  return (
    <aside
      className={`${sidebarWidth} bg-[#0f0f0f] border-r border-[#303030] flex flex-col transition-all duration-200 shrink-0 h-screen sticky top-0`}
    >
      {/* Channel info section */}
      <div className={`p-4 border-b border-[#303030] ${collapsed ? "flex justify-center" : ""}`}>
        <div className={`flex items-center ${collapsed ? "flex-col" : "gap-3"}`}>
          <img
            src={
              user?.avatar ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.username || "U")}&background=cc0000&color=fff&size=80`
            }
            alt={user?.username}
            className={`${collapsed ? "w-10 h-10" : "w-[72px] h-[72px]"} rounded-full object-cover shrink-0`}
          />
          {!collapsed && (
            <div className="min-w-0">
              <p className="font-medium text-sm truncate">{channel?.name || user?.username}</p>
              <p className="text-xs text-[#aaa] mt-0.5">
                {channel ? `${channel.subscribersCount || 0} subscribers` : "No channel"}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-2 overflow-y-auto">
        {NAV_ITEMS.map(({ path, label, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-5 mx-2 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-[#272727] text-white font-medium"
                  : "text-[#aaa] hover:bg-[#272727]/50 hover:text-white"
              } ${collapsed ? "justify-center px-0" : ""}`
            }
            title={collapsed ? label : undefined}
          >
            <Icon size={20} className="shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-[#303030] py-2">
        <button
          onClick={() => navigate("/")}
          className={`flex items-center gap-5 mx-2 px-3 py-2.5 rounded-lg text-sm text-[#aaa] hover:bg-[#272727]/50 hover:text-white transition-colors w-[calc(100%-16px)] ${
            collapsed ? "justify-center px-0" : ""
          }`}
          title={collapsed ? "Back to YouTube" : undefined}
        >
          <ArrowLeft size={20} className="shrink-0" />
          {!collapsed && <span>Back to YouTube</span>}
        </button>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`flex items-center gap-5 mx-2 px-3 py-2.5 rounded-lg text-sm text-[#aaa] hover:bg-[#272727]/50 hover:text-white transition-colors w-[calc(100%-16px)] ${
            collapsed ? "justify-center px-0" : ""
          }`}
        >
          {collapsed ? <ChevronRight size={20} className="shrink-0" /> : <ChevronLeft size={20} className="shrink-0" />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  )
}

export default StudioSidebar
