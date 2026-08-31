function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <p className="eyebrow">ABOUT THE BLOG</p>

        <h1>
          Learning through
          <br />
          <span>technology.</span>
        </h1>

        <p className="about-intro">
          BlogSpace is a technology blog covering software, artificial
          intelligence, hardware, web development and practical projects.
        </p>
      </section>

      <section className="about-grid">
        <div className="about-card pastel-pink">
          <span>01</span>

          <h2>Technology</h2>

          <p>
            Exploring software, web technologies, artificial intelligence,
            computer hardware and modern digital systems.
          </p>
        </div>

        <div className="about-card pastel-yellow">
          <span>02</span>

          <h2>Experience</h2>

          <p>
            Practical exposure through experience at SVNIT and AMNS Surat,
            including industrial training in PLC and SCADA systems.
          </p>
        </div>

        <div className="about-card pastel-pink">
          <span>03</span>

          <h2>Projects</h2>

          <p>
            Applying technical concepts through projects such as a Smart Campus
            Parking System combining software and embedded-system concepts.
          </p>
        </div>
      </section>

      <section className="about-note">
        <div className="note-symbol">✦</div>

        <h2>
          Learn something.
          <br />
          Build something.
          <br />
          Share something.
        </h2>

        <p>— Pranjal Rathod</p>
      </section>
    </div>
  );
}

export default About;