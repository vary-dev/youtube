import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";

import Home from "./pages/Home";
import Search from "./pages/Search";
import Watch from "./pages/Watch";
import Channel from "./pages/Channel";
import Subscriptions from "./pages/Subscriptions";
import History from "./pages/History";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Shorts from "./pages/Shorts";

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
          <Route path="/shorts" element={<Shorts />} />
        </Route>

        {/* Authentication */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
