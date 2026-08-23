function VideoPlayer({ video }) {
  // For YouTube embeds, use an iframe
  if (video.sourceType === "youtube") {
    // Convert YouTube URLs to embed format
    let embedUrl = video.videoUrl

    // Handle various YouTube URL formats
    if (embedUrl.includes("youtube.com/watch?v=")) {
      const videoId = embedUrl.split("v=")[1]?.split("&")[0]
      embedUrl = `https://www.youtube.com/embed/${videoId}`
    } else if (embedUrl.includes("youtu.be/")) {
      const videoId = embedUrl.split("youtu.be/")[1]?.split("?")[0]
      embedUrl = `https://www.youtube.com/embed/${videoId}`
    } else if (!embedUrl.includes("/embed/")) {
      // Already an embed URL or unknown format
    }

    return (
      <div className="w-full aspect-video bg-black rounded-xl overflow-hidden">
        <iframe
          className="w-full h-full"
          src={embedUrl}
          title={video.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  // For Cloudinary uploads, use the video element
  return (
    <div className="w-full aspect-video bg-black rounded-xl overflow-hidden">
      <video
        className="w-full h-full object-contain"
        controls
        poster={video.thumbnail}
      >
        <source src={video.videoUrl} type="video/mp4" />
        Your browser does not support video playback.
      </video>
    </div>
  )
}

export default VideoPlayer
