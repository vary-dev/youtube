import { Link } from "react-router-dom"
import { Mail, Lock } from "lucide-react"

function Login() {
  return (
    <div className="w-full max-w-md">

      <div className="bg-white border rounded-2xl p-8 shadow-sm">

        {/* Heading */}
        <div className="text-center mb-8">

          <div className="mx-auto w-12 h-12 bg-red-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
            ▶
          </div>

          <h1 className="text-2xl font-bold mt-4">
            Welcome back
          </h1>

          <p className="text-gray-500 mt-2">
            Sign in to continue
          </p>

        </div>

        {/* Form */}
        <form className="space-y-5">

          {/* Email */}
          <div>

            <label className="block text-sm font-medium mb-2">
              Email
            </label>

            <div className="relative">

              <Mail
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full h-11 border rounded-lg pl-10 pr-4 outline-none focus:border-blue-500"
              />

            </div>

          </div>

          {/* Password */}
          <div>

            <div className="flex justify-between mb-2">

              <label className="text-sm font-medium">
                Password
              </label>

              <button
                type="button"
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot password?
              </button>

            </div>

            <div className="relative">

              <Lock
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full h-11 border rounded-lg pl-10 pr-4 outline-none focus:border-blue-500"
              />

            </div>

          </div>

          <button
            type="submit"
            className="w-full h-11 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Sign in
          </button>

        </form>

        {/* Register */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-red-600 font-semibold hover:underline"
          >
            Create account
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Login