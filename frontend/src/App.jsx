import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";

import Home from "./pages/Home";
import Search from "./pages/Search";
import Watch from "./pages/Watch";
import Channel from "./pages/Channel";
import Subscriptions from "./pages/Subscriptions";
import History from "./pages/History";
import WatchLater from "./pages/WatchLater";
import LikedVideos from "./pages/LikedVideos";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Shorts from "./pages/Shorts";

// Studio imports
import StudioLayout from "./studio/components/StudioLayout";
import PrivateRoute from "./studio/routes/PrivateRoute";
import StudioDashboard from "./studio/pages/StudioDashboard";
import StudioContent from "./studio/pages/StudioContent";
import StudioUpload from "./studio/pages/StudioUpload";
import StudioVideoDetail from "./studio/pages/StudioVideoDetail";
import StudioChannel from "./studio/pages/StudioChannel";
import StudioCreateChannel from "./studio/pages/StudioCreateChannel";
import StudioAnalytics from "./studio/pages/StudioAnalytics";
import StudioComments from "./studio/pages/StudioComments";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main application */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/search" element={<Search />} />

          <Route path="/watch/:id" element={<Watch />} />

          <Route path="/channel/:id" element={<Channel />} />

          <Route path="/subscriptions" element={<Subscriptions />} />

          <Route path="/history" element={<History />} />
          <Route path="/watch-later" element={<WatchLater />} />
          <Route path="/liked-videos" element={<LikedVideos />} />
          <Route path="/shorts" element={<Shorts />} />
        </Route>

        {/* Authentication */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />
        </Route>

        {/* YouTube Studio */}
        <Route element={<PrivateRoute />}>
          <Route element={<StudioLayout />}>
            <Route path="/studio" element={<StudioDashboard />} />
            <Route path="/studio/content" element={<StudioContent />} />
            <Route path="/studio/upload" element={<StudioUpload />} />
            <Route path="/studio/video/:id" element={<StudioVideoDetail />} />
            <Route path="/studio/customization" element={<StudioChannel />} />
            <Route path="/studio/create-channel" element={<StudioCreateChannel />} />
            <Route path="/studio/analytics" element={<StudioAnalytics />} />
            <Route path="/studio/comments" element={<StudioComments />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
