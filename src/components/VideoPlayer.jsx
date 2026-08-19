function VideoPlayer({ video }) {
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