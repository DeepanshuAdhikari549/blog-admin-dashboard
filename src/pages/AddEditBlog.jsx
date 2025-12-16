import { useState } from "react";
import { getBlogs, saveBlogs } from "../utils/storage";

export default function AddEditBlog() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    author: "",
  });

  const submit = () => {
    const blogs = getBlogs();
    blogs.push({ ...form, id: Date.now().toString() });
    saveBlogs(blogs);
    alert("Blog Added");
    setForm({ title: "", description: "", category: "", author: "" });
  };

  return (
    <div style={{ padding: 20, maxWidth: 500 }}>
      <h1>Add Blog</h1>

      <input className="input" placeholder="Title"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
      /><br /><br />

      <textarea className="input" placeholder="Description"
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })}
      /><br /><br />

      <input className="input" placeholder="Category"
        value={form.category}
        onChange={e => setForm({ ...form, category: e.target.value })}
      /><br /><br />

      <input className="input" placeholder="Author"
        value={form.author}
        onChange={e => setForm({ ...form, author: e.target.value })}
      /><br /><br />

      <button className="btn" onClick={submit}>Save Blog</button>
    </div>
  );
}
