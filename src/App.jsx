import { motion } from "motion/react";
import "./App.css";
import Scene3D from "./components/Scene3D";
import AIChat from "./components/AIChat";
import { useState } from "react";
import IntroScreen from "./components/IntroScreen";
import CertificateDoor from "./components/CertificateDoor";

function App() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      {!entered && (
        <IntroScreen onEnter={() => setEntered(true)} />
      )}

      <main className="hero">
        <nav className="navbar">
          <div className="brand-group">
            <h2>SP.</h2>
            <AIChat />
          </div>

          <div>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
            <a href="#experience">Experience</a>
            <a href="#certificates">Certificates</a>
          </div>
        </nav>

        <section className="hero-content">
          <div className="hero-text">
            <p className="intro">HELLO, I'M</p>

            <h1>
              <span>Suyash</span>
              <br />
              <span>Pandey</span>
            </h1>

            <h2>Data Analyst & Python Developer</h2>

            <p>
              I am a BCA student interested in Data Analytics,
              Python Programming and Artificial Intelligence.
              Currently, I am building my skills and working
              on practical projects with AI assistance.
            </p>

            <a href="#projects" className="hero-button">
              Explore My Work →
            </a>

            <div className="social-links">
              <a href="https://github.com/suyash709" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/suyash-pandey-a8424738a?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="mailto:suyashpandey709@gmail.com">
                Email
              </a>
            </div>
          </div>

          <div className="scene-container">
            <Scene3D />
          </div>
        </section>

        <section id="about" className="content-section">
          <h2>About Me</h2>

          <p className="about-description">
            I am Suyash Pandey, a BCA student at Integral University,
            Lucknow, with a strong interest in Data Analytics,
            Python Development and Artificial Intelligence.

            I enjoy exploring technology, working with data and
            learning new tools to solve real-world problems.

            I am continuously improving my programming and
            analytical skills through learning, practice and
            AI-assisted projects.

            My goal is to build a career in Data Analytics and
            Python Development while exploring the possibilities
            of Artificial Intelligence.
          </p>

          <div className="about-highlights">
            <div className="about-card">
              <h3>BCA Student</h3>
              <p>Integral University, Lucknow</p>
            </div>

            <div className="about-card">
              <h3>3 Internships</h3>
              <p>Data Analytics, Python & AI</p>
            </div>

            <div className="about-card">
              <h3>Career Focus</h3>
              <p>Data Analytics & Python Development</p>
            </div>
          </div>
        </section>

        <section id="skills" className="content-section">
          <h2>My Skills</h2>

          <p className="section-subtitle">
            Technologies I know and skills I am currently developing.
          </p>

          <div className="skills-grid">
            <div className="skill-card">
              <h3>Python</h3>
              <p>Working Knowledge</p>
            </div>

            <div className="skill-card">
              <h3>C</h3>
              <p>Basic</p>
            </div>

            <div className="skill-card">
              <h3>Java</h3>
              <p>Basic</p>
            </div>

            <div className="skill-card">
              <h3>SQL</h3>
              <p>Working Knowledge</p>
            </div>

            <div className="skill-card">
              <h3>Excel</h3>
              <p>Working Knowledge</p>
            </div>

            <div className="skill-card">
              <h3>Power BI</h3>
              <p>Working Knowledge</p>
            </div>
          </div>

          <h3 className="learning-title">Currently Learning</h3>

          <div className="skills-grid">
            <div className="skill-card learning">
              <h3>Pandas</h3>
              <p>Started Learning</p>
            </div>

            <div className="skill-card learning">
              <h3>NumPy</h3>
              <p>Started Learning</p>
            </div>

            <div className="skill-card learning">
              <h3>Matplotlib</h3>
              <p>Started Learning</p>
            </div>
          </div>
        </section>

        <section id="projects" className="content-section">
          <h2>My Projects</h2>

          <p className="section-subtitle">
            Project tasks completed during my Data Analytics internship
            with AI assistance.
          </p>

          <div className="projects-grid">
            <div className="project-card">
              <span className="project-tag">AI-assisted project</span>

              <h3>Employee Attrition Analysis</h3>

              <p>
                An HR analytics project focused on understanding
                employee turnover using factors such as age,
                salary and department.
              </p>

              <p className="project-tools">
                Python • HR Analytics • Power BI
              </p>

              <p className="project-note">
                Created with AI assistance as part of Codec
                Technologies internship project work.
              </p>
            </div>

            <div className="project-card">
              <span className="project-tag">AI-assisted project</span>

              <h3>Social Media Engagement Dashboard</h3>

              <p>
                A project focused on analyzing likes, shares,
                comments and impressions to understand
                social media content engagement.
              </p>

              <p className="project-tools">
                Python • Data Analysis • Power BI
              </p>

              <p className="project-note">
                Created with AI assistance as part of Codec
                Technologies internship project work.
              </p>
            </div>
          </div>
        </section>

        <section id="experience" className="content-section">
          <h2>Experience & Education</h2>

          <h3 className="timeline-heading">Internship Experience</h3>

          <div className="experience-grid">
            <div className="experience-card">
              <h3>Data Analytics Intern</h3>
              <p>Codec Technologies Pvt. Ltd.</p>
              <span>October – November 2026</span>
            </div>

            <div className="experience-card">
              <h3>Python Programming Intern</h3>
              <p>GetIntern</p>
              <span>August – September 2026</span>
            </div>

            <div className="experience-card">
              <h3>Artificial Intelligence Intern</h3>
              <p>InAmigos Foundation</p>
              <span>July – August 2026</span>
            </div>
          </div>

          <h3 className="timeline-heading">Education</h3>

          <div className="experience-card education-card">
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <p>Integral University, Lucknow</p>
            <span>Currently Pursuing – 3rd Year</span>
            <p>Current SGPA: 7.49</p>
          </div>
        </section>

        <section id="certificates" className="content-section">
          <h2>My Certificates</h2>

          <p className="section-subtitle">
            My internships, courses and achievements.
          </p>

          {/* AI Internship - Purple 3D Door */}
          <CertificateDoor />

          <div className="projects-grid">
            
            

            <div className="project-card certificate-card">
              <div className="certificate-preview pdf-preview">
                <span>PDF</span>
                <h3>Python Course</h3>
                <p>90 Hours</p>
              </div>

              <h3>Python Course – 90 Hours</h3>
              <p>Reliance Foundation</p>

              <a href="/certificates/reliance-python.pdf" target="_blank" rel="noreferrer">
                View Certificate →
              </a>
            </div>

            <div className="project-card certificate-card">
              <div className="certificate-preview pdf-preview">
                <span>PDF</span>
                <h3>AI Tools & Claude</h3>
                <p>be10x</p>
              </div>

              <h3>AI Tools & Claude Workshop</h3>
              <p>be10x</p>

              <a href="/certificates/be10x-ai-workshop.pdf" target="_blank" rel="noreferrer">
                View Certificate →
              </a>
            </div>

            <div className="project-card certificate-card">
              <div className="certificate-preview pdf-preview">
                <span>PDF</span>
                <h3>AI for Bharat</h3>
                <p>Champion</p>
              </div>

              <h3>AI for Bharat – Champion</h3>
              <p>Integral University</p>

              <a href="/certificates/ai-for-bharat-champion.pdf" target="_blank" rel="noreferrer">
                View Certificate →
              </a>
            </div>

            <div className="project-card certificate-card">
              <div className="certificate-preview pdf-preview">
                <span>PDF</span>
                <h3>Cyber Resilience</h3>
                <p>Workshop</p>
              </div>

              <h3>Cyber Resilience Workshop</h3>
              <p>Integral University</p>

              <a href="/certificates/cyber-resilience-workshop.pdf" target="_blank" rel="noreferrer">
                View Certificate →
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="content-section">
          <h2>Let's Connect</h2>

          <p className="section-subtitle">
            Have an opportunity or project in mind?
            Feel free to connect with me.
          </p>

          <div className="contact-card">
            <h3>Get In Touch</h3>

            <p>
              I am open to learning opportunities,
              internships and collaborations in
              Data Analytics and Python Development.
            </p>

            <a
              href="mailto:suyashpandey709@gmail.com"
              className="contact-button"
            >
              Email Me →
            </a>

            <div className="contact-socials">
              <a href="https://github.com/suyash709" target="_blank" rel="noreferrer">
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/suyash-pandey-a8424738a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <footer className="portfolio-footer">
          <h3>Suyash Pandey</h3>
          <p>Data Analyst & Python Developer</p>

          <div className="footer-links">
            <a href="mailto:suyashpandey709@gmail.com">Email</a>

            <a
              href="https://www.linkedin.com/in/suyash-pandey-a8424738a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a href="https://github.com/suyash709" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>

          <p className="copyright">
            © 2026 Suyash Pandey. All rights reserved.
          </p>
        </footer>
      </main>
    </>
  );
}

export default App;