import { useState } from "react";
function App() {
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  subject: "",
  message: ""
});

const [status, setStatus] = useState("");
const [loading, setLoading] = useState(false);

const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);
  setStatus("");

  try {
    const response = await fetch("https://pallavi-portfolio-backend.onrender.com/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong!");
    }

    setStatus(data.message);
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });

  } catch (error) {
    setStatus(
      error instanceof Error
        ? error.message
        : "Unable to send message. Please try again."
    );
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="portfolio">

      <nav className="navbar">
        <h2 className="logo">PALLAVI<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </nav>

      <section className="hero" id="home">
        <p className="availability">
          ● AVAILABLE FOR OPPORTUNITIES
        </p>

        <p className="intro">HELLO, I'M PALLAVI GAIKWAD</p>

        <h1>
          Web & Software
          <br />
          <span>Developer.</span>
        </h1>

        <p className="hero-description">
          I create responsive websites, interactive web
           experiences and Java-based software applications.
          I help turn ideas into practical digital solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work ↗
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

       
<div className="tech-stack">
  <span>HTML5</span>
  <span>CSS3</span>
  <span>JAVASCRIPT</span>
  <span>BOOTSTRAP</span>
  <span>REACT</span>
  <span>JAVA</span>
  <span>SQL</span>
</div>
</section>

      
<section className="about" id="about">
  <p className="section-label">ABOUT ME</p>

  <h2>
    Passionate about building
    <span> meaningful digital experiences.</span>
  </h2>

  <div className="about-content">
    <div className="about-text">
      <p>
        Hello! I'm Pallavi Gaikwad, a final-year Information
        Technology engineering student with a strong interest
        in software development.
      </p>

      <p>
        I enjoy developing web applications and learning
        technologies that help turn ideas into practical
        solutions. I am currently strengthening my skills
        in Java Full Stack Development.
      </p>

      <p>
        I am eager to learn, solve problems and contribute
        to real-world software development projects.
      </p>
    </div>

    <div className="about-details">
      <div className="detail-card">
        <span>01</span>
        <h3>Education</h3>
        <p>Final Year – Information Technology</p>
      </div>

      <div className="detail-card">
        <span>02</span>
        <h3>Experience</h3>
        <p>Java Intern – Kiran Academy</p>
      </div>

      <div className="detail-card">
        <span>03</span>
        <h3>Career Focus</h3>
        <p>Full Stack Java Development</p>
      </div>
    </div>
  </div>
</section>
    
<section className="skills" id="skills">

  <p className="section-label">MY EXPERTISE</p>

  <h2>Technologies I Work With</h2>

  <p className="skills-description">
    I use modern technologies to create responsive websites,
    interactive web applications and Java-based software solutions.
  </p>

  <div className="skills-grid">

    {/* Frontend Development */}
    <div className="skill-card">
      <span className="skill-number">01</span>
      <h3>Frontend Development</h3>

      <div className="skill-tags">
        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" />HTML5</span>

        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" />CSS3</span>

        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" />JavaScript</span>

        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" alt="Bootstrap" />Bootstrap</span>

        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />React</span>
      </div>
    </div>

    {/* Backend Development */}
    <div className="skill-card">
      <span className="skill-number">02</span>
      <h3>Backend Development</h3>

      <div className="skill-tags">
        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" />Java</span>

        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Core Java" />Core Java</span>

        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="OOP" />OOP</span>

        <span><img src="https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/webhook.svg" alt="REST API" />REST API</span>
      </div>
    </div>

    {/* Database */}
    <div className="skill-card">
      <span className="skill-number">03</span>
      <h3>Database</h3>

      <div className="skill-tags">
        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg" alt="SQL" />SQL</span>

        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" />MySQL</span>
      </div>
    </div>

    {/* Tools & Platforms */}
    <div className="skill-card">
      <span className="skill-number">04</span>
      <h3>Tools & Platforms</h3>

      <div className="skill-tags">
        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" alt="VS Code" />VS Code</span>

        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" />Git</span>

        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" />GitHub</span>

        <span><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" alt="Postman" />Postman</span>
      </div>
    </div>

  </div>
</section>


<section className="projects" id="projects">

  <p className="section-label">MY RECENT WORK</p>

  <h2>Projects I've Worked On</h2>

  <p className="projects-description">
    Here are some of my academic and personal projects
    that showcase my development skills and creativity.
  </p>

  <div className="projects-grid">

    {/* Project 1 */}
    <div className="project-card">
      <div className="project-top">
        <span className="project-category">JAVA APPLICATION</span>
        <span className="project-index">01</span>
      </div>

      <div className="project-icon">EA</div>

      <h3>ExpiryAlert</h3>

      <p>
        Smart Expiry and Inventory Management System
        designed to track product expiry dates and
        manage inventory efficiently.
      </p>

      <div className="project-tech">
        <span>Java</span>
        <span>SQL</span>
        <span>Database</span>
      </div>

      <span className="project-status">In Development</span>
    </div>

    {/* Project 2 */}
    <div className="project-card">
      <div className="project-top">
        <span className="project-category">AI / DEEP LEARNING</span>
        <span className="project-index">02</span>
      </div>

      <div className="project-icon">LULC</div>

      <h3>Land Use and Land Cover Mapping</h3>

      <p>
        An Intelligent Dilated Convolutional Attention
        Network and LSTM for Enhanced Land Use and
        Land Cover Mapping.
      </p>

      <div className="project-tech">
        <span>Deep Learning</span>
        <span>CNN</span>
        <span>LSTM</span>
      </div>

      <span className="project-status">Academic Project</span>
    </div>

  </div>

</section>

<section className="contact" id="contact">

  <div className="contact-container">

    {/* Left Side */}
    <div className="contact-left">

      <p className="section-label">— GET IN TOUCH</p>

      <h2>
        Let's Work
        <span> Together.</span>
      </h2>

      <p className="contact-description">
        Have a project in mind? Want to collaborate
        or just want to say hello? I'd love to hear
        from you.
      </p>

      <div className="contact-info">

        <a href="mailto:pallavigaikwad8329@gmail.com"
           className="contact-info-item">
          <div className="contact-icon">✉</div>
          <div>
            <small>Email</small>
            <p>pallavigaikwad8329@gmail.com</p>
          </div>
        </a>

        <div className="contact-info-item">
          <div className="contact-icon">⌖</div>
          <div>
            <small>Location</small>
            <p>Maharashtra, India</p>
          </div>
        </div>

      </div>

      <div className="contact-social">
        <p>Follow Me</p>

        <div className="social-links">
          <a href="https://github.com/PallaviGaikwad110"
             target="_blank" rel="noreferrer">GH</a>

          <a href="https://www.linkedin.com/in/pallavi-gaikwad-58a1422b2"
             target="_blank" rel="noreferrer">in</a>
        </div>
      </div>

    </div>

    {/* Right Side Form */}
    <div className="contact-form-card">

      <h3>Send a Message</h3>

      <form onSubmit={handleSubmit}>

        <div className="form-row">

          <div className="form-group">
            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

        </div>

        <div className="form-group">
          <label>Subject</label>
          <input
            type="text"
            name="subject"
            placeholder="Project inquiry"
            value={formData.subject}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea
            name="message"
            placeholder="Tell me about your project or idea..."
            rows={5}
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="send-message-btn"
          disabled={loading}
        >
          {loading ? "Sending..." : "➤ Send Message"}
        </button>

        {status && (
          <p role="status" aria-live="polite">
            {status}
          </p>
        )}

      </form>

    </div>

  </div>

</section>

    </div>
  );
}

export default App;