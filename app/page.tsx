const profile = {
  github: "https://github.com/Sachin2533",
  linkedin: "https://linkedin.com/in/sachin2533",
  email: "sachinthakur0174@gmail.com",
  phone: "+91-82190-85218",
  phoneHref: "tel:+918219085218",
};

const projects = [
  {
    number: "01",
    title: "Enterprise AI Operations Copilot",
    category: "Agentic AI · RAG · Full stack",
    description:
      "An enterprise assistant that answers questions across uploaded PDFs and operational tools, with active-document filtering, cited retrieval, persistent memory, and a planner that routes each request to the right capability.",
    outcome:
      "Deployed on Streamlit Cloud and Render with MiniLM embeddings, hybrid FAISS/BM25 search, source-grounded answers, enterprise tools, and persistent memory.",
    stack: ["Python", "FastAPI", "LangGraph", "Groq", "FAISS", "BM25", "SQLite"],
    repo: "https://github.com/Sachin2533/enterprise-ai-operations-copilot",
    featured: true,
  },
  {
    number: "02",
    title: "Document Intelligence System",
    category: "OCR · Local LLMs · APIs",
    description:
      "A document-processing pipeline that extracts structured information from scans, validates OCR output, and uses local language models to turn raw text into usable business data.",
    outcome:
      "Processed invoices, résumés, and business cards into validated JSON, reducing manual data entry by approximately 70%.",
    stack: ["PaddleOCR", "FastAPI", "Ollama", "Phi-3", "Llama 3.2", "Pydantic"],
    repo: "",
    featured: false,
  },
  {
    number: "03",
    title: "Productivity Insights System",
    category: "Multimodal AI · Classification",
    description:
      "An AI-powered system that combines PaddleOCR, CLIP visual intent, and Qwen LLM reasoning to classify screen activity as productive or non-productive.",
    outcome:
      "Reduced manual activity-review effort by approximately 35–40% during controlled testing while returning clear, contextual explanations.",
    stack: ["Python", "PaddleOCR", "CLIP", "Qwen LLM", "Pandas"],
    repo: "https://github.com/Sachin2533/ai-imagescan-productivity",
    featured: false,
  },
];

const skillGroups = [
  {
    label: "Generative AI",
    skills: ["LLMs", "RAG", "AI agents", "LangGraph", "LangChain", "MCP", "Hugging Face"],
  },
  {
    label: "Backend & data",
    skills: ["Python", "SQL", "Java", "C++", "FastAPI", "REST APIs", "SQLite", "MySQL"],
  },
  {
    label: "ML & delivery",
    skills: ["PaddleOCR", "CLIP", "Scikit-learn", "Pandas", "NumPy", "Streamlit", "Ollama", "Groq"],
  },
];

