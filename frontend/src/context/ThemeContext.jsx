import { createContext, useContext, useEffect, useState } from "react"

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => localStorage.getItem("themeMode") || "system")
  const [systemDark, setSystemDark] = useState(() => window.matchMedia?.("(prefers-color-scheme: dark)").matches || false)
  const darkMode = mode === "dark" || (mode === "system" && systemDark)

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const update = (event) => setSystemDark(event.matches)
    media.addEventListener?.("change", update)
    return () => media.removeEventListener?.("change", update)
  }, [])

  useEffect(() => {
    localStorage.setItem("themeMode", mode)
    document.documentElement.classList.toggle("dark", darkMode)
    document.documentElement.style.colorScheme = darkMode ? "dark" : "light"
  }, [darkMode, mode])

  const setThemeMode = (nextMode) => setMode(nextMode)
  const toggleTheme = () => setMode(darkMode ? "light" : "dark")

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        mode,
        setThemeMode,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}