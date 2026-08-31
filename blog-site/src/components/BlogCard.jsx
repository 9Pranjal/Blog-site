import { Link } from "react-router-dom";

function BlogCard({ post }) {
  return (
    <article className={`blog-card ${post.color}`}>
      <div className="blog-card-image">
        <img src={post.image} alt={post.title} />
      </div>

      <div className="blog-card-content">
        <span className="blog-category">{post.category}</span>

        <h3>{post.title}</h3>

        <p>{post.excerpt}</p>

        <div className="blog-card-bottom">
          <span>{post.date}</span>

          <Link to={`/blog/${post.id}`} className="read-more">
            Read more →
          </Link>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;