import { BarChart3 } from "lucide-react"

function StudioAnalytics() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-24 h-24 rounded-full bg-[#272727] flex items-center justify-center mb-6">
        <BarChart3 size={48} className="text-[#3ea6ff]" />
      </div>
      <h2 className="text-2xl font-medium mb-3">Analytics</h2>
      <p className="text-[#aaa] max-w-md">
        Channel analytics will be available once your channel has enough data.
        Track views, watch time, audience retention, and more.
      </p>
      <p className="text-sm text-[#717171] mt-4">Coming soon</p>
    </div>
  )
}

export default StudioAnalytics
