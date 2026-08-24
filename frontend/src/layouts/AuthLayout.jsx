import { Outlet, Link } from "react-router-dom"

function AuthLayout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f0f0f] transition-colors">

      {/* Logo */}
      <header className="h-16 border-b border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f0f0f] flex items-center px-6">
        <Link
          to="/"
          className="flex items-center gap-1"
        >
          <div className="bg-red-600 text-white px-2 py-1 rounded-lg font-bold">
            ▶
          </div>

          <span className="text-xl font-bold text-gray-950 dark:text-gray-100">
            YouTube
          </span>
        </Link>
      </header>

      {/* Auth page */}
      <main className="flex justify-center px-4 py-12">
        <Outlet />
      </main>

    </div>
  )
}

export default AuthLayout