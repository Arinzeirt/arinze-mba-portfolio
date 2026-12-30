const navigation = [
  ["About", "#profile"],
  ["Expertise", "#focus"],
  ["Projects", "#ventures"],
  ["Press", "#press"],
  ["Contact", "#contact"]
];

const facts = [
  ["ROLE", "Researcher & Enterprise Security Architect"],
  ["BUILDING", "Enet Technologies"],
  ["FRONTIER", "Post-Quantum Readiness"],
  ["PURPOSE", "Inspiring the next generation"]
];

const focusAreas = [
  ["01", "Enterprise security architecture", "Connecting security design, business priorities, technology and governance."],
  ["02", "Post-quantum readiness", "Exploring cryptographic discovery, agility and the organisational journey towards quantum resilience."],
  ["03", "Cybersecurity & digital trust", "Turning complex security challenges into practical capabilities and stronger digital systems."],
  ["04", "Technology, science & ideas", "Following curiosity across engineering, philosophy, emerging science and the future of innovation."]
];

const ventures = [
  ["ENTERPRISE PLATFORM", "Enterprise Quantum Migration Platform", "A governance-first approach to understanding cryptographic exposure and coordinating post-quantum readiness."],
  ["PODCAST", "Becoming Podcast", "An open-mic conversation podcast dedicated to encouraging builders and future thinkers."],
  ["COMPANY", "Enet Technologies", "The technology company I founded to build practical cybersecurity capabilities and secure digital solutions."],
  ["COMMUNITY", "Quantum Ready Africa", "An initiative to expand awareness, dialogue and practical readiness for the quantum era across Africa."]
];

