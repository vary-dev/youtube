import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { Plus, Search, LogOut, User } from "lucide-react"
import { useAuth } from "../../context/AuthContext"

const PAGE_TITLES = {
  "/studio": "Channel dashboard",
  "/studio/content": "Channel content",
  "/studio/analytics": "Channel analytics",
  "/studio/comments": "Channel comments",
  "/studio/customization": "Channel customization",
  "/studio/upload": "Upload video",
}

function StudioHeader() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [showMenu, setShowMenu] = useState(false)

  // Determine page title from path
  const path = location.pathname
  let pageTitle = "Channel dashboard"
  if (path.startsWith("/studio/video/")) {
    pageTitle = "Video details"
  } else {
    pageTitle = PAGE_TITLES[path] || "YouTube Studio"
  }

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <header className="h-16 bg-[#202020] border-b border-[#303030] flex items-center justify-between px-6 shrink-0 sticky top-0 z-40">
      {/* Left — Page title */}
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-medium text-white">{pageTitle}</h1>
      </div>

      {/* Center — Search (placeholder for now) */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
        <div className="flex items-center w-full bg-[#121212] border border-[#303030] rounded-full px-4 py-2">
          <Search size={18} className="text-[#aaa] shrink-0" />
          <input
            type="text"
            placeholder="Search across your channel"
            className="bg-transparent border-none outline-none text-sm text-white placeholder-[#717171] ml-3 w-full"
          />
        </div>
      </div>

      {/* Right — Create button + user avatar */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/studio/upload")}
          className="flex items-center gap-2 bg-[#272727] hover:bg-[#3f3f3f] text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
        >
          <Plus size={18} />
          <span className="hidden sm:inline">CREATE</span>
        </button>

        {/* User avatar dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="w-8 h-8 rounded-full overflow-hidden border-2 border-transparent hover:border-[#3ea6ff] transition-colors"
          >
            {user?.avatar ? (
              <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-[#cc0000] flex items-center justify-center text-white text-sm font-bold">
                {user?.username?.charAt(0).toUpperCase() || "U"}
              </div>
            )}
          </button>

          {showMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)} />
              <div className="absolute right-0 top-11 bg-[#282828] border border-[#303030] rounded-xl shadow-xl w-64 py-2 z-50">
                <div className="px-4 py-3 border-b border-[#303030]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                      {user?.avatar ? (
                        <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-[#cc0000] flex items-center justify-center text-white font-bold">
                          {user?.username?.charAt(0).toUpperCase() || "U"}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-white truncate">{user?.username}</p>
                      <p className="text-xs text-[#aaa] truncate">{user?.email}</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setShowMenu(false)
                    navigate("/")
                  }}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#3f3f3f] text-sm text-white flex items-center gap-3"
                >
                  <User size={18} className="text-[#aaa]" />
                  Back to YouTube
                </button>

                <button
                  onClick={() => {
                    setShowMenu(false)
                    handleLogout()
                  }}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#3f3f3f] text-sm text-[#aaa] flex items-center gap-3"
                >
                  <LogOut size={18} />
                  Sign out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default StudioHeader
