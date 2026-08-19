import { Outlet, Link } from "react-router-dom"

function AuthLayout() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Logo */}
      <header className="h-16 border-b bg-white flex items-center px-6">
        <Link
          to="/"
          className="flex items-center gap-1"
        >
          <div className="bg-red-600 text-white px-2 py-1 rounded-lg font-bold">
            ▶
          </div>

          <span className="text-xl font-bold">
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