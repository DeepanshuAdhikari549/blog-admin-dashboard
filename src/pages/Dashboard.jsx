import { getBlogs } from "../utils/storage";

export default function Dashboard() {
  const blogs = getBlogs();

  return (
    <div style={{ padding: 20 }}>
      <h1>Dashboard</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        <div className="card">Total Blogs: {blogs.length}</div>
        <div className="card">Categories: {new Set(blogs.map(b => b.category)).size}</div>
        <div className="card">Authors: {new Set(blogs.map(b => b.author)).size}</div>
      </div>
    </div>
  );
}
