import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Film, CheckCircle } from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { createChannel } from "../api/studioApi"

function StudioCreateChannel() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError("Channel name is required")
      return
    }

    setLoading(true)
    setError("")

    try {
      await createChannel({ name: name.trim(), description: description.trim() })
      // Reload page to get updated user with channelId
      window.location.reload()
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create channel")
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="bg-[#1f1f1f] rounded-2xl p-10 max-w-lg w-full">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#272727] flex items-center justify-center">
            <Film size={40} className="text-[#3ea6ff]" />
          </div>
          <h2 className="text-2xl font-medium mb-2">Create your channel</h2>
          <p className="text-sm text-[#aaa]">
            Welcome, {user?.username}! Choose a name for your channel.
            You can always change it later.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm text-[#aaa] mb-1.5">Channel name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={50}
              placeholder={user?.username + "'s channel"}
              className="w-full bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#3ea6ff]"
              required
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm text-[#aaa] mb-1.5">Description (optional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              maxLength={500}
              placeholder="Tell people what your channel is about"
              className="w-full bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#3ea6ff] resize-none"
            />
          </div>

          {error && (
            <div className="text-red-400 text-sm bg-red-900/20 px-4 py-3 rounded-lg">{error}</div>
          )}

          <button
            type="submit"
            disabled={loading || !name.trim()}
            className="w-full flex items-center justify-center gap-2 bg-[#3ea6ff] hover:bg-[#65b8ff] disabled:bg-[#3f3f3f] disabled:text-[#717171] text-[#0f0f0f] font-medium py-3 rounded-full transition-colors"
          >
            {loading ? (
              <>Creating...</>
            ) : (
              <>
                <CheckCircle size={18} /> Create channel
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}

export default StudioCreateChannel
