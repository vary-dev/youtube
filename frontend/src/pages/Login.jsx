import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Mail, Lock } from "lucide-react"

import { useAuth } from "../context/AuthContext"

function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError("")
    setLoading(true)

    try {
      await login(email, password)
      navigate("/")
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md">

      <div className="bg-white dark:bg-[#181818] border border-gray-200 dark:border-white/10 rounded-2xl p-8 shadow-sm">

        {/* Heading */}
        <div className="text-center mb-8">

          <div className="mx-auto w-12 h-12 bg-red-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
            ▶
          </div>

          <h1 className="text-2xl font-bold mt-4 text-gray-950 dark:text-gray-100">
            Welcome back
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Sign in to continue
          </p>

        </div>

        {/* Error message */}
        {error && (
          <div className="bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 text-sm rounded-lg p-3 mb-4">
            {error}
          </div>
        )}

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>

          {/* Email */}
          <div>

            <label className="block text-sm font-medium mb-2 text-gray-950 dark:text-gray-100">
              Email
            </label>

            <div className="relative">

              <Mail
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
                className="w-full h-11 border border-gray-300 dark:border-white/10 rounded-lg pl-10 pr-4 outline-none bg-white dark:bg-[#0f0f0f] text-gray-950 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500"
              />

            </div>

          </div>

          {/* Password */}
          <div>

            <div className="flex justify-between mb-2">

              <label className="text-sm font-medium text-gray-950 dark:text-gray-100">
                Password
              </label>

              <button
                type="button"
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                Forgot password?
              </button>

            </div>

            <div className="relative">

              <Lock
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
              />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="w-full h-11 border border-gray-300 dark:border-white/10 rounded-lg pl-10 pr-4 outline-none bg-white dark:bg-[#0f0f0f] text-gray-950 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500"
              />

            </div>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

        </form>

        {/* Register */}
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-red-600 dark:text-red-400 font-semibold hover:underline"
          >
            Create account
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Login