const hotTakes = [
  ["01 / SYSTEM DESIGN", "Good system design is not merely about making things work. It is about making them work together, predictably, securely and sustainably.", "A reminder that resilient systems are designed around relationships, constraints and long-term outcomes."],
  ["02 / NATURE & TECHNOLOGY", "Nature has spent billions of years perfecting systems. Perhaps technology's greatest lesson is not to compete with nature, but to learn from how it works.", "An approach rooted in observing natural principles and applying their lessons thoughtfully to technological design."],
  ["03 / HUMAN PURPOSE", "Technology should expand the possibilities of human potential, not diminish the value of human purpose.", "Progress matters most when it strengthens what people can imagine, create and contribute."]
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <span className="header-spacer" aria-hidden="true" />
        <nav aria-label="Main navigation">{navigation.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
        <a className="header-cta" href="#clarity">Start a conversation</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-orbit" />
        <div className="hero-main">
          <p className="hero-name"><span className="hero-rule" /> TECHNOLOGY · SECURITY · INNOVATION</p>
          <h1>Building with<br /><em>curiosity.</em><br />Thinking beyond<br /><em>today.</em></h1>
          <p className="hero-copy">Technology entrepreneur and enterprise security architect exploring secure technology, post-quantum readiness and the ideas shaping our future.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#ventures">Explore projects</a>
            <a className="text-link" href="#profile">The vision</a>
          </div>
          
        </div>
        <aside className="profile-card">
          <img className="portrait-image" src="/arinze-mba-portrait.jpg" alt="Portrait of Arinze Mba" />
          <div className="profile-card-bottom"><strong>ARINZE MBA</strong><span>RESEARCHER · ENTERPRISE SECURITY ARCHITECT</span><span>FOUNDER, ENET TECHNOLOGIES</span><span>FOUNDER, ELYSIUM RESEARCH GROUP</span></div>
        </aside>
      </section>

      <section className="snapshot" id="snapshot">
        <div className="snapshot-heading"><span className="section-kicker">AREAS OF WORK</span><span className="snapshot-caption">SELECTED FOCUS</span></div>
        <div className="fact-grid">{facts.map(([label, value]) => <div className="fact" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      </section>

      <section className="profile section" id="profile">
        <div className="profile-aside"><div className="section-kicker">01 / THE PERSON BEHIND THE WORK</div><img className="profile-about-image" src="/arinze-about-portrait.png" alt="Arinze Mba in traditional attire" /></div>
        <div className="profile-copy">
          <p className="statement">I am interested in what becomes possible when <em>technology, clear thinking and human purpose</em> meet.</p>
          <div className="profile-columns">
            <p>I am an enterprise security architect and technology entrepreneur, and the founder of Enet Technologies. My professional work focuses on cybersecurity, secure systems, cryptographic resilience and the challenges organisations face as technology evolves.</p>
            <p>Beyond the work itself, I am motivated by learning, building institutions and helping more young people see themselves as contributors to science, technology and Africa&apos;s future. This site brings those different parts of my journey into one place.</p>
          </div>
        </div>
      </section>

      <section className="focus section" id="focus">
        <div className="section-heading"><div><div className="section-kicker">02 / PROFESSIONAL FOCUS</div><h2>Where I spend<br /><em>my attention.</em></h2></div><p>My work sits across architecture, security, emerging technology and the decisions that turn ideas into resilient systems.</p></div>
        <div className="focus-list">{focusAreas.map(([number, title, detail]) => <article className="focus-item" key={number}><span>{number}</span><h3>{title}</h3><p>{detail}</p></article>)}</div>
      </section>

      <section className="ventures section" id="ventures">
        <div className="section-heading"><div><div className="section-kicker">03 / WHAT I&apos;M BUILDING</div><h2>Ideas taking<br /><em>practical form.</em></h2></div><p>A selection of ventures and initiatives connected to secure technology, enterprise readiness and knowledge-sharing.</p></div>
        <div className="venture-grid">{ventures.map(([tag, title, detail], i) => <article className="venture-card" key={title}><div className="venture-meta"><span>{tag}</span><span>0{i+1}</span></div><h3>{title}</h3><p>{detail}</p></article>)}</div>
      </section>

      <section className="ideas section" id="ideas">
        <div className="section-heading"><div><div className="section-kicker">04 / NOTES, POSITIONS & HOT TAKES</div><h2>A few things<br /><em>I keep coming back to.</em></h2></div><p>Short perspectives on security, innovation, learning and the choices shaping our future.</p></div>
        <div className="takes-list">{hotTakes.map(([tag, title, detail]) => <article className="take" key={tag}><span>{tag}</span><div><h3>{title}</h3><p>{detail}</p></div></article>)}</div>
      </section>

      <section className="beyond section" id="beyond">
        <div className="section-kicker">05 / THE JOURNEY BEYOND TITLES</div>
        <div className="beyond-grid">
          <article className="journey-panel"><p className="eyebrow">SPIRITUALITY · REFLECTION · BECOMING</p><h2>The inner journey<br />is part of <em>the work.</em></h2><p>My story also includes spirituality, self-discovery, reflection and the ongoing process of becoming. I want this space to hold honest questions, lessons and personal reflections — shared as my own journey, not as a prescription for anyone else.</p><a className="text-link" href="mailto:arinze@enetinnovative.com?subject=Conversation%20about%20the%20inner%20journey">Continue the conversation</a></article>
          <article className="alchemy-panel"><p className="eyebrow">ALCHEMY · FIRST PRINCIPLES · SCIENCE</p><h2>Curiosity is a bridge<br />between <em>worlds.</em></h2><p>I am fascinated by alchemy as a historical and philosophical pursuit of transformation, and by the human impulse to observe, question and experiment. I explore its relationship to the evolution of scientific thought without confusing historical alchemy with modern scientific method.</p><a className="text-link" href="mailto:arinze@enetinnovative.com?subject=Alchemy%20and%20science">Explore this interest</a></article>
        </div>
      </section>

      <section className="impact section" id="impact">
        <div className="section-kicker">06 / THE BIGGER PURPOSE</div>
        <div>
          <p className="eyebrow">FOR THE NEXT GENERATION</p><h2>Making room for the<br /><em>next curious mind.</em></h2><p>I want more young people — especially across Africa — to see science and technology as fields they can question, shape and lead. Through mentorship, speaking, learning communities and practical projects, my goal is to encourage the next generation of builders and thoughtful problem-solvers.</p><div className="hero-actions"><a className="button button-primary" href="https://calendly.com/nally-arinze/30min" target="_blank" rel="noreferrer">Book a free clarity session</a><a className="text-link" href="https://chat.whatsapp.com/FAme6bGgZpMGzemoXeHwjw?s=cl&amp;p=i&amp;iam=2" target="_blank" rel="noreferrer">Join my training &amp; mentorship community</a></div>
        </div>
      </section>

      <section className="press section" id="press">
        <div className="section-kicker">08 / SPEAKING & PUBLIC ENGAGEMENT</div>
        <div className="press-inner">
          <div className="press-heading">
            <h2>Ideas worth sharing.</h2>
          </div>
          <div className="engagement-list">
            <article className="engagement-card engagement-card-featured">
              <div className="engagement-meta"><span>01 / NATIONAL ENGAGEMENT</span><span>INVITED SPEAKER</span></div>
              <h3>National Security Engagement</h3>
              <p>Invited to contribute to a national-level conversation on the security implications of emerging quantum capabilities and the need to prepare critical information systems.</p>
              <div className="engagement-topic"><span>TOPIC</span><strong>“Harvest Now, Decrypt Later”</strong></div>
            </article>
            <article className="engagement-card engagement-card-offset">
              <div className="engagement-meta"><span>02 / BRITISH COMPUTER SOCIETY</span><span>INVITED SPEAKER</span></div>
              <h3>Summer of PQC 2026</h3>
              <p>Contributed to the webinar series exploring the practical enterprise implications of the post-quantum transition.</p>
              <div className="engagement-topic"><span>TOPIC</span><strong>Enterprise Architecture &amp; Governance</strong></div>
            </article>
            <article className="engagement-card engagement-card-third">
              <div className="engagement-meta"><span>03 / RESEARCH &amp; INNOVATION</span><span>JURY MEMBER</span></div>
              <h3>Zutenium Quantum Research Symposium</h3>
              <p>Served as a jury member, reviewing research contributions focused on post-quantum cryptography and the future of secure systems.</p>
              <div className="engagement-topic"><span>ROLE</span><strong>Research Symposium Jury Member</strong></div>
            </article>
          </div>
        </div>
      </section>

      <section className="recognition section" id="recognition">
        <div className="recognition-inner">
          <div className="recognition-heading"><h2>Awards and recognitions</h2></div>
          <div className="recognition-grid recognition-gallery">
            <article className="recognition-card recognition-award-card recognition-secondary-award">
              <div className="recognition-award-image-wrap">
                <img src="/cyon-award-2022.png" alt="Catholic Youth Organization of Nigeria Award of Excellence on Leadership and Youth Development, presented to Arinze Mbah on 27 November 2022" />
              </div>
              <div className="recognition-award-caption">
                <span className="recognition-type">01 / AWARD OF EXCELLENCE</span>
                <h3>Leadership &amp; Youth Development</h3>
                <p>Catholic Youth Organization of Nigeria · 27 November 2022</p>
              </div>
            </article>
            <article className="recognition-card recognition-award-card recognition-secondary-award">
              <div className="recognition-award-image-wrap">
                <img src="/rise-nigeria-distinguished-speaker-award.png" alt="RISE Nigeria Distinguished Speaker/Panelist award presented to Arinze Mba by the Office of the National Security Adviser, Abuja, December 2026" />
              </div>
              <div className="recognition-award-caption">
                <span className="recognition-type">02 / DISTINGUISHED RECOGNITION</span>
                <h3>Distinguished Speaker / Panellist</h3>
                <p>RISE Nigeria Event · Office of the National Security Adviser (ONSA) · Abuja, December 2026</p>
              </div>
            </article>
            <article className="recognition-card recognition-award-card recognition-secondary-award">
              <div className="recognition-award-image-wrap">
                <img src="/i4-technical-leadership-award.jpg" alt="i4 Integrated Services Ltd award for excellence in technical leadership, capability development and operational resilience, presented to Arinze Mba in Abuja, Nigeria, December 2024" />
              </div>
              <div className="recognition-award-caption">
                <span className="recognition-type">03 / PROFESSIONAL RECOGNITION</span>
                <h3>Technical Leadership &amp; Operational Resilience</h3>
                <p>i4 Integrated Services Ltd · Abuja, Nigeria · December 2024</p>
              </div>
            </article>
          </div>
          <div className="recognition-newsletter">
            <p>Stay updated with what&apos;s coming next. <span>Join my newsletter.</span></p>
            <a className="text-link" href="mailto:arinze@enetinnovative.com?subject=Join%20my%20newsletter&body=Please%20add%20me%20to%20your%20newsletter%20updates.">JOIN THE NEWSLETTER</a>
          </div>
        </div>
      </section>

      <footer className="site-footer"><a className="wordmark" href="#top">AM<span>.</span></a><p>© {new Date().getFullYear()} Arinze Mba · A work in progress, by design.</p><div><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN</a><a href="https://github.com/Arinzeirt" target="_blank" rel="noreferrer">GITHUB</a><a href="mailto:arinze@enetinnovative.com">EMAIL</a></div></footer>
    </main>
  );
}
