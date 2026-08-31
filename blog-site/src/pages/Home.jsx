import { Link } from "react-router-dom";
import BlogCard from "../components/BlogCard";

const featuredPosts = [
  {
    id: 15,
    title: "Building a Smart Campus Parking System",
    category: "Projects",
    date: "Aug 28, 2026",
    excerpt:
      "Exploring how software, sensors and real-time information can make campus parking smarter and easier to manage.",
    image:
      "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=900&q=80",
    color: "pastel-pink",
  },
  {
    id: 4,
    title: "How React Makes Modern Websites Interactive",
    category: "Software & Web",
    date: "Aug 24, 2026",
    excerpt:
      "Understanding components, state and reusable interfaces that make React useful for modern web development.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    color: "pastel-yellow",
  },
  {
    id: 13,
    title: "How Sensors Turn Physical Events into Data",
    category: "Hardware",
    date: "Aug 20, 2026",
    excerpt:
      "From temperature to motion, sensors connect the physical world with electronic and digital systems.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    color: "pastel-pink",
  },
];

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-decoration">✦</div>

        <p className="eyebrow">THE TECHNOLOGY JOURNAL</p>

        <h1>
          Ideas,
          <br />
          <span>technology & code.</span>
        </h1>

        <p className="hero-text">
          Exploring technology through software, artificial intelligence,
          hardware, web development and real-world projects.
        </p>

        <Link to="/blog" className="hero-button">
          Explore the blog →
        </Link>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FROM THE JOURNAL</p>
            <h2>Featured articles</h2>
          </div>

          <Link to="/blog" className="view-all">
            View all →
          </Link>
        </div>

        <div className="blog-grid">
          {featuredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="quote-section">
        <span className="quote-mark">“</span>

        <p>
          Technology becomes meaningful when ideas move beyond the screen and
          begin solving real problems.
        </p>

        <span className="quote-author">— BLOGSPACE JOURNAL</span>
      </section>
    </div>
  );
}

export default Home;