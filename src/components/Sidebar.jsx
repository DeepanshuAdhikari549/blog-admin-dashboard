import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside style={{ width: 240, background: "#020617", padding: 20 }}>
      <h2 style={{ color: "#818cf8" }}>Blog Admin</h2>
      <nav style={{ marginTop: 30, display: "grid", gap: 12 }}>
        <Link to="/">Dashboard</Link>
        <Link to="/blogs">Blogs</Link>
        <Link to="/add">Add Blog</Link>
      </nav>
    </aside>
  );
}
