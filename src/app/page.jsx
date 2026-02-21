import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-sun"></div>
        <div className="hero-dots"></div>
        <div className="hero-inner">
          <div>
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              For Filipino families
            </div>
            <h1>A guiding <em>light</em> for your child&apos;s ASD journey</h1>
            <p className="hero-sub">
              Evidence-based resources, practical tools, and a growing community of Filipino
              parents navigating autism spectrum disorder &mdash; together.
            </p>
            <div className="hero-actions">
              <Link href="/understanding-asd" className="btn btn-primary">
                Start Learning
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="3" y1="8" x2="13" y2="8" />
                  <polyline points="9,4 13,8 9,12" />
                </svg>
              </Link>
              <a href="https://atec-screener.vercel.app" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Explore Free Tools
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-card-label">Research Insight</div>
              <div className="hero-card-stat">
                <span className="hero-card-num">71%</span>
                <span className="hero-card-unit">of children with ASD</span>
              </div>
              <p className="hero-card-desc">
                test positive for Folate Receptor Alpha Autoantibodies (FRAAs), a treatable
                condition that may be a key to unlocking your child&apos;s potential.
              </p>
              <div className="hero-card-bar">
                <div className="hero-card-bar-fill"></div>
              </div>
              <span className="hero-card-bar-label">FRAA prevalence in ASD &mdash; Frye et al.</span>
            </div>
            <div className="hero-float-card hero-float-1">
              <div className="hero-float-inner">
                <div className="hero-float-icon" style={{ background: '#E8F8F0' }}>&#9745;</div>
                <div>
                  <div className="hero-float-text">ATEC Screener</div>
                  <div className="hero-float-sub">Free &amp; instant scoring</div>
                </div>
              </div>
            </div>
            <div className="hero-float-card hero-float-2">
              <div className="hero-float-inner">
                <div className="hero-float-icon" style={{ background: '#FFF4DE' }}>&#9876;</div>
                <div>
                  <div className="hero-float-text">Doctor Directory</div>
                  <div className="hero-float-sub">Metro Manila &amp; beyond</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="trust-bar">
        <div className="trust-inner">
          <span className="trust-item">&#128218; Based on peer-reviewed research</span>
          <span className="trust-item">&#128161; Written by a parent, for parents</span>
          <span className="trust-item">&#127467;&#127469; Philippines-focused resources</span>
          <span className="trust-item">&#128274; 100% free &amp; non-commercial</span>
        </div>
      </div>

      {/* MISSION */}
      <section className="section mission" id="about">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-visual animate-on-scroll">
              <div className="mission-quote">
                <span className="mission-quote-mark">&ldquo;</span>
                Every parent deserves access to the science that could change their child&apos;s
                life &mdash; not just the ones who can afford a specialist abroad.
              </div>
            </div>
            <div className="animate-on-scroll" style={{ transitionDelay: '0.15s' }}>
              <div className="section-label">Our Mission</div>
              <h2 className="section-title">
                Bridging the gap between research &amp; Filipino families
              </h2>
              <p className="section-desc" style={{ marginBottom: 24 }}>
                Liwanag was born from one parent&apos;s journey to understand the biomedical roots
                of their child&apos;s autism. What we found was a world of research &mdash; on
                Cerebral Folate Deficiency, mitochondrial dysfunction, and targeted interventions
                &mdash; that most families in the Philippines never hear about.
              </p>
              <p className="section-desc">
                We believe that knowledge should not be gated by geography or income. Our goal is
                to make cutting-edge, evidence-based information accessible, understandable, and
                actionable for every Filipino family navigating ASD.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT AREAS */}
      <section className="section" id="learn" style={{ background: 'var(--light-gray)' }}>
        <div className="container">
          <div className="animate-on-scroll" style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto' }}>
            <div className="section-label">What You&apos;ll Find</div>
            <h2 className="section-title">Everything in one place</h2>
            <p className="section-desc" style={{ margin: '0 auto' }}>
              From understanding your child&apos;s diagnosis to finding the right doctor and
              building an intervention plan grounded in science.
            </p>
          </div>

          <div className="areas-grid">
            <Link href="/understanding-asd" className="area-card animate-on-scroll" style={{ textDecoration: 'none' }}>
              <div className="area-card-accent" style={{ background: 'linear-gradient(90deg, var(--teal), #3BB09F)' }}></div>
              <div className="area-icon" style={{ background: 'var(--teal-light)' }}>&#128218;</div>
              <h3>Understanding ASD</h3>
              <p>Clear, compassionate explanations of autism spectrum disorder &mdash; what it is, how it presents, and what it means for your family in the Philippine context.</p>
              <span className="area-card-link">Explore guides &rarr;</span>
            </Link>

            <Link href="/cfd-fraa" className="area-card animate-on-scroll" style={{ textDecoration: 'none', transitionDelay: '0.08s' }}>
              <div className="area-card-accent" style={{ background: 'linear-gradient(90deg, var(--coral), #F29B8A)' }}></div>
              <div className="area-icon" style={{ background: 'var(--coral-light)' }}>&#129504;</div>
              <h3>CFD &amp; FRAA Testing</h3>
              <p>Learn about Cerebral Folate Deficiency and Folate Receptor Alpha Autoantibodies &mdash; a treatable condition found in 71% of children with ASD.</p>
              <span className="area-card-link">Learn about testing &rarr;</span>
            </Link>

            <Link href="/supplements" className="area-card animate-on-scroll" style={{ textDecoration: 'none', transitionDelay: '0.16s' }}>
              <div className="area-card-accent" style={{ background: 'linear-gradient(90deg, var(--gold), #F2C56B)' }}></div>
              <div className="area-icon" style={{ background: 'var(--gold-light)' }}>&#127866;</div>
              <h3>Supplements &amp; Protocols</h3>
              <p>Evidence-rated guides to interventions like leucovorin, CoQ10, omega-3s, and nutritional support &mdash; with honest assessments of what works.</p>
              <span className="area-card-link">View protocols &rarr;</span>
            </Link>

            <div className="area-card animate-on-scroll" style={{ transitionDelay: '0.24s' }}>
              <div className="area-card-accent" style={{ background: 'linear-gradient(90deg, #7C5CBF, #A78BDB)' }}></div>
              <div className="area-icon" style={{ background: '#F3EEFF' }}>&#9878;</div>
              <h3>Mitochondrial Health</h3>
              <p>Understanding the role of mitochondrial dysfunction in autism and the biomedical approaches that can support your child&apos;s cellular energy production.</p>
              <span className="area-card-link" style={{ opacity: 0.4 }}>Coming soon &rarr;</span>
            </div>

            <div className="area-card animate-on-scroll" style={{ transitionDelay: '0.32s' }}>
              <div className="area-card-accent" style={{ background: 'linear-gradient(90deg, var(--teal-dark), var(--teal))' }}></div>
              <div className="area-icon" style={{ background: 'var(--teal-light)' }}>&#128483;</div>
              <h3>Speech &amp; Therapy</h3>
              <p>How biomedical interventions connect to speech-language pathology and occupational therapy &mdash; and why addressing root causes may unlock therapy gains.</p>
              <span className="area-card-link" style={{ opacity: 0.4 }}>Coming soon &rarr;</span>
            </div>

            <Link href="/research" className="area-card animate-on-scroll" style={{ textDecoration: 'none', transitionDelay: '0.40s' }}>
              <div className="area-card-accent" style={{ background: 'linear-gradient(90deg, var(--navy), var(--navy-light))' }}></div>
              <div className="area-icon" style={{ background: '#E8ECF4' }}>&#127891;</div>
              <h3>Research Library</h3>
              <p>Curated summaries of the most important studies on ASD biomedical interventions, rated by evidence quality so you can make informed decisions.</p>
              <span className="area-card-link">Browse studies &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="section tools" id="tools">
        <div className="container">
          <div className="animate-on-scroll">
            <div className="section-label">Free Tools</div>
            <h2 className="section-title">Practical tools for your journey</h2>
            <p className="section-desc">Built by a parent, backed by science, free for everyone.</p>
          </div>

          <div className="tools-grid">
            <div className="tool-card animate-on-scroll">
              <span className="tool-badge tool-badge-live">&#9679; Live</span>
              <h3>ATEC Screener</h3>
              <p>The Autism Treatment Evaluation Checklist &mdash; 77 items across 4 domains with instant scoring, PDF export, and progress tracking over time. Use it right now.</p>
              <a href="https://atec-screener.vercel.app" className="tool-card-link" target="_blank" rel="noopener noreferrer">
                Open ATEC Screener &rarr;
              </a>
            </div>
            <div className="tool-card animate-on-scroll" style={{ transitionDelay: '0.1s' }}>
              <span className="tool-badge tool-badge-soon">Coming Soon</span>
              <h3>Supplement Tracker</h3>
              <p>Track your child&apos;s supplement protocol, dosages, and responses over time. Set reminders and share reports with your doctor.</p>
              <span className="tool-card-link" style={{ opacity: 0.4, cursor: 'default' }}>
                In development &rarr;
              </span>
            </div>
            <div className="tool-card animate-on-scroll" style={{ transitionDelay: '0.2s' }}>
              <span className="tool-badge tool-badge-soon">Coming Soon</span>
              <h3>Evidence Rater</h3>
              <p>Look up any supplement or intervention and see its evidence rating for autism &mdash; powered by curated research summaries.</p>
              <span className="tool-card-link" style={{ opacity: 0.4, cursor: 'default' }}>
                In development &rarr;
              </span>
            </div>
            <div className="tool-card animate-on-scroll" style={{ transitionDelay: '0.3s' }}>
              <span className="tool-badge tool-badge-soon">Coming Soon</span>
              <h3>Therapy Progress Journal</h3>
              <p>Document OT and SLP session observations, track milestones, and share a timeline with your child&apos;s therapy team.</p>
              <span className="tool-card-link" style={{ opacity: 0.4, cursor: 'default' }}>
                In development &rarr;
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* DOCTOR DIRECTORY */}
      <section className="section directory" id="directory">
        <div className="container">
          <div className="directory-grid">
            <div className="animate-on-scroll">
              <div className="section-label">Doctor Directory</div>
              <h2 className="section-title">Find the right specialist in the Philippines</h2>
              <p className="section-desc" style={{ marginBottom: 24 }}>
                A curated directory of developmental pediatricians, functional medicine
                practitioners, and other specialists experienced with biomedical approaches to
                autism.
              </p>
              <p className="section-desc" style={{ marginBottom: 32 }}>
                Each listing includes their specialties, approach to biomedical interventions,
                clinic locations, and what to expect at a first visit.
              </p>
              <Link href="/doctors" className="btn btn-primary">Browse Directory</Link>
            </div>
            <div className="dir-cards animate-on-scroll" style={{ transitionDelay: '0.15s' }}>
              <div className="dir-card">
                <div className="dir-avatar" style={{ background: 'var(--teal-light)' }}>&#129458;</div>
                <div>
                  <div className="dir-name">Functional Medicine Pediatrician</div>
                  <div className="dir-spec">Biomedical interventions &bull; Nutritional therapy</div>
                  <div className="dir-loc">&#128205; Metro Manila</div>
                </div>
              </div>
              <div className="dir-card">
                <div className="dir-avatar" style={{ background: 'var(--gold-light)' }}>&#129458;</div>
                <div>
                  <div className="dir-name">Developmental Pediatrician</div>
                  <div className="dir-spec">ASD evaluation &bull; Early intervention</div>
                  <div className="dir-loc">&#128205; Quezon City / Makati</div>
                </div>
              </div>
              <div className="dir-card">
                <div className="dir-avatar" style={{ background: 'var(--coral-light)' }}>&#129514;</div>
                <div>
                  <div className="dir-name">Metabolic Genetics Specialist</div>
                  <div className="dir-spec">Inborn errors of metabolism &bull; Genetic testing</div>
                  <div className="dir-loc">&#128205; UP-PGH / St. Luke&apos;s</div>
                </div>
              </div>
              <div className="dir-card">
                <div className="dir-avatar" style={{ background: '#F3EEFF' }}>&#128105;&zwj;&#9877;</div>
                <div>
                  <div className="dir-name">Integrative Pediatric Neurologist</div>
                  <div className="dir-spec">Mitochondrial dysfunction &bull; FRAA testing</div>
                  <div className="dir-loc">&#128205; BGC / Pasig</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container animate-on-scroll">
          <div className="section-label">Join Us</div>
          <h2 className="section-title">You are not alone on this journey</h2>
          <p className="section-desc" style={{ maxWidth: 480, margin: '0 auto 36px' }}>
            Liwanag is a growing resource built by parents, for parents. Stay updated as we add
            new guides, tools, and community features.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/understanding-asd" className="btn btn-primary">Start Learning</Link>
            <a href="https://atec-screener.vercel.app" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              Explore Tools
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
