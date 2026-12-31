const navigation = [
  ["About", "#profile"],
  ["Expertise", "#focus"],
  ["Projects", "#ventures"],
  ["Perspectives", "#ideas"],
  ["Speaking", "#press"],
  ["Recognition", "#recognition"]
];

const facts = [
  ["FOCUS", "Enterprise security"],
  ["BUILDING", "Enet Technologies"],
  ["FRONTIER", "Post-quantum readiness"],
  ["COMMITMENT", "Developing people"]
];

const focusAreas = [
  ["01", "Enterprise security architecture", "Designing security around business priorities, technology and governance."],
  ["02", "Post-quantum readiness", "Cryptographic discovery, agility and practical preparation for quantum-era risk."],
  ["03", "Cybersecurity and digital trust", "Building stronger security capabilities and more dependable digital systems."],
  ["04", "Technology and innovation", "Exploring emerging ideas and turning useful insight into practical progress."]
];

const ventures = [
  ["ENTERPRISE PLATFORM", "Enterprise Quantum Migration Platform", "A governance-led approach to cryptographic visibility and post-quantum readiness."],
  ["PODCAST", "Becoming Podcast", "Conversations about growth, ideas, the changing world and the people shaping what comes next."],
  ["COMPANY", "Enet Technologies", "Building cybersecurity capabilities and secure digital solutions for organisations."],
  ["COMMUNITY", "Quantum Ready Africa", "Growing awareness, collaboration and practical readiness for the quantum era across Africa."]
];

