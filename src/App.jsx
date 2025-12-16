import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import BlogList from "./pages/BlogList";
import AddEditBlog from "./pages/AddEditBlog";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <Sidebar />
        <div className="main">
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/blogs" element={<BlogList />} />
            <Route path="/add" element={<AddEditBlog />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
