import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Film, Eye, Users, MessageSquare, Upload, ArrowRight } from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { getChannel, getMyVideos } from "../api/studioApi"

function StudioDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [channel, setChannel] = useState(null)
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?.channelId) {
      setLoading(false)
      return
    }

    const fetchData = async () => {
      try {
        const channelId = typeof user.channelId === "object" ? user.channelId._id : user.channelId
        const [channelRes, videosRes] = await Promise.all([
          getChannel(channelId),
          getMyVideos(user._id),
        ])
        setChannel(channelRes.data)
        setVideos(videosRes.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#3ea6ff] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  // No channel — show create CTA
  if (!user?.channelId) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="bg-[#1f1f1f] rounded-xl p-12 text-center max-w-lg">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#272727] flex items-center justify-center">
            <Film size={40} className="text-[#aaa]" />
          </div>
          <h2 className="text-2xl font-medium mb-3">Create your channel</h2>
          <p className="text-[#aaa] mb-8">
            Get started by creating your channel. You'll be able to upload videos, manage your
            content, and grow your audience.
          </p>
          <button
            onClick={() => navigate("/studio/create-channel")}
            className="bg-[#3ea6ff] hover:bg-[#65b8ff] text-[#0f0f0f] font-medium px-8 py-3 rounded-full transition-colors"
          >
            Get started
          </button>
        </div>
      </div>
    )
  }

  const totalViews = videos.reduce((sum, v) => sum + (v.viewsCount || 0), 0)
  const totalLikes = videos.reduce((sum, v) => sum + (v.likesCount || 0), 0)
  const totalComments = videos.reduce((sum, v) => sum + (v.commentsCount || 0), 0)
  const recentVideos = videos.slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Stats cards row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Film} label="Videos" value={channel?.videosCount || 0} color="text-[#3ea6ff]" />
        <StatCard icon={Eye} label="Views" value={totalViews} color="text-[#3ea6ff]" />
        <StatCard icon={Users} label="Subscribers" value={channel?.subscribersCount || 0} color="text-[#3ea6ff]" />
        <StatCard icon={MessageSquare} label="Comments" value={totalComments} color="text-[#3ea6ff]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Channel card */}
        <div className="bg-[#1f1f1f] rounded-xl p-6">
          <h3 className="text-base font-medium mb-4 text-[#aaa]">Your channel</h3>
          <div className="flex flex-col items-center text-center">
            <img
              src={
                user?.avatar ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.username || "U")}&background=cc0000&color=fff&size=120`
              }
              alt={user?.username}
              className="w-24 h-24 rounded-full object-cover mb-4"
            />
            <p className="text-lg font-medium">{channel?.name || user?.username}</p>
            <p className="text-sm text-[#aaa] mt-1">
              {channel?.subscribersCount || 0} subscribers
            </p>
            <p className="text-sm text-[#aaa]">{channel?.videosCount || 0} videos</p>
            <button
              onClick={() => navigate("/studio/content")}
              className="mt-4 text-[#3ea6ff] hover:text-[#65b8ff] text-sm font-medium flex items-center gap-1"
            >
              Manage videos <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Latest video performance */}
        <div className="bg-[#1f1f1f] rounded-xl p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-medium text-[#aaa]">Latest video performance</h3>
            <button
              onClick={() => navigate("/studio/content")}
              className="text-[#3ea6ff] hover:text-[#65b8ff] text-sm font-medium"
            >
              GO TO VIDEOS
            </button>
          </div>

          {recentVideos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Upload size={48} className="text-[#3f3f3f] mb-4" />
              <p className="text-[#aaa] mb-2">No videos yet</p>
              <p className="text-sm text-[#717171] mb-6">Upload your first video to see performance stats</p>
              <button
                onClick={() => navigate("/studio/upload")}
                className="bg-[#3ea6ff] hover:bg-[#65b8ff] text-[#0f0f0f] font-medium px-6 py-2.5 rounded-full transition-colors flex items-center gap-2"
              >
                <Upload size={16} /> Upload video
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {recentVideos.map((video) => (
                <button
                  key={video._id}
                  onClick={() => navigate(`/studio/video/${video._id}`)}
                  className="w-full flex items-center gap-4 p-2 rounded-lg hover:bg-[#272727] transition-colors text-left"
                >
                  <img
                    src={video.thumbnail || "https://picsum.photos/seed/default/160/90"}
                    alt={video.title}
                    className="w-[120px] h-[68px] rounded-lg object-cover shrink-0 bg-[#272727]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{video.title}</p>
                    <p className="text-xs text-[#aaa] mt-1">
                      {new Date(video.uploadDate || video.createdAt).toLocaleDateString()}
                    </p>
                    <div className="flex items-center gap-4 mt-1 text-xs text-[#aaa]">
                      <span>{(video.viewsCount || 0).toLocaleString()} views</span>
                      <span className="flex items-center gap-1">
                        <span className="text-[#aaa]">&#9650;</span> {video.likesCount || 0}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare size={12} /> {video.commentsCount || 0}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-[#1f1f1f] rounded-xl p-5 flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-[#272727] flex items-center justify-center shrink-0">
        <Icon size={22} className={color} />
      </div>
      <div>
        <p className="text-xs text-[#aaa] uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-bold mt-0.5">{typeof value === "number" ? value.toLocaleString() : value}</p>
      </div>
    </div>
  )
}

export default StudioDashboard
