import { useEffect, useRef } from "react";
import { Home, PlaySquare, History, Clock, ThumbsUp, User, X } from "lucide-react";
import { Link } from "react-router-dom";

function Sidebar({ open, onClose }) {
  const closeButton = useRef(null)
  useEffect(() => {
    if (!open) return undefined
    closeButton.current?.focus()
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose()
      if (event.key === "Tab") {
        const focusable = [...document.querySelectorAll('[role="dialog"] button, [role="dialog"] a')]
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [open, onClose])

  const links = [
    ["/", "Home", Home], ["/shorts", "Shorts", PlaySquare], ["/subscriptions", "Subscriptions", User],
    ["/history", "History", History], ["/watch-later", "Watch later", Clock], ["/liked-videos", "Liked videos", ThumbsUp],
  ]
  const navigation = <nav className="space-y-1">{links.map(([to, label, Icon], index) => (
    <Link key={to} to={to} onClick={onClose} className={`w-full flex items-center gap-5 px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 ${index === 0 ? "bg-gray-100 dark:bg-white/10 font-medium" : ""}`}>
      <Icon size={21} /><span>{label}</span>
    </Link>
  ))}</nav>

  return (
    <>
      <aside className="hidden lg:block w-60 shrink-0 min-h-[calc(100vh-4rem)] border-r border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f0f0f] p-3">{navigation}</aside>
      {open && <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
        <button className="absolute inset-0 bg-black/50 cursor-default" aria-label="Close navigation menu" onClick={onClose} />
        <aside className="relative h-full w-72 max-w-[85vw] bg-white dark:bg-[#181818] p-4 shadow-2xl animate-[slideIn_.2s_ease-out]">
          <button ref={closeButton} onClick={onClose} aria-label="Close navigation menu" className="mb-5 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10"><X size={22} /></button>
          {navigation}
        </aside>
      </div>}
    </>
  );
}

export default Sidebar;
