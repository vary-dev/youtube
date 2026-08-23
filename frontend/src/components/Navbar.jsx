import { useState } from "react"
import { User, MonitorPlay, Menu, Search, Moon, Sun } from "lucide-react"
import { useNavigate } from "react-router-dom"

import { useTheme } from "../context/ThemeContext"
import { useAuth } from "../context/AuthContext"

function Navbar({ onMenuClick }) {
  const navigate = useNavigate()
  const { darkMode, mode, setThemeMode } = useTheme()
  const { user, isAuthenticated, logout } = useAuth()

  const [search, setSearch] = useState("")
  const [showMenu, setShowMenu] = useState(false)
  const [themeMenu, setThemeMenu] = useState(false)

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
    <header className="h-16 border-b border-gray-200 bg-white/95 dark:border-white/10 dark:bg-[#0f0f0f]/95 backdrop-blur flex items-center px-3 sm:px-5 gap-2 sm:gap-4 sticky top-0 z-50">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-4 min-w-fit">

        {/* Menu */}
        <button onClick={onMenuClick} aria-label="Open navigation menu" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500">
          <Menu size={22} />
        </button>

        {/* YouTube Logo */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-1"
        >
          <div className="bg-red-600 text-white px-2 py-1 rounded-lg font-bold text-sm">
            YT
          </div>

          <span className="hidden sm:inline text-xl font-bold tracking-tight">
            YouTube
          </span>
        </button>

      </div>


      {/* CENTER — SEARCH */}
      <div className="flex-1 flex justify-center min-w-0">

        <form
          onSubmit={handleSearch}
          className="flex w-full max-w-2xl"
        >

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search"
            className="flex-1 min-w-0 h-10 border border-gray-300 dark:border-white/20 dark:bg-white/5 rounded-l-full px-4 sm:px-5 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            aria-label="Search"
            className="w-12 sm:w-16 h-10 border border-l-0 border-gray-300 dark:border-white/20 rounded-r-full bg-gray-50 dark:bg-white/10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-white/20"
          >
            <Search size={20} />
          </button>

        </form>

      </div>


      {/* RIGHT SIDE */}
      <div className="flex items-center gap-2 min-w-fit">

        {/* Dark Mode */}
        <div className="relative">
          <button onClick={() => setThemeMenu((open) => !open)} aria-haspopup="menu" aria-expanded={themeMenu} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10" title="Theme settings">
            {darkMode ? <Sun size={21} /> : <Moon size={21} />}
          </button>
          {themeMenu && <div role="menu" className="absolute right-0 top-12 w-36 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#202020] p-1 shadow-xl">
            {["system", "light", "dark"].map((theme) => <button key={theme} role="menuitemradio" aria-checked={mode === theme} onClick={() => { setThemeMode(theme); setThemeMenu(false) }} className="w-full text-left px-3 py-2 rounded-lg text-sm capitalize hover:bg-gray-100 dark:hover:bg-white/10">{theme}{mode === theme ? "  •" : ""}</button>)}
          </div>}
        </div>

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
                <div className="absolute right-0 top-12 bg-white dark:bg-[#202020] border border-gray-200 dark:border-white/10 rounded-xl shadow-lg w-56 py-2 z-50">
                  <div className="px-4 py-3 border-b border-gray-200 dark:border-white/10">
                    <p className="font-semibold">{user?.username}</p>
                    <p className="text-sm text-gray-500">{user?.email}</p>
                  </div>

                  {user?.channelId && (
                    <button
                      onClick={() => {
                        setShowMenu(false)
                        navigate(`/channel/${user.channelId._id || user.channelId}`)
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-white/10 text-sm"
                    >
                      Your channel
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setShowMenu(false)
                      navigate("/studio")
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-white/10 text-sm flex items-center gap-2"
                  >
                    <MonitorPlay size={16} className="text-gray-500" />
                    YouTube Studio
                  </button>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-white/10 text-sm text-red-600"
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
