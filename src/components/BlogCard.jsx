export default function BlogCard({ blog }) {
  return (
    <div className="blog-card">
      <div className="blog-top">
        <span className="blog-category">{blog.category}</span>
      </div>

      <h3 className="blog-title">{blog.title}</h3>

      <p className="blog-description">
        {blog.description}
      </p>

      <div className="blog-footer">
        <span>✍️ {blog.author}</span>
      </div>
    </div>
  );
}
