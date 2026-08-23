import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Camera, Save, CheckCircle } from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { getChannel, updateChannel, uploadBanner, uploadAvatar } from "../api/studioApi"

function StudioChannel() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState("branding") // "branding" or "basic"
  const [channel, setChannel] = useState(null)
  const [loading, setLoading] = useState(true)

  // Branding tab state
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState(null)
  const [bannerFile, setBannerFile] = useState(null)
  const [bannerPreview, setBannerPreview] = useState(null)
  const [brandingSaving, setBrandingSaving] = useState(false)
  const [brandingSuccess, setBrandingSuccess] = useState(false)

  // Basic info tab state
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [basicSaving, setBasicSaving] = useState(false)
  const [basicSuccess, setBasicSuccess] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (user?.channelId) {
      const channelId = typeof user.channelId === "object" ? user.channelId._id : user.channelId
      getChannel(channelId)
        .then((res) => {
          setChannel(res.data)
          setName(res.data.name || "")
          setDescription(res.data.description || "")
          setAvatarPreview(user?.avatar)
          setBannerPreview(res.data.banner)
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [user])

  const handleAvatarSelect = (file) => {
    if (!file) return
    setAvatarFile(file)
    setAvatarPreview(URL.createObjectURL(file))
  }

  const handleBannerSelect = (file) => {
    if (!file) return
    setBannerFile(file)
    setBannerPreview(URL.createObjectURL(file))
  }

  const handleBrandingSave = async () => {
    setBrandingSaving(true)
    setError("")
    setBrandingSuccess(false)

    try {
      const channelId = typeof user.channelId === "object" ? user.channelId._id : user.channelId

      if (avatarFile) {
        await uploadAvatar(avatarFile)
      }
      if (bannerFile) {
        await uploadBanner(channelId, bannerFile)
      }

      setBrandingSuccess(true)
      setAvatarFile(null)
      setBannerFile(null)
      setTimeout(() => setBrandingSuccess(false), 3000)
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save branding")
    } finally {
      setBrandingSaving(false)
    }
  }

  const handleBasicSave = async () => {
    setBasicSaving(true)
    setError("")
    setBasicSuccess(false)

    try {
      const channelId = typeof user.channelId === "object" ? user.channelId._id : user.channelId
      await updateChannel(channelId, { name, description })
      setBasicSuccess(true)
      setTimeout(() => setBasicSuccess(false), 3000)
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save channel info")
    } finally {
      setBasicSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#3ea6ff] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!user?.channelId) {
    return (
      <div className="text-center py-20">
        <p className="text-[#aaa]">You need to create a channel first.</p>
        <button
          onClick={() => navigate("/studio/create-channel")}
          className="text-[#3ea6ff] text-sm mt-4 hover:underline"
        >
          Create channel
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Tabs */}
      <div className="flex border-b border-[#303030] mb-8">
        {["branding", "basic"].map((t) => (
          <button
            key={t}
            onClick={() => { setTab(t); setError("") }}
            className={`px-6 py-3 text-sm font-medium transition-colors relative ${
              tab === t ? "text-white" : "text-[#aaa] hover:text-white"
            }`}
          >
            {t === "branding" ? "Branding" : "Basic info"}
            {tab === t && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#3ea6ff]" />
            )}
          </button>
        ))}
      </div>

      {error && (
        <div className="text-red-400 text-sm bg-red-900/20 px-4 py-3 rounded-lg mb-6">{error}</div>
      )}

      {/* Branding tab */}
      {tab === "branding" && (
        <div className="space-y-8">
          {/* Profile picture */}
          <div>
            <h3 className="text-base font-medium mb-1">Profile picture</h3>
            <p className="text-sm text-[#aaa] mb-4">
              Your profile picture will appear where your channel is presented on YouTube.
            </p>
            <div className="flex items-center gap-6">
              <div className="relative group">
                <img
                  src={avatarPreview || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.username || "U")}&background=cc0000&color=fff&size=120`}
                  alt="Avatar"
                  className="w-28 h-28 rounded-full object-cover bg-[#272727]"
                />
                <label className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                  <Camera size={24} className="text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleAvatarSelect(e.target.files[0])}
                  />
                </label>
              </div>
              <div>
                <p className="text-sm">
                  {avatarFile ? avatarFile.name : "Upload a picture"}
                </p>
                <p className="text-xs text-[#aaa] mt-1">Recommended: 800x800 px</p>
              </div>
            </div>
          </div>

          {/* Banner */}
          <div>
            <h3 className="text-base font-medium mb-1">Banner image</h3>
            <p className="text-sm text-[#aaa] mb-4">
              This image will appear across the top of your channel.
            </p>
            <div className="relative group rounded-xl overflow-hidden bg-[#272727] aspect-[6.2/1] max-h-[200px]">
              {bannerPreview ? (
                <img src={bannerPreview} alt="Banner" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#3f3f3f]">
                  <Camera size={40} />
                </div>
              )}
              <label className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                <div className="flex items-center gap-2 text-white font-medium">
                  <Camera size={20} />
                  <span>Change banner</span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleBannerSelect(e.target.files[0])}
                />
              </label>
            </div>
            <p className="text-xs text-[#aaa] mt-2">Recommended: 2560x1440 px</p>
          </div>

          <button
            onClick={handleBrandingSave}
            disabled={brandingSaving || (!avatarFile && !bannerFile)}
            className="flex items-center gap-2 bg-[#3ea6ff] hover:bg-[#65b8ff] disabled:bg-[#3f3f3f] disabled:text-[#717171] text-[#0f0f0f] font-medium px-6 py-2.5 rounded-full transition-colors"
          >
            {brandingSuccess ? (
              <><CheckCircle size={16} /> Saved!</>
            ) : (
              <><Save size={16} /> {brandingSaving ? "Saving..." : "Publish"}</>
            )}
          </button>
        </div>
      )}

      {/* Basic info tab */}
      {tab === "basic" && (
        <div className="space-y-6">
          <div>
            <label className="block text-sm text-[#aaa] mb-1.5">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={50}
              className="w-full bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#3ea6ff]"
              placeholder="Your channel name"
            />
            <p className="text-xs text-[#717171] mt-1">
              Choose a channel name that represents you and your content.
            </p>
          </div>

          <div>
            <label className="block text-sm text-[#aaa] mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              maxLength={1000}
              className="w-full bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#3ea6ff] resize-none"
              placeholder="Tell viewers about your channel"
            />
            <p className="text-xs text-[#717171] mt-1 text-right">{description.length}/1000</p>
          </div>

          <div>
            <label className="block text-sm text-[#aaa] mb-1.5">Handle</label>
            <div className="bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-[#717171]">
              @{user?.username || "handle"}
            </div>
            <p className="text-xs text-[#717171] mt-1">Your unique handle on YouTube.</p>
          </div>

          <button
            onClick={handleBasicSave}
            disabled={basicSaving}
            className="flex items-center gap-2 bg-[#3ea6ff] hover:bg-[#65b8ff] disabled:bg-[#3f3f3f] disabled:text-[#717171] text-[#0f0f0f] font-medium px-6 py-2.5 rounded-full transition-colors"
          >
            {basicSuccess ? (
              <><CheckCircle size={16} /> Saved!</>
            ) : (
              <><Save size={16} /> {basicSaving ? "Saving..." : "Publish"}</>
            )}
          </button>
        </div>
      )}
    </div>
  )
}

export default StudioChannel