function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (!href) {
    return (
      <span className={`${className} is-placeholder`} title="Add your URL in app/page.tsx">
        {children}
      </span>
    );
  }

  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main id="top">
      <a className="skip-link" href="#work">
        Skip to projects
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Sachin Thakur, home">
          <span>ST</span>
          <i aria-hidden="true">/</i>
          <strong>Sachin Thakur</strong>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">AI / Python developer</p>
          <h1 id="hero-title">
            I build practical AI systems that turn complex data into useful decisions<span>.</span>
          </h1>
          <p className="hero-intro">
            Hands-on industry experience across Generative AI, RAG, AI agents, OCR,
            workflow automation, and production-ready Python APIs.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              View projects <Arrow />
            </a>
            <a className="button button-secondary" href="/sachin-thakur-resume.pdf" download>
              Download résumé <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="availability">
            <span aria-hidden="true" /> Open to AI/Python opportunities
          </p>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="axis axis-x" />
          <div className="axis axis-y" />
          <span className="node node-center" />
          <span className="node node-one" />
          <span className="node node-two" />
          <span className="node node-three" />
          <span className="node node-four" />
          <div className="data-grid">
            {Array.from({ length: 24 }).map((_, index) => (
              <i key={index} />
            ))}
          </div>
          <div className="cube cube-one" />
          <div className="cube cube-two" />
          <p className="visual-label label-one">RETRIEVE / REASON</p>
          <p className="visual-label label-two">BUILD / SHIP</p>
        </div>
      </section>

      <div className="project-index" aria-label="Featured project index">
        {projects.map((project) => (
          <a key={project.number} href={`#project-${project.number}`}>
            <span>{project.number}</span>
            <strong>{project.title}</strong>
            <Arrow />
          </a>
        ))}
      </div>

      <section className="section work-section" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <p className="eyebrow">Selected work / 2024—2026</p>
          <h2 id="work-title">Systems designed to solve real problems.</h2>
          <p>
            A selection of end-to-end builds spanning enterprise RAG, document
            intelligence, and multimodal classification.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article
              className={`project-card ${project.featured ? "featured" : ""}`}
              id={`project-${project.number}`}
              key={project.number}
            >
              <div className="project-meta">
                <span>{project.number}</span>
                <p>{project.category}</p>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <p className="project-outcome">{project.outcome}</p>
                <ul aria-label={`${project.title} technologies`}>
                  {project.stack.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                {project.repo ? (
                  <a className="project-link" href={project.repo} target="_blank" rel="noreferrer">
                    View repository <Arrow />
                  </a>
                ) : (
                  <span className="project-link project-link-label">Industry project</span>
                )}
              </div>
              <div className="project-mark" aria-hidden="true">
                <span>{project.number}</span>
                <div />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills-section" id="skills" aria-labelledby="skills-title">
        <div className="section-heading compact">
          <p className="eyebrow">Capabilities</p>
          <h2 id="skills-title">From prototype to working product.</h2>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article key={group.label}>
              <span>0{index + 1}</span>
              <h3>{group.label}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="process-line" aria-label="Development approach">
          <span>Understand</span>
          <i />
          <span>Architect</span>
          <i />
          <span>Build</span>
          <i />
          <span>Validate</span>
          <i />
          <span>Deploy</span>
        </div>
      </section>

      <section className="section about-section" id="about" aria-labelledby="about-title">
        <div className="about-intro">
          <p className="eyebrow">About</p>
          <h2 id="about-title">
            Curious about the model. Focused on the outcome.
          </h2>
          <p>
            I’m Sachin Thakur, an AI/Python developer with hands-on industry experience
            building document-intelligence workflows, agent prototypes, RAG pipelines,
            and enterprise integrations. I focus on scalable systems that are accurate,
            useful, and ready for real users.
          </p>
        </div>

        <div className="timeline">
          <p className="timeline-section-label">Experience</p>
          <article>
            <span>Apr—May 2026</span>
            <div>
              <h3>AI/Python Developer</h3>
              <p>LBM Solutions Pvt. Ltd. · Mohali, Punjab</p>
              <ul className="timeline-details">
                <li>Built AI document-processing and workflow-automation applications using Python, FastAPI, and LLMs.</li>
                <li>Developed OCR-to-validated-JSON pipelines with PaddleOCR, Ollama models, and Pydantic schemas.</li>
                <li>Worked on MCP integrations, Claude Custom Connectors, and prompt optimization for production workflows.</li>
              </ul>
            </div>
          </article>
          <article>
            <span>Jan—Mar 2026</span>
            <div>
              <h3>AI/Python Intern</h3>
              <p>LBM Solutions Pvt. Ltd. · Mohali, Punjab</p>
              <ul className="timeline-details">
                <li>Built AI-agent prototypes for workflow automation and information retrieval.</li>
                <li>Contributed to RAG pipelines, API development, and enterprise AI integrations.</li>
              </ul>
            </div>
          </article>
          <article>
            <span>Sep 2024—Dec 2025</span>
            <div>
              <h3>Management Trainee</h3>
              <p>Rabisan Institute of Electrohomeopathy Education &amp; Research Foundation · Dharamshala, Himachal Pradesh</p>
              <ul className="timeline-details">
                <li>Managed ERP records, institutional data, certificates, and administrative documents.</li>
                <li>Supported admissions, events, daily operations, and institutional communications.</li>
              </ul>
            </div>
          </article>
          <p className="timeline-section-label education-label">Education</p>
          <article>
            <span>2022—2024</span>
            <div>
              <h3>Master of Computer Applications</h3>
              <p>Lovely Professional University · Punjab, India</p>
              <small>CGPA: 8.07/10</small>
            </div>
          </article>
          <article>
            <span>2018—2021</span>
            <div>
              <h3>Bachelor of Computer Applications</h3>
              <p>Dronacharya PG College of Education · Himachal Pradesh, India</p>
              <small>CGPA: 7.65/10</small>
            </div>
          </article>
        </div>

        <div className="certifications" aria-labelledby="certifications-title">
          <div>
            <p className="eyebrow">Credentials</p>
            <h2 id="certifications-title">Certifications</h2>
          </div>
          <ol>
            <li><span>2024</span><strong>Machine Learning and Data Science</strong><small>GeeksforGeeks</small></li>
            <li><span>2023</span><strong>C++ Programming</strong><small>Cipher Schools</small></li>
            <li><span>2022</span><strong>Data Science and Analytics</strong><small>C-DAC, Mohali</small></li>
          </ol>
        </div>

        <div className="contact-panel">
          <div>
            <p className="eyebrow">Let’s build something useful</p>
            <h2>Have an AI problem worth solving?</h2>
          </div>
          <div className="contact-links">
            {profile.email ? (
              <a href={`mailto:${profile.email}`}>Email me <Arrow /></a>
            ) : (
              <span className="is-placeholder" title="Add your email in app/page.tsx">
                Add email <Arrow />
              </span>
            )}
            <a href={profile.phoneHref}>{profile.phone} <Arrow /></a>
            <ExternalLink href={profile.github} className="text-link">
              GitHub <Arrow />
            </ExternalLink>
            <ExternalLink href={profile.linkedin} className="text-link">
              LinkedIn <Arrow />
            </ExternalLink>
          </div>
        </div>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Sachin Thakur</p>
        <p>Designed around practical AI and clear thinking.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
