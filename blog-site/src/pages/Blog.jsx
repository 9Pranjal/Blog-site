import { useState } from "react";
import BlogCard from "../components/BlogCard";

const posts = [
  {
    id: 1,
    title: "How Technology Is Changing the Way We Live",
    category: "Technology",
    date: "Aug 30, 2026",
    excerpt:
      "From communication to automation, technology continues to reshape everyday life and the way we interact with the world.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    color: "pastel-pink",
  },
  {
    id: 2,
    title: "Understanding the Technology Behind Smart Devices",
    category: "Technology",
    date: "Aug 28, 2026",
    excerpt:
      "Discover how processors, sensors, software and connectivity work together inside modern smart devices.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
    color: "pastel-yellow",
  },
  {
    id: 3,
    title: "Cloud Computing and the Modern Digital World",
    category: "Technology",
    date: "Aug 26, 2026",
    excerpt:
      "Cloud platforms have transformed how applications store information, scale services and deliver digital experiences.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
    color: "pastel-pink",
  },
  {
    id: 4,
    title: "How React Makes Modern Websites Interactive",
    category: "Software & Web",
    date: "Aug 24, 2026",
    excerpt:
      "Components, state and reusable interfaces make React a powerful tool for building modern web applications.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    color: "pastel-yellow",
  },
  {
    id: 5,
    title: "Understanding APIs: How Software Communicates",
    category: "Software & Web",
    date: "Aug 22, 2026",
    excerpt:
      "APIs provide a structured way for applications and services to communicate and exchange information.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    color: "pastel-pink",
  },
  {
    id: 6,
    title: "What Happens When You Open a Website?",
    category: "Software & Web",
    date: "Aug 20, 2026",
    excerpt:
      "DNS, servers and browsers work together behind the scenes every time you visit a website.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    color: "pastel-yellow",
  },
  {
    id: 7,
    title: "Why Responsive Design Matters",
    category: "Software & Web",
    date: "Aug 18, 2026",
    excerpt:
      "Modern websites need to provide a consistent experience across desktops, tablets and smartphones.",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=900&q=80",
    color: "pastel-pink",
  },
  {
    id: 8,
    title: "Artificial Intelligence: From Data to Intelligent Systems",
    category: "AI & ML",
    date: "Aug 16, 2026",
    excerpt:
      "Explore how data and algorithms allow computer systems to recognize patterns and make intelligent decisions.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    color: "pastel-yellow",
  },
  {
    id: 9,
    title: "Machine Learning vs Traditional Programming",
    category: "AI & ML",
    date: "Aug 14, 2026",
    excerpt:
      "Traditional programs follow defined rules, while machine learning systems discover patterns from data.",
    image:
      "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=900&q=80",
    color: "pastel-pink",
  },
  {
    id: 10,
    title: "How AI Is Changing Modern Software Development",
    category: "AI & ML",
    date: "Aug 12, 2026",
    excerpt:
      "Artificial intelligence is influencing how developers write, test, understand and improve software.",
    image:
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=900&q=80",
    color: "pastel-yellow",
  },
  {
    id: 11,
    title: "CPU vs GPU: Understanding the Difference",
    category: "Hardware",
    date: "Aug 10, 2026",
    excerpt:
      "CPUs and GPUs are both processors, but their architectures make them suitable for very different computing tasks.",
    image:
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=900&q=80",
    color: "pastel-pink",
  },
  {
    id: 12,
    title: "RAM, SSD and HDD: What Actually Matters?",
    category: "Hardware",
    date: "Aug 08, 2026",
    excerpt:
      "Understand the different roles of memory and storage and how each one affects a computer system.",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
    color: "pastel-yellow",
  },
  {
    id: 13,
    title: "How Sensors Turn Physical Events into Data",
    category: "Hardware",
    date: "Aug 06, 2026",
    excerpt:
      "Sensors allow electronic systems to detect temperature, light, movement and other changes in the physical world.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    color: "pastel-pink",
  },
  {
    id: 14,
    title: "Microcontrollers vs Microprocessors",
    category: "Hardware",
    date: "Aug 04, 2026",
    excerpt:
      "Although they both process instructions, microcontrollers and microprocessors are designed for different applications.",
    image:
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=900&q=80",
    color: "pastel-yellow",
  },
  {
    id: 15,
    title: "Building a Smart Campus Parking System",
    category: "Projects",
    date: "Aug 02, 2026",
    excerpt:
      "Exploring how software, sensors and real-time information can make campus parking smarter and easier to manage.",
    image:
      "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=900&q=80",
    color: "pastel-pink",
  },
  {
    id: 16,
    title: "From Idea to Prototype: Building a Technology Project",
    category: "Projects",
    date: "Jul 30, 2026",
    excerpt:
      "Turning an idea into a working prototype requires planning, experimentation, testing and plenty of iteration.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80",
    color: "pastel-yellow",
  },
];

function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Technology",
    "Software & Web",
    "AI & ML",
    "Hardware",
    "Projects",
  ];

  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  return (
    <div className="blog-page">
      <section className="blog-header">
        <p className="eyebrow">THE BLOG</p>

        <h1>
          Technology worth
          <br />
          <span>exploring.</span>
        </h1>

        <p>
          Articles about technology, software, artificial intelligence,
          hardware, web development and practical projects.
        </p>
      </section>

      <section className="blog-content">
        <div className="category-bar">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="blog-grid">
          {filteredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Blog;