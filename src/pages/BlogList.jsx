import { useState } from "react";
import BlogCard from "../components/BlogCard";
import SearchFilter from "../components/SearchFilter";
import { getBlogs } from "../utils/storage";

export default function BlogList() {
  const [search, setSearch] = useState("");
  const blogs = getBlogs().filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h1>Blogs</h1>
      <SearchFilter search={search} setSearch={setSearch} />
      <div style={{ display: "grid", gap: 16, marginTop: 20 }}>
        {blogs.map(blog => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
      
    </div>
    
  );
}
