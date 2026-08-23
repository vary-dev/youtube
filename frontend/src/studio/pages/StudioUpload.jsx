import { useState, useRef, useCallback } from "react"
import { useNavigate } from "react-router-dom"
import { Upload as UploadIcon, Link, X, Image, CheckCircle } from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { uploadVideo } from "../api/studioApi"

const CATEGORIES = [
  "General", "Music", "Gaming", "Education", "Technology",
  "Entertainment", "Sports", "News", "Comedy", "Film",
]

function StudioUpload() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const thumbInputRef = useRef(null)

  const [step, setStep] = useState(1) // 1 = select file, 2 = details
  const [sourceType, setSourceType] = useState("cloudinary")
  const [videoFile, setVideoFile] = useState(null)
  const [youtubeUrl, setYoutubeUrl] = useState("")
  const [thumbnail, setThumbnail] = useState(null)
  const [thumbnailPreview, setThumbnailPreview] = useState(null)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("General")
  const [tags, setTags] = useState("")
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [dragOver, setDragOver] = useState(false)
  const [error, setError] = useState("")

  const handleFileSelect = useCallback((file) => {
    if (!file) return
    if (!file.type.startsWith("video/")) {
      setError("Please select a valid video file")
      return
    }
    if (file.size > 100 * 1024 * 1024) {
      setError("File size must be under 100MB")
      return
    }
    setVideoFile(file)
    setTitle(file.name.replace(/\.[^.]+$/, "").replace(/[_-]/g, " "))
    setError("")
    setStep(2)
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    handleFileSelect(file)
  }, [handleFileSelect])

  const handleThumbnailSelect = (file) => {
    if (!file) return
    setThumbnail(file)
    setThumbnailPreview(URL.createObjectURL(file))
  }

  const handleYoutubeSubmit = () => {
    if (!youtubeUrl.trim()) {
      setError("Please enter a YouTube URL")
      return
    }
    setTitle("")
    setError("")
    setStep(2)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!user?.channelId) {
      setError("You need to create a channel first")
      return
    }
    if (!title.trim()) {
      setError("Title is required")
      return
    }

    setUploading(true)
    setError("")

    const formData = new FormData()
    formData.append("title", title)
    formData.append("description", description)
    formData.append("category", category)
    formData.append("tags", tags)
    formData.append("sourceType", sourceType)

    if (sourceType === "youtube") {
      formData.append("videoUrl", youtubeUrl)
    } else if (sourceType === "cloudinary" && videoFile) {
      formData.append("videoFile", videoFile)
    }

    if (thumbnail) {
      formData.append("thumbnail", thumbnail)
    }

    try {
      // Simulate progress (actual progress would need Axios onUploadProgress)
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => Math.min(prev + Math.random() * 15, 90))
      }, 500)

      await uploadVideo(formData)

      clearInterval(progressInterval)
      setUploadProgress(100)

      setTimeout(() => {
        navigate("/studio/content")
      }, 800)
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed. Please try again.")
      setUploading(false)
      setUploadProgress(0)
    }
  }

  // Step 1: File selection
  if (step === 1) {
    return (
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-medium mb-6">Upload video</h2>

        {/* Source type tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setSourceType("cloudinary")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
              sourceType === "cloudinary"
                ? "bg-[#3ea6ff] text-[#0f0f0f]"
                : "bg-[#272727] text-[#aaa] hover:bg-[#3f3f3f]"
            }`}
          >
            <UploadIcon size={16} /> Upload file
          </button>
          <button
            onClick={() => setSourceType("youtube")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
              sourceType === "youtube"
                ? "bg-[#3ea6ff] text-[#0f0f0f]"
                : "bg-[#272727] text-[#aaa] hover:bg-[#3f3f3f]"
            }`}
          >
            <Link size={16} /> YouTube link
          </button>
        </div>

        {sourceType === "cloudinary" ? (
          /* Drag and drop zone */
          <div
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all ${
              dragOver
                ? "border-[#3ea6ff] bg-[#3ea6ff]/5"
                : "border-[#303030] hover:border-[#3ea6ff]/50 hover:bg-[#1f1f1f]"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => handleFileSelect(e.target.files[0])}
            />
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#272727] flex items-center justify-center">
              <UploadIcon size={48} className="text-[#aaa]" />
            </div>
            <p className="text-lg font-medium mb-2">
              Drag and drop video files to upload
            </p>
            <p className="text-sm text-[#aaa] mb-6">
              Your videos will be stored securely via Cloudinary (max 100MB)
            </p>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click() }}
              className="bg-[#3ea6ff] hover:bg-[#65b8ff] text-[#0f0f0f] font-medium px-8 py-3 rounded-full transition-colors"
            >
              SELECT FILES
            </button>
          </div>
        ) : (
          /* YouTube URL input */
          <div className="bg-[#1f1f1f] rounded-2xl p-8">
            <div className="max-w-lg mx-auto text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#272727] flex items-center justify-center">
                <Link size={48} className="text-[#aaa]" />
              </div>
              <p className="text-lg font-medium mb-4">Paste a YouTube video link</p>
              <div className="flex gap-3">
                <input
                  type="url"
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="flex-1 bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-white placeholder-[#717171] outline-none focus:border-[#3ea6ff]"
                />
                <button
                  onClick={handleYoutubeSubmit}
                  className="bg-[#3ea6ff] hover:bg-[#65b8ff] text-[#0f0f0f] font-medium px-6 py-3 rounded-lg transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 flex items-center gap-2 text-red-400 text-sm bg-red-900/20 px-4 py-3 rounded-lg">
            <X size={16} />
            {error}
          </div>
        )}
      </div>
    )
  }

  // Step 2: Details form
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-medium">Video details</h2>
        <button
          onClick={() => { setStep(1); setError("") }}
          className="text-sm text-[#aaa] hover:text-white flex items-center gap-1"
        >
          <X size={16} /> Cancel
        </button>
      </div>

      {uploading && (
        <div className="mb-6 bg-[#1f1f1f] rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[#aaa]">Uploading...</span>
            <span className="text-sm text-[#3ea6ff]">{Math.round(uploadProgress)}%</span>
          </div>
          <div className="h-2 bg-[#272727] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#3ea6ff] rounded-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
          {uploadProgress >= 100 && (
            <div className="flex items-center gap-2 mt-2 text-green-400 text-sm">
              <CheckCircle size={16} /> Upload complete! Redirecting...
            </div>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column — form fields */}
        <div className="lg:col-span-2 space-y-5">
          <div>
            <label className="block text-sm text-[#aaa] mb-1.5">Title (required)</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              className="w-full bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#3ea6ff] transition-colors"
              placeholder="Add a title that describes your video"
              required
              disabled={uploading}
            />
            <p className="text-xs text-[#717171] mt-1 text-right">{title.length}/100</p>
          </div>

          <div>
            <label className="block text-sm text-[#aaa] mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#3ea6ff] resize-none transition-colors"
              placeholder="Tell viewers about your video"
              disabled={uploading}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-[#aaa] mb-1.5">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#3ea6ff]"
                disabled={uploading}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-[#aaa] mb-1.5">Tags</label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#3ea6ff]"
                placeholder="tutorial, react, coding"
                disabled={uploading}
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-400 text-sm bg-red-900/20 px-4 py-3 rounded-lg">
              <X size={16} /> {error}
            </div>
          )}
        </div>

        {/* Right column — thumbnail + file info */}
        <div className="space-y-5">
          {/* Thumbnail */}
          <div>
            <label className="block text-sm text-[#aaa] mb-1.5">Thumbnail</label>
            <input
              ref={thumbInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleThumbnailSelect(e.target.files[0])}
            />
            <div
              onClick={() => thumbInputRef.current?.click()}
              className="aspect-video bg-[#272727] rounded-xl border-2 border-dashed border-[#303030] hover:border-[#3ea6ff]/50 cursor-pointer flex items-center justify-center overflow-hidden transition-colors"
            >
              {thumbnailPreview ? (
                <img src={thumbnailPreview} alt="Thumbnail" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center py-4">
                  <Image size={24} className="text-[#3f3f3f] mx-auto mb-1" />
                  <p className="text-xs text-[#717171]">Upload thumbnail</p>
                </div>
              )}
            </div>
          </div>

          {/* File info */}
          <div className="bg-[#1f1f1f] rounded-xl p-4">
            <p className="text-xs text-[#aaa] mb-2">File</p>
            {sourceType === "cloudinary" && videoFile ? (
              <div>
                <p className="text-sm truncate">{videoFile.name}</p>
                <p className="text-xs text-[#717171] mt-1">
                  {(videoFile.size / (1024 * 1024)).toFixed(1)} MB
                </p>
              </div>
            ) : (
              <p className="text-sm truncate text-[#aaa]">{youtubeUrl}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={uploading || !title.trim()}
            className="w-full bg-[#3ea6ff] hover:bg-[#65b8ff] disabled:bg-[#3f3f3f] disabled:text-[#717171] text-[#0f0f0f] font-medium py-3 rounded-full transition-colors"
          >
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </form>
    </div>
  )
}

export default StudioUpload
