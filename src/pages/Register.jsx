import { Link } from "react-router-dom"
import { Mail, Lock, User } from "lucide-react"

function Register() {
  return (
    <div className="w-full max-w-md">

      <div className="bg-white border rounded-2xl p-8 shadow-sm">

        {/* Heading */}
        <div className="text-center mb-8">

          <div className="mx-auto w-12 h-12 bg-red-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
            ▶
          </div>

          <h1 className="text-2xl font-bold mt-4">
            Create your account
          </h1>

          <p className="text-gray-500 mt-2">
            Join our YouTube community
          </p>

        </div>

        {/* Form */}
        <form className="space-y-5">

          {/* Name */}
          <div>

            <label className="block text-sm font-medium mb-2">
              Full name
            </label>

            <div className="relative">

              <User
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full h-11 border rounded-lg pl-10 pr-4 outline-none focus:border-blue-500"
              />

            </div>

          </div>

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

            <label className="block text-sm font-medium mb-2">
              Password
            </label>

            <div className="relative">

              <Lock
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="password"
                placeholder="Create a password"
                className="w-full h-11 border rounded-lg pl-10 pr-4 outline-none focus:border-blue-500"
              />

            </div>

          </div>

          <button
            type="submit"
            className="w-full h-11 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Create account
          </button>

        </form>

        {/* Login */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-red-600 font-semibold hover:underline"
          >
            Sign in
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Register