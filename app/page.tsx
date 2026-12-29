const navigation = [
  ["About", "#about"],
  ["Expertise", "#expertise"],
  ["Work", "#work"],
  ["Research", "#research"],
  ["Speaking", "#speaking"],
  ["Becoming", "#becoming"],
  ["Clarity", "#clarity"],
  ["Contact", "#contact"]
];

const expertise = [
  {
    number: "01",
    title: "Enterprise Security Architecture",
    detail:
      "Designing security capabilities that align technology, risk, operations and business priorities."
  },
  {
    number: "02",
    title: "Post-Quantum Cryptography",
    detail:
      "Exploring cryptographic discovery, migration planning and governance for long-term digital resilience."
  },
  {
    number: "03",
    title: "Cybersecurity Strategy",
    detail:
      "Translating complex security challenges into practical programmes, capabilities and measurable outcomes."
  },
  {
    number: "04",
    title: "Technology & Innovation",
    detail:
      "Building products, partnerships and initiatives that advance secure digital transformation."
  }
];

const projects = [
  {
    tag: "ENTERPRISE SECURITY · POST-QUANTUM",
    title: "Enterprise Quantum Migration Platform",
    detail:
      "A governance-first approach to helping organisations understand cryptographic exposure and coordinate post-quantum readiness.",
    status: "Platform development and validation"
  },
  {
    tag: "CYBERSECURITY · ENGINEERING",
    title: "PQC Migration Engine",
    detail:
      "A technical initiative focused on discovering cryptographic usage and supporting structured migration planning.",
    status: "Engineering project"
  },
  {
    tag: "COMPANY · CYBERSECURITY",
    title: "Enet Technologies",
    detail:
      "A technology company focused on cybersecurity, secure systems and digital innovation.",
    status: "Founder"
  },
  {
    tag: "COMMUNITY · CAPACITY BUILDING",
    title: "Quantum Ready Africa",
    detail:
      "An initiative designed to grow awareness, dialogue and practical readiness for the quantum era across Africa.",
    status: "Initiative"
  }
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#" aria-label="Arinze Mba home">
          AM<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </nav>
        <a className="header-cta" href="#contact">Let&apos;s connect <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-content">
          <p className="eyebrow"><span className="status-dot" /> TECHNOLOGY · SECURITY · INNOVATION</p>
          <h1>Building a more<br /><em>secure digital</em> future.</h1>
          <p className="hero-copy">
            I&apos;m Arinze Mba — an enterprise security architect and technology
            entrepreneur working at the intersection of cybersecurity,
            cryptographic resilience and digital innovation.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <span>↗</span></a>
            <a className="text-link" href="#about">A little about me <span>↓</span></a>
          </div>
        </div>
        <div className="hero-aside">
          <div className="portrait-placeholder">
            <span>AM</span>
            <small>PORTRAIT TO BE ADDED</small>
          </div>
          <p className="aside-caption">FOUNDER · ENET TECHNOLOGIES<br />AFRICA</p>
        </div>
        <div className="hero-footer">
          <span>INDEPENDENT THINKING. PRACTICAL IMPACT.</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="intro section" id="about">
        <div className="section-kicker">01 / THE PERSON</div>
        <div className="intro-body">
          <p className="lead">
            Technology is moving fast. The real work is making sure the
            systems we build remain <span>secure, resilient and useful.</span>
          </p>
          <div className="intro-columns">
            <p>
              My work centres on enterprise security architecture, cybersecurity
              strategy and the emerging challenge of preparing organisations for
              a post-quantum world.
            </p>
            <p>
              I am also the founder of Enet Technologies, where I focus on
              building practical security capabilities and advancing conversations
              about the future of secure digital infrastructure.
            </p>
          </div>
        </div>
      </section>

      <section className="expertise section" id="expertise">
        <div className="section-heading">
          <div className="section-kicker">02 / WHAT I DO</div>
          <h2>Areas of focus<span>.</span></h2>
          <p>Connecting strategic thinking with the architecture and execution of secure technology.</p>
        </div>
        <div className="expertise-list">
          {expertise.map((item) => (
            <article className="expertise-item" key={item.number}>
              <span className="item-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <span className="item-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="work section" id="work">
        <div className="section-heading">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <h2>Ideas into <em>action.</em></h2>
          <p>Projects and initiatives focused on strengthening digital trust and readiness.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-top"><span>{project.tag}</span><span>0{index + 1}</span></div>
              <h3>{project.title}</h3>
              <p>{project.detail}</p>
              <div className="project-bottom"><span>{project.status}</span><span>↗</span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="research section" id="research">
        <div className="section-kicker">04 / THINKING & RESEARCH</div>
        <div className="research-content">
          <h2>Good security begins with <em>better questions.</em></h2>
          <p>
            I write and speak about cryptographic agility, post-quantum
            readiness, enterprise governance and the choices shaping Africa&apos;s
            digital future.
          </p>
          <div className="research-note">
            <span>RESEARCH NOTE</span>
            <strong>You cannot migrate what you cannot see.</strong>
            <small>Cryptographic discovery as a foundation for enterprise readiness.</small>
          </div>
        </div>
      </section>

      <section className="speaking section" id="speaking">
        <div className="section-kicker">05 / SPEAKING & ENGAGEMENT</div>
        <div className="speaking-content">
          <h2>Making complex ideas<br /><em>matter to people.</em></h2>
          <p>
            Available for selected conversations, conferences, executive
            briefings and knowledge-sharing engagements on cybersecurity,
            enterprise security architecture and post-quantum readiness.
          </p>
          <a className="text-link" href="#contact">Enquire about speaking <span>↗</span></a>
        </div>
      </section>

      <section className="becoming section" id="becoming">
        <div className="section-kicker">06 / THE INNER JOURNEY</div>
        <div className="becoming-content">
          <p className="eyebrow">BEYOND THE PROFESSIONAL TITLE</p>
          <h2>The work within<br /><em>shapes the work we do.</em></h2>
          <p>
            My journey is also one of reflection, spirituality and becoming.
            I am interested in the questions that shape how we see ourselves,
            understand the world and choose what to create. This is a personal
            space for sharing that journey honestly — without presenting one
            person&apos;s path as a formula for everyone.
          </p>
          <p>
            I believe growth asks us to bring curiosity, discipline and
            self-awareness to both our inner lives and our work in the world.
          </p>
        </div>
      </section>

      <section className="alchemy section" id="alchemy">
        <div className="section-kicker">07 / A WAY OF SEEING</div>
        <div className="alchemy-content">
          <p className="eyebrow">ALCHEMY · FIRST PRINCIPLES · SCIENCE</p>
          <h2>From the symbolic<br />to the <em>scientific.</em></h2>
          <p>
            I am drawn to alchemy as a historical and philosophical language
            for transformation: the impulse to observe, question, experiment
            and turn raw possibility into something more refined. My interest
            is in exploring how that spirit of inquiry can sit in conversation
            with modern science, engineering and technology.
          </p>
          <p>
            This is not a claim that alchemy and modern science are the same.
            It is an invitation to explore the history of ideas, the evolution
            of knowledge and the enduring value of curiosity, evidence and
            disciplined experimentation.
          </p>
        </div>
      </section>

      <section className="clarity section" id="clarity">
        <div className="section-kicker">08 / CLARITY CONSULTING</div>
        <div className="clarity-content">
          <p className="eyebrow">THINK CLEARLY · FIND DIRECTION · MOVE INTENTIONALLY</p>
          <h2>Sometimes the next step<br /><em>begins with a conversation.</em></h2>
          <p>
            A focused one-to-one clarity session for people navigating ideas,
            career decisions, technology ambitions or a season of personal
            transition. A space to organise your thinking, examine possibilities
            and leave with clearer next steps.
          </p>
          <p className="clarity-note">
            These sessions are reflective and practical. They are not therapy,
            clinical care or a substitute for professional financial, legal
            or medical advice.
          </p>
          <a className="button button-primary" href="mailto:arinze@enetinnovative.com?subject=Clarity%20Consulting%20Session">
            Enquire about a clarity session <span>↗</span>
          </a>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="section-kicker">09 / START A CONVERSATION</div>
        <div className="contact-content">
          <p className="eyebrow">HAVE A PROJECT, IDEA OR INVITATION?</p>
          <h2>Let&apos;s build what<br /><em>comes next.</em></h2>
          <a className="contact-email" href="mailto:arinze@enetinnovative.com">arinze@enetinnovative.com <span>↗</span></a>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#">AM<span>.</span></a>
        <p>© {new Date().getFullYear()} Arinze Mba. All rights reserved.</p>
        <div><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/Arinzeirt" target="_blank" rel="noreferrer">GitHub ↗</a></div>
      </footer>
    </main>
  );
}