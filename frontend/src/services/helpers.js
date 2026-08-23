// Format view count: 1200 → "1.2K", 1200000 → "1.2M"
export const formatViews = (count) => {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  }

  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(1).replace(/\.0$/, "")}K`
  }

  return String(count)
}

// Format time ago: Date → "2 days ago", "1 week ago"
export const formatTimeAgo = (dateString) => {
  const date = new Date(dateString)
  const now = new Date()
  const seconds = Math.floor((now - date) / 1000)

  const intervals = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "week", seconds: 604800 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
  ]

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds)

    if (count >= 1) {
      return `${count} ${interval.label}${count > 1 ? "s" : ""} ago`
    }
  }

  return "Just now"
}

// Format duration: seconds → "18:42" or "1:02:30"
export const formatDuration = (totalSeconds) => {
  if (!totalSeconds) return "0:00"

  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  const pad = (n) => String(n).padStart(2, "0")

  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`
  }

  return `${minutes}:${pad(seconds)}`
}

// Format subscriber count: 1500000 → "1.5M subscribers"
export const formatSubscribers = (count) => {
  return `${formatViews(count)} subscribers`
}

// Map backend video object to frontend-friendly shape
export const mapVideo = (video) => {
  if (!video) return null

  return {
    id: video._id,
    title: video.title,
    description: video.description || "",
    thumbnail: video.thumbnail || "https://picsum.photos/seed/default/640/360",
    videoUrl: video.videoUrl,
    sourceType: video.sourceType || "youtube",
    duration: formatDuration(video.duration),
    durationSeconds: video.duration || 0,
    views: formatViews(video.viewsCount || 0),
    viewsCount: video.viewsCount || 0,
    likesCount: video.likesCount || 0,
    commentsCount: video.commentsCount || 0,
    uploaded: formatTimeAgo(video.uploadDate || video.createdAt),
    uploadDate: video.uploadDate || video.createdAt,
    category: video.category || "General",
    tags: video.tags || [],
    // Channel info (populated or fallback)
    channel: video.channel?.name || "Unknown Channel",
    channelId: video.channel?._id || "",
    channelAvatar: video.uploader?.avatar || "https://i.pravatar.cc/100",
    channelSubscribers: video.channel?.subscribersCount || 0,
    // Uploader info
    uploader: video.uploader?.username || "",
    uploaderId: video.uploader?._id || "",
    uploaderAvatar: video.uploader?.avatar || "",
  }
}
