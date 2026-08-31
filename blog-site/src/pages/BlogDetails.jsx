import { Link, useParams } from "react-router-dom";

const posts = {
  1: {
    title: "How Technology Is Changing the Way We Live",
    category: "Technology",
    date: "August 30, 2026",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85",
    intro:
      "Technology has become an important part of almost every aspect of modern life.",
    paragraphs: [
      "Technology has changed the way we communicate, work, study, travel and entertain ourselves. Many activities that once required physical effort or long waiting times can now be completed within seconds.",
      "Smartphones, cloud services, connected devices and digital applications have made information easier to access. At the same time, automation is allowing machines and software to handle many repetitive tasks.",
      "What makes modern technology interesting is the way different systems work together. Hardware collects information, software processes it and networks allow that information to move between devices.",
      "As technology continues to develop, understanding how these systems work can help us make better use of them and build better solutions.",
    ],
  },

  2: {
    title: "Understanding the Technology Behind Smart Devices",
    category: "Technology",
    date: "August 28, 2026",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=85",
    intro:
      "Smart devices combine hardware, software and communication technologies to interact with the world around them.",
    paragraphs: [
      "A smart device usually begins by collecting information through sensors. These sensors can detect things such as temperature, movement, light, pressure or proximity.",
      "A processor or microcontroller then processes the collected information. The software running on the device determines what should happen based on that information.",
      "Connectivity is another important part of smart devices. Technologies such as Wi-Fi, Bluetooth and cellular communication allow devices to exchange information with other systems.",
      "The combination of sensing, processing and communication is what allows ordinary electronic devices to become smarter and more useful.",
    ],
  },

  3: {
    title: "Cloud Computing and the Modern Digital World",
    category: "Technology",
    date: "August 26, 2026",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=85",
    intro:
      "Cloud computing has transformed the way modern applications store data and provide services.",
    paragraphs: [
      "In traditional computing, applications and data often depend heavily on local machines. Cloud computing allows many of these resources to be provided through remote servers.",
      "Cloud platforms can provide storage, computing power, databases and other services through the internet. This allows applications to scale as the number of users changes.",
      "Many familiar services, including online storage, streaming platforms and web applications, rely on cloud infrastructure.",
      "Cloud computing has therefore become an important foundation of modern digital services and software development.",
    ],
  },

  4: {
    title: "How React Makes Modern Websites Interactive",
    category: "Software & Web",
    date: "August 24, 2026",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
    intro:
      "React provides a component-based approach for building interactive and reusable web interfaces.",
    paragraphs: [
      "As websites become more interactive, managing every part of the interface with traditional approaches can become difficult. React helps developers organize interfaces into reusable components.",
      "A component can represent something small, such as a button or card, or something larger, such as a navigation bar or complete page section.",
      "React also provides mechanisms such as state and props for managing information and passing data between components.",
      "This approach makes it easier to build applications where different parts of the interface need to update as users interact with the website.",
    ],
  },

  5: {
    title: "Understanding APIs: How Software Communicates",
    category: "Software & Web",
    date: "August 22, 2026",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=85",
    intro:
      "APIs provide a structured way for different software applications and services to communicate.",
    paragraphs: [
      "Modern applications rarely work completely on their own. A frontend may need information from a backend server, while an application may also use services provided by another platform.",
      "An API defines how one system can request information or functionality from another system.",
      "For example, a frontend application can send a request to a backend API. The backend processes that request and returns information that the frontend can display.",
      "APIs therefore form an important communication layer in modern software architecture.",
    ],
  },

  6: {
    title: "What Happens When You Open a Website?",
    category: "Software & Web",
    date: "August 20, 2026",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=85",
    intro:
      "A simple website visit involves several systems working together behind the scenes.",
    paragraphs: [
      "When you enter a website address, your browser first needs to determine where that website is hosted. The Domain Name System, or DNS, helps translate the domain name into an IP address.",
      "The browser then communicates with the appropriate server and requests the resources needed to display the page.",
      "The server sends files such as HTML, CSS and JavaScript back to the browser. The browser processes these files and builds the webpage.",
      "All of these operations happen very quickly, which makes visiting a website feel almost instantaneous.",
    ],
  },

  7: {
    title: "Why Responsive Design Matters",
    category: "Software & Web",
    date: "August 18, 2026",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1400&q=85",
    intro:
      "A modern website should provide a comfortable experience regardless of the device used to access it.",
    paragraphs: [
      "People access websites using phones, tablets, laptops and desktop computers. These devices have different screen sizes and resolutions.",
      "Responsive design allows a webpage to adapt its layout to different screen sizes. Elements can resize, move or stack depending on the available space.",
      "CSS media queries, flexible layouts and responsive images are commonly used to create these experiences.",
      "A responsive website is easier to use and provides a more consistent experience across different devices.",
    ],
  },

  8: {
    title: "Artificial Intelligence: From Data to Intelligent Systems",
    category: "AI & ML",
    date: "August 16, 2026",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=85",
    intro:
      "Artificial intelligence allows software systems to perform tasks involving pattern recognition, prediction and decision-making.",
    paragraphs: [
      "Many modern AI systems depend on large amounts of data. Machine learning algorithms use this data to identify patterns and produce predictions or classifications.",
      "During training, a model learns relationships within the available data. Once trained, it can process new inputs and produce an output based on what it has learned.",
      "AI is being applied to areas such as computer vision, language processing, recommendation systems and automation.",
      "Understanding both the capabilities and limitations of AI is important as these systems become increasingly common.",
    ],
  },

  9: {
    title: "Machine Learning vs Traditional Programming",
    category: "AI & ML",
    date: "August 14, 2026",
    image:
      "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=1400&q=85",
    intro:
      "Traditional programming and machine learning solve problems in different ways.",
    paragraphs: [
      "In traditional programming, developers define rules and logic that tell a computer exactly how to process information and produce an output.",
      "Machine learning takes a different approach. Instead of defining every rule manually, developers provide data and allow an algorithm to learn patterns from examples.",
      "For example, an image classification system can learn to distinguish between different objects after being trained on suitable examples.",
      "Neither approach is universally better. The right choice depends on the problem, available data and required behaviour.",
    ],
  },

  10: {
    title: "How AI Is Changing Modern Software Development",
    category: "AI & ML",
    date: "August 12, 2026",
    image:
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=1400&q=85",
    intro:
      "Artificial intelligence is becoming a useful tool throughout the software development process.",
    paragraphs: [
      "AI-powered tools can assist developers with code generation, debugging, documentation and understanding unfamiliar code.",
      "These tools can reduce the time required for repetitive tasks, allowing developers to spend more time thinking about architecture and problem-solving.",
      "However, generated code still needs to be reviewed and tested. Understanding the underlying concepts remains important even when AI is used as an assistant.",
      "The future of development is likely to involve developers working alongside increasingly capable intelligent tools.",
    ],
  },

  11: {
    title: "CPU vs GPU: Understanding the Difference",
    category: "Hardware",
    date: "August 10, 2026",
    image:
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1400&q=85",
    intro:
      "CPUs and GPUs both perform computations, but they are designed with different workloads in mind.",
    paragraphs: [
      "A CPU is designed to handle a wide variety of tasks and is particularly good at sequential and complex operations. It usually contains a smaller number of powerful processing cores.",
      "A GPU contains many processing units designed to perform large numbers of similar operations in parallel.",
      "This makes GPUs particularly useful for graphics processing, scientific workloads and many artificial intelligence applications.",
      "Modern computers often use both CPUs and GPUs because their strengths complement each other.",
    ],
  },

  12: {
    title: "RAM, SSD and HDD: What Actually Matters?",
    category: "Hardware",
    date: "August 08, 2026",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1400&q=85",
    intro:
      "RAM and storage both hold information, but they perform very different roles in a computer.",
    paragraphs: [
      "RAM provides temporary working space for programs and data that are actively being used. More RAM can help a system handle multiple applications at the same time.",
      "An SSD provides long-term storage using flash memory. SSDs generally offer much faster access speeds than traditional hard disk drives.",
      "HDDs store information magnetically using rotating disks. They are often useful when large amounts of storage are needed at a lower cost.",
      "Understanding the difference between memory and storage makes it easier to understand computer performance and choose suitable hardware.",
    ],
  },

  13: {
    title: "How Sensors Turn Physical Events into Data",
    category: "Hardware",
    date: "August 06, 2026",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85",
    intro:
      "Sensors create a bridge between the physical world and digital systems.",
    paragraphs: [
      "A sensor detects a physical quantity such as temperature, light, pressure, distance or movement.",
      "The sensor converts this physical change into an electrical signal that an electronic system can measure and process.",
      "A microcontroller can then use this information to make decisions, display values or trigger another component.",
      "Sensors are therefore fundamental to applications ranging from automation and robotics to smart homes and industrial systems.",
    ],
  },

  14: {
    title: "Microcontrollers vs Microprocessors",
    category: "Hardware",
    date: "August 04, 2026",
    image:
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=1400&q=85",
    intro:
      "Microcontrollers and microprocessors both execute instructions, but their typical applications are quite different.",
    paragraphs: [
      "A microprocessor generally acts as the central processing unit of a larger computer system and often relies on external memory and peripherals.",
      "A microcontroller combines a processor with memory and peripherals on a single chip. This makes it useful for dedicated control applications.",
      "Microcontrollers are commonly found in appliances, sensors, vehicles, automation systems and embedded devices.",
      "The choice between a microcontroller and microprocessor depends on factors such as processing requirements, power consumption, cost and system complexity.",
    ],
  },

  15: {
    title: "Building a Smart Campus Parking System",
    category: "Projects",
    date: "August 02, 2026",
    image:
      "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1400&q=85",
    intro:
      "A smart parking system combines technology and real-time information to improve how parking spaces are managed.",
    paragraphs: [
      "Managing parking manually can make it difficult to know which spaces are available and can create delays during vehicle entry and exit. A smart system can provide more organized and timely information.",
      "The system can maintain vehicle registration information and use identification methods such as QR-based registration. Vehicle check-in and check-out can then be recorded digitally.",
      "Parking occupancy can be updated as vehicles enter and leave. An administrator can also search vehicle information and review parking history.",
      "The project brings together software, sensors and system-management concepts to solve a practical campus problem and demonstrates how technology can improve everyday infrastructure.",
    ],
  },

  16: {
    title: "From Idea to Prototype: Building a Technology Project",
    category: "Projects",
    date: "July 30, 2026",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=85",
    intro:
      "Turning a technology idea into a working prototype requires planning, experimentation and continuous improvement.",
    paragraphs: [
      "Every project begins with a problem or idea. The first step is understanding the problem clearly and identifying what the final system should accomplish.",
      "The next stage involves selecting suitable technologies and dividing the system into smaller components. This makes the project easier to develop and test.",
      "Testing is an important part of the process because the first implementation rarely works perfectly. Errors provide useful information that can guide improvements.",
      "A successful prototype is not only about the final result. The development process itself provides valuable experience in problem-solving, teamwork and technical decision-making.",
    ],
  },
};

function BlogDetails() {
  const { id } = useParams();
  const post = posts[id];

  if (!post) {
    return (
      <div className="not-found">
        <h1>Story not found.</h1>
        <p>The article you're looking for doesn't exist.</p>
        <Link to="/blog">← Back to blog</Link>
      </div>
    );
  }

  return (
    <article className="article-page">
      <div className="article-header">
        <Link to="/blog" className="back-link">
          ← Back to stories
        </Link>

        <div className="article-meta">
          <span>{post.category}</span>
          <span>{post.date}</span>
        </div>

        <h1>{post.title}</h1>

        <p className="article-intro">{post.intro}</p>
      </div>

      <div className="article-image">
        <img src={post.image} alt={post.title} />
      </div>

      <div className="article-body">
        {post.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="article-footer">
        <span>Thanks for reading ✦</span>

        <Link to="/blog">Explore more stories →</Link>
      </div>
    </article>
  );
}

export default BlogDetails;