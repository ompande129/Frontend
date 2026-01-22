import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import DatasetType from "./pages/DatasetType";
import TextDataset from "./pages/TextDataset";
import ImageDataset from "./pages/ImageDataset";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route path="/dataset-type" element={<DatasetType />} />
        <Route path="/text-dataset" element={<TextDataset />} />
        <Route path="/image-dataset" element={<ImageDataset />} />
      </Routes>
    </>
  );
}
