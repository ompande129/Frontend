import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import DatasetType from "./pages/DatasetType";

export default function App() {
  return (
    <>
      {/* Navbar on every page */}
      <Navbar />

      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Profile */}
        <Route path="/profile" element={<Profile />} />

        {/* Dataset Flow */}
        <Route path="/dataset-type" element={<DatasetType />} />

        {/* Placeholder routes (next steps) */}
        <Route
          path="/text-dataset"
          element={
            <div className="h-[calc(100vh-56px)] flex items-center justify-center">
              <h1 className="text-2xl font-semibold">Text Dataset Page</h1>
            </div>
          }
        />

        <Route
          path="/image-dataset"
          element={
            <div className="h-[calc(100vh-56px)] flex items-center justify-center">
              <h1 className="text-2xl font-semibold">Image Dataset Page</h1>
            </div>
          }
        />
      </Routes>
    </>
  );
}