const perspectives = [
  ["SYSTEM DESIGN", "Good system design is about making things work together — securely, predictably and sustainably."],
  ["NATURE AND TECHNOLOGY", "Nature offers a remarkable study in systems, adaptation and balance. Technology has much to learn from it."],
  ["HUMAN PURPOSE", "Technology matters most when it expands human potential and creates room for meaningful contribution."]
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Arinze Mba home">AM<span>.</span></a>
        <nav aria-label="Main navigation">
          {navigation.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="mailto:arinze@enetinnovative.com?subject=Professional%20enquiry">Start a conversation</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-main">
          <p className="hero-name"><span className="hero-rule" /> TECHNOLOGY · SECURITY · INNOVATION</p>
          <h1>Building with<br /><em>curiosity.</em><br />Thinking beyond<br /><em>today.</em></h1>
          <p className="hero-copy">Technology entrepreneur and enterprise security architect working across secure systems, post-quantum readiness and ideas shaping the future.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#ventures">Explore my work</a>
            <a className="text-link" href="#profile">About me</a>
          </div>
        </div>
        <aside className="profile-card">
          <img className="portrait-image" src="/arinze-mba-portrait.jpg" alt="Portrait of Arinze Mba" />
          <div className="profile-card-bottom">
            <strong>ARINZE MBA</strong>
            <span>ENTERPRISE SECURITY ARCHITECT</span>
            <span>FOUNDER, ENET TECHNOLOGIES</span>
            <span>FOUNDER, ELYSIUM RESEARCH GROUP</span>
          </div>
        </aside>
      </section>

      <section className="snapshot" id="snapshot">
        <div className="snapshot-heading"><span className="section-kicker">AREAS OF WORK</span><span className="snapshot-caption">A PRACTICAL OUTLOOK</span></div>
        <div className="fact-grid">
          {facts.map(([label, value]) => <div className="fact" key={label}><span>{label}</span><strong>{value}</strong></div>)}
        </div>
      </section>

      <section className="profile section" id="profile">
        <div className="profile-aside">
          <div className="section-kicker">01 / ABOUT</div>
          <img className="profile-about-image" src="/arinze-about-portrait.png" alt="Arinze Mba in traditional attire" />
        </div>
        <div className="profile-copy">
          <p className="statement">I am interested in what becomes possible when <em>technology, clear thinking and human purpose</em> come together.</p>
          <div className="profile-columns">
            <p>I am an enterprise security architect and technology entrepreneur, and the founder of Enet Technologies. My work focuses on cybersecurity, secure systems and helping organisations navigate emerging technology risks.</p>
            <p>I am equally committed to learning, building institutions and creating opportunities for young people to contribute to science and technology. This site brings those interests, projects and perspectives together.</p>
          </div>
        </div>
      </section>

      <section className="focus section" id="focus">
        <div className="section-heading">
          <div><div className="section-kicker">02 / PROFESSIONAL FOCUS</div><h2>Where I put<br /><em>my attention.</em></h2></div>
          <p>Connecting security architecture, emerging technology and the decisions that make digital systems resilient.</p>
        </div>
        <div className="focus-list">
          {focusAreas.map(([number, title, detail]) => <article className="focus-item" key={number}><span>{number}</span><h3>{title}</h3><p>{detail}</p></article>)}
        </div>
      </section>

      <section className="ventures section" id="ventures">
        <div className="section-heading">
          <div><div className="section-kicker">03 / SELECTED WORK</div><h2>Ideas taking<br /><em>practical form.</em></h2></div>
          <p>Ventures and initiatives focused on secure technology, enterprise readiness and knowledge-sharing.</p>
        </div>
        <div className="venture-grid">
          {ventures.map(([tag, title, detail], i) => <article className="venture-card" key={title}><div className="venture-meta"><span>{tag}</span><span>0{i+1}</span></div><h3>{title}</h3><p>{detail}</p></article>)}
        </div>
      </section>

      <section className="ideas section" id="ideas">
        <div className="section-heading">
          <div><div className="section-kicker">04 / PERSPECTIVES</div><h2>Ideas I return<br /><em>to often.</em></h2></div>
          <p>Thoughts on systems, innovation and the relationship between technology and people.</p>
        </div>
        <div className="takes-list">
          {perspectives.map(([tag, statement]) => <article className="take" key={tag}><span>{tag}</span><div><h3>{statement}</h3></div></article>)}
        </div>
      </section>

      <section className="beyond section" id="beyond">
        <div className="section-kicker">05 / BEYOND THE PROFESSIONAL</div>
        <div className="beyond-grid">
          <article className="journey-panel">
            <p className="eyebrow">SPIRITUALITY · REFLECTION · BECOMING</p>
            <h2>The inner journey<br />is part of <em>the work.</em></h2>
            <p>Spirituality, self-discovery and reflection are part of how I understand growth. I share these as personal reflections, not prescriptions.</p>
          </article>
          <article className="alchemy-panel">
            <p className="eyebrow">ALCHEMY · FIRST PRINCIPLES · SCIENCE</p>
            <h2>Curiosity connects<br /><em>different worlds.</em></h2>
            <p>I am interested in alchemy as a historical and philosophical pursuit of transformation, and in how observation and experimentation shaped the evolution of scientific thought.</p>
          </article>
        </div>
      </section>

      <section className="impact section" id="impact">
        <div className="section-kicker">06 / PEOPLE AND PURPOSE</div>
        <div>
          <p className="eyebrow">FOR THE NEXT GENERATION</p>
          <h2>Making room for the<br /><em>next curious mind.</em></h2>
          <p>I want more young people, especially across Africa, to see science and technology as fields they can question, shape and lead. Through mentorship, speaking and practical learning communities, I support the next generation of builders and problem-solvers.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://chat.whatsapp.com/FAme6bGgZpMGzemoXeHwjw?s=cl&amp;p=i&amp;iam=2" target="_blank" rel="noreferrer">Join the learning community</a>
            <a className="text-link" href="mailto:arinze@enetinnovative.com?subject=Mentorship%20and%20speaking%20enquiry">Enquire about mentorship or speaking</a>
          </div>
        </div>
      </section>

      <section className="press section" id="press">
        <div className="section-kicker">07 / SPEAKING AND PUBLIC ENGAGEMENT</div>
        <div className="press-inner">
          <div className="press-heading"><h2>Engagements worth <em>sharing.</em></h2></div>
          <div className="engagement-list">
            <article className="engagement-card">
              <div className="engagement-meta"><span>01 / NATIONAL SECURITY</span><span>INVITED SPEAKER</span></div>
              <h3>National Security Engagement</h3>
              <p>Addressed the security implications of emerging quantum capabilities, including the risk of “Harvest Now, Decrypt Later”.</p>
              <p className="engagement-organiser">ORGANISED BY · National Cybersecurity Coordination Centre (NCCC), Abuja, Nigeria</p>
            </article>
            <article className="engagement-card">
              <div className="engagement-meta"><span>02 / SUMMER OF PQC 2026</span><span>INVITED SPEAKER</span></div>
              <h3>Summer of PQC</h3>
              <p>Presented enterprise perspectives on post-quantum readiness, with a focus on architecture and governance.</p>
              <p className="engagement-organiser">ORGANISED BY · British Computer Society (BCS)</p>
            </article>
            <article className="engagement-card">
              <div className="engagement-meta"><span>03 / RESEARCH AND INNOVATION</span><span>JURY MEMBER</span></div>
              <h3>Quantum Reach Post-Quantum Research Symposium 2026</h3>
              <p>Reviewed research contributions in post-quantum cryptography and secure systems as a symposium jury member.</p>
              <p className="engagement-organiser">ORGANISED BY · Zutenium Quantum Consortium</p>
            </article>
          </div>
        </div>
      </section>

      <section className="recognition section" id="recognition">
        <div className="recognition-inner">
          <div className="recognition-heading"><h2>Awards and recognition</h2></div>
          <div className="recognition-grid recognition-gallery">
            <article className="recognition-card recognition-award-card">
              <div className="recognition-award-image-wrap"><img src="/cyon-award-2022.png" alt="Catholic Youth Organization of Nigeria Award of Excellence in Leadership and Youth Development, presented to Arinze Mbah on 27 November 2022" /></div>
              <div className="recognition-award-caption">
                <span className="recognition-type">01 / AWARD OF EXCELLENCE</span>
                <h3>Leadership and Youth Development</h3>
                <p>Catholic Youth Organization of Nigeria · 27 November 2022</p>
              </div>
            </article>
            <article className="recognition-card recognition-award-card">
              <div className="recognition-award-image-wrap"><img src="/rise-nigeria-distinguished-speaker-award.png" alt="RISE Nigeria Distinguished Speaker and Panellist award presented to Arinze Mba by the Office of the National Security Adviser" /></div>
              <div className="recognition-award-caption">
                <span className="recognition-type">02 / DISTINGUISHED RECOGNITION</span>
                <h3>Distinguished Speaker and Panellist</h3>
                <p>RISE Nigeria Event · Office of the National Security Adviser · Abuja, December 2026</p>
              </div>
            </article>
            <article className="recognition-card recognition-award-card">
              <div className="recognition-award-image-wrap"><img src="/i4-technical-leadership-award.png" alt="i4 Integrated Services Ltd award for technical leadership, capability development and operational resilience" /></div>
              <div className="recognition-award-caption">
                <span className="recognition-type">03 / PROFESSIONAL RECOGNITION</span>
                <h3>Technical Leadership and Operational Resilience</h3>
                <p>i4 Integrated Services Ltd · Abuja, Nigeria · December 2024</p>
              </div>
            </article>
          </div>
          <div className="recognition-newsletter">
            <div className="future-quote">
              <blockquote>“The future has arrived — it’s just not evenly distributed yet.”</blockquote>
              <cite>— William Gibson</cite>
            </div>
            <p className="newsletter-invitation">I’m interested in helping change that — through secure systems, practical innovation and wider access to technology. If these ideas matter to you, stay in the conversation.</p>
            <a className="text-link" href="mailto:arinze@enetinnovative.com?subject=Keep%20me%20informed">Stay in touch</a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#top">AM<span>.</span></a>
        <p>© {new Date().getFullYear()} Arinze Mba</p>
        <div><a href="https://www.linkedin.com/in/arinzeirt/" target="_blank" rel="noreferrer">LINKEDIN</a><a href="https://github.com/Arinzeirt" target="_blank" rel="noreferrer">GITHUB</a><a href="mailto:arinze@enetinnovative.com">EMAIL</a></div>
      </footer>
    </main>
  );
}
