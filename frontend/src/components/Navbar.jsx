import { useState } from "react"
import { User, MonitorPlay } from "lucide-react"
import { useNavigate } from "react-router-dom"

import { useTheme } from "../context/ThemeContext"
import { useAuth } from "../context/AuthContext"

function Navbar() {
  const navigate = useNavigate()
  const { darkMode, toggleTheme } = useTheme()
  const { user, isAuthenticated, logout } = useAuth()

  const [search, setSearch] = useState("")
  const [showMenu, setShowMenu] = useState(false)

  const handleSearch = (event) => {
    event.preventDefault()

    const query = search.trim()

    if (!query) {
      return
    }

    navigate(`/search?q=${encodeURIComponent(query)}`)
  }

  const handleLogout = () => {
    logout()
    setShowMenu(false)
    navigate("/")
  }

  return (
    <header className="h-16 border-b bg-white flex items-center px-4 gap-4 sticky top-0 z-50">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-4 min-w-fit">

        {/* Menu */}
        <button
          className="p-2 rounded-full hover:bg-gray-100"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>

        {/* YouTube Logo */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-1"
        >
          <div className="bg-red-600 text-white px-2 py-1 rounded-lg font-bold">
            ▶
          </div>

          <span className="text-xl font-bold tracking-tight">
            YouTube
          </span>
        </button>

      </div>


      {/* CENTER — SEARCH */}
      <div className="flex-1 flex justify-center">

        <form
          onSubmit={handleSearch}
          className="flex w-full max-w-2xl"
        >

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search"
            className="flex-1 h-10 border border-gray-300 rounded-l-full px-5 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-16 h-10 border border-l-0 border-gray-300 rounded-r-full bg-gray-50 flex items-center justify-center hover:bg-gray-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </button>

        </form>

      </div>


      {/* RIGHT SIDE */}
      <div className="flex items-center gap-2 min-w-fit">

        {/* Dark Mode */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-100"
          title={darkMode ? "Light mode" : "Dark mode"}
        >
          {darkMode ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          )}
        </button>

        {isAuthenticated ? (
          <>
            {/* User avatar with dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="w-9 h-9 rounded-full overflow-hidden border-2 border-transparent hover:border-blue-500"
                title={user?.username}
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    {user?.username?.charAt(0).toUpperCase() || "U"}
                  </div>
                )}
              </button>

              {showMenu && (
                <div className="absolute right-0 top-12 bg-white border rounded-xl shadow-lg w-56 py-2 z-50">
                  <div className="px-4 py-3 border-b">
                    <p className="font-semibold">{user?.username}</p>
                    <p className="text-sm text-gray-500">{user?.email}</p>
                  </div>

                  {user?.channelId && (
                    <button
                      onClick={() => {
                        setShowMenu(false)
                        navigate(`/channel/${user.channelId._id || user.channelId}`)
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    >
                      Your channel
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setShowMenu(false)
                      navigate("/studio")
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm flex items-center gap-2"
                  >
                    <MonitorPlay size={16} className="text-gray-500" />
                    YouTube Studio
                  </button>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-600"
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          /* Sign in button */
          <button
            onClick={() => navigate("/login")}
            className="flex items-center gap-2 text-blue-600 border border-blue-600 px-3 py-1.5 rounded-full hover:bg-blue-50 text-sm font-medium"
          >
            <User size={20} />
            <span>Sign in</span>
          </button>
        )}

      </div>

    </header>
  )
}

export default Navbar
