import { Home, PlaySquare, History, Clock, ThumbsUp, User } from "lucide-react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="hidden md:block w-60 shrink-0 min-h-[calc(100vh-4rem)] border-r bg-white p-3">
      <nav className="space-y-1">
        <Link
          to="/"
          className="w-full flex items-center gap-5 px-4 py-3 rounded-xl bg-gray-100 font-medium"
        >
          <Home size={22} />
          <span>Home</span>
        </Link>
        <Link
          to="/shorts"
          className="w-full flex items-center gap-5 px-4 py-3 rounded-xl hover:bg-gray-100"
        >
          <PlaySquare size={22} />
          <span>Shorts</span>
        </Link>

        <Link
          to="/subscriptions"
          className="w-full flex items-center gap-5 px-4 py-3 rounded-xl hover:bg-gray-100"
        >
          <User size={22} />
          <span>Subscriptions</span>
        </Link>

        <hr className="my-3" />

        <h2 className="px-4 py-2 font-semibold">You</h2>

        <Link
          to="/history"
          className="w-full flex items-center gap-5 px-4 py-3 rounded-xl hover:bg-gray-100"
        >
          <History size={22} />
          <span>History</span>
        </Link>

        <Link
          to="/watch-later"
          className="w-full flex items-center gap-5 px-4 py-3 rounded-xl hover:bg-gray-100"
        >
          <Clock size={22} />
          <span>Watch later</span>
        </Link>

        <Link
          to="/liked-videos"
          className="w-full flex items-center gap-5 px-4 py-3 rounded-xl hover:bg-gray-100"
        >
          <ThumbsUp size={22} />
          <span>Liked videos</span>
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
