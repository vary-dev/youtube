import { useState } from "react"
import { useNavigate } from "react-router-dom"

import {
  Menu,
  Search,
  Mic,
  Video,
  Bell,
  User,
  Moon,
  Sun,
} from "lucide-react"

import { useTheme } from "../context/ThemeContext"

function Navbar() {
  const navigate = useNavigate()

  const [search, setSearch] = useState("")

  const { darkMode, toggleTheme } = useTheme()

  const handleSearch = (event) => {
    event.preventDefault()

    const query = search.trim()

    if (!query) {
      return
    }

    navigate(`/search?q=${encodeURIComponent(query)}`)
  }

  return (
    <header className="h-16 border-b bg-white flex items-center px-4 gap-4 sticky top-0 z-50">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-4 min-w-fit">

        {/* Menu */}
        <button
          className="p-2 rounded-full hover:bg-gray-100"
        >
          <Menu size={24} />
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
            <Search size={22} />
          </button>

        </form>


        {/* Microphone */}
        <button
          className="ml-3 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
        >
          <Mic size={20} />
        </button>

      </div>


      {/* RIGHT SIDE */}
      <div className="flex items-center gap-2 min-w-fit">

        {/* Upload */}
        <button
          className="p-2 rounded-full hover:bg-gray-100"
          title="Create"
        >
          <Video size={22} />
        </button>


        {/* Dark Mode */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-100"
          title={darkMode ? "Light mode" : "Dark mode"}
        >
          {darkMode ? (
            <Sun size={22} />
          ) : (
            <Moon size={22} />
          )}
        </button>


        {/* Notifications */}
        <button
          className="p-2 rounded-full hover:bg-gray-100"
          title="Notifications"
        >
          <Bell size={22} />
        </button>


        {/* User */}
        <button
          onClick={() => navigate("/login")}
          className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center"
          title="Sign in"
        >
          <User size={20} />
        </button>

      </div>

    </header>
  )
}

export default Navbar