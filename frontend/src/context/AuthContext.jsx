import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { loginUser, registerUser, getCurrentUser } from "../services/authService"

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Auto-login from stored token on mount
  useEffect(() => {
    const token = localStorage.getItem("token")

    if (token) {
      getCurrentUser()
        .then((userData) => {
          setUser(userData)
        })
        .catch(() => {
          localStorage.removeItem("token")
          localStorage.removeItem("user")
        })
        .finally(() => {
          setLoading(false)
        })
    } else {
      setLoading(false)
    }
  }, [])

  const login = useCallback(async (email, password) => {
    const data = await loginUser({ email, password })
    localStorage.setItem("token", data.token)
    localStorage.setItem("user", JSON.stringify(data))

    // Fetch full user profile
    const fullUser = await getCurrentUser()
    setUser(fullUser)

    return data
  }, [])

  const register = useCallback(async (username, email, password) => {
    const data = await registerUser({ username, email, password })
    localStorage.setItem("token", data.token)
    localStorage.setItem("user", JSON.stringify(data))

    // Fetch full user profile
    const fullUser = await getCurrentUser()
    setUser(fullUser)

    return data
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
