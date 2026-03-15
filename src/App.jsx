import heroImage from '../assets/hero_image.png'

function App() {
  return (
    <main className="page">
      <section className="hero-shell">
        <header className="topbar">
          <div className="brand">
            <span className="brand__title">UdyogSetu</span>
            <span className="brand__tagline">Your bridge to industry</span>
          </div>

          <nav className="nav">
            <a href="#problem-statement">Problem Statement</a>
            <a href="#solution">Solution</a>
            <a href="#pricing">Pricing</a>
            <a href="#future">Future</a>
          </nav>

          <div className="topbar__actions">
            <a href="#contact-us" className="topbar__link">
              Contact Us
            </a>
            <a href="#request-demo" className="topbar__button">
              Request a Demo
            </a>
          </div>
        </header>

        <section className="hero">
          <img className="hero__image" src={heroImage} alt="UdyogSetu hero preview" />
          <div className="hero__headline">
            <h1>
              <span className="hero__title-primary">Think, Learn and Earn</span>
              <span className="hero__title-secondary">all in one place</span>
            </h1>
          </div>
        </section>

        <div className="hero__footer">
          <p className="hero__text">Keep up with the technological pace.</p>
          <a href="#ready" className="hero__button">
            Ready to Accelerate
          </a>
        </div>
      </section>

      <section id="solution" className="section section--cards">
        <div className="section__intro">
          <h2>Post-Internship Experience</h2>
          <p>
            High-performing students move beyond training into real projects,
            paid exposure, industry support, and stronger career outcomes.
          </p>
        </div>

        <div className="solution-grid">
          <article className="feature-card feature-card--large">
            <div className="feature-card__visual feature-card__visual--team">
              <div className="mini-window mini-window--workspace">
                <span className="mini-window__title">Incubation track</span>
                <ul className="mini-window__list">
                  <li>Real-world problem solving</li>
                  <li>Mentor-led reviews</li>
                  <li>Startup support</li>
                </ul>
              </div>
              <div className="mini-window mini-window--invite">
                <span className="mini-window__title">Selected students</span>
                <ul className="mini-window__list">
                  <li>Exposure program</li>
                  <li>Incubation cohort</li>
                  <li>Project teams</li>
                </ul>
              </div>
            </div>
            <h3>Startup Incubation Opportunity</h3>
            <p>
              The best students are selected into our startup incubation and
              support program, where they work on solving real-world problems.
            </p>
          </article>

          <article className="feature-card feature-card--wide">
            <div className="feature-card__visual feature-card__visual--schedule">
              <div className="chart-card">
                <span>Program progress</span>
                <div className="chart-bars">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="schedule-card">
                <span className="schedule-card__title">Exposure schedule</span>
                <div className="schedule-card__row">
                  <strong>15</strong>
                  <span>Paid project sprint</span>
                </div>
                <div className="schedule-card__row">
                  <strong>16</strong>
                  <span>Mentor review</span>
                </div>
                <div className="schedule-card__row">
                  <strong>17</strong>
                  <span>Client problem brief</span>
                </div>
              </div>
              <div className="gauge-card">
                <span>Stipend track</span>
                <div className="gauge-card__ring">75%</div>
              </div>
            </div>
            <h3>Exposure With Stipend</h3>
            <p>
              Selected students join the exposure program, work on projects with
              a stipend, and gain first-hand experience solving complex problems.
            </p>
          </article>

          <article className="feature-card feature-card--wide">
            <div className="feature-card__visual feature-card__visual--tasks">
              <div className="timeline-card">
                <span className="timeline-card__label">Career roadmap</span>
                <div className="timeline-card__lane timeline-card__lane--orange" />
                <div className="timeline-card__lane timeline-card__lane--blue" />
              </div>
              <div className="task-board">
                <div className="task-board__column">
                  <span>Portfolio</span>
                  <div className="task-chip">Tailored resume</div>
                </div>
                <div className="task-board__column">
                  <span>Industry profile</span>
                  <div className="task-chip task-chip--muted">LinkedIn upgrade</div>
                </div>
              </div>
            </div>
            <h3>Career Positioning Support</h3>
            <p>
              Students receive a tailored resume, a stronger LinkedIn profile,
              and guided support to present themselves professionally.
            </p>
          </article>

          <article className="feature-card feature-card--compact">
            <div className="feature-card__visual feature-card__visual--widgets">
              <div className="widget-card">
                <span>Certificate</span>
                <strong>Issued</strong>
              </div>
              <div className="widget-card widget-card--small">
                <span>Referrals</span>
              </div>
              <div className="widget-card widget-card--small">
                <span>Industry access</span>
              </div>
            </div>
            <h3>Recognition and Referrals</h3>
            <p>
              Students are assisted with referrals and receive a personalized
              certificate of completion that reflects their journey and work.
            </p>
          </article>
        </div>
      </section>

      <section id="problem-statement" className="section section--problem">
        <div className="section__intro section__intro--problem">
          <h2>Problem Statement</h2>
          <p>
            Students face a widening gap between academic learning and the real
            demands of a fast-changing industry.
          </p>
        </div>

        <div className="problem-grid">
          <article className="problem-card">
            <h3>Outdated Curriculum</h3>
            <ul className="problem-card__list">
              <li>College syllabi are often revised too slowly.</li>
              <li>Industry tools and workflows are missing from many courses.</li>
              <li>Students graduate with theory but limited practical exposure.</li>
              <li>Technology changes faster than most academic programs.</li>
            </ul>
          </article>

          <article className="problem-card">
            <h3>AI Dependency</h3>
            <ul className="problem-card__list">
              <li>Students may rely on AI outputs without understanding basics.</li>
              <li>Core problem-solving and analytical thinking become weaker.</li>
              <li>Code or content is produced faster, but learning stays shallow.</li>
              <li>Overuse of AI can reduce confidence in original thinking.</li>
            </ul>
          </article>

          <article className="problem-card">
            <h3>Rapidly Evolving Industry</h3>
            <ul className="problem-card__list">
              <li>Skills that are relevant today can become outdated quickly.</li>
              <li>New tools, roles, and expectations emerge every few months.</li>
              <li>Students struggle to identify what to learn first.</li>
              <li>Keeping pace requires continuous upskilling, not one-time learning.</li>
            </ul>
          </article>

          <article className="problem-card">
            <h3>Job Market Challenges</h3>
            <ul className="problem-card__list">
              <li>The job market is highly competitive across most roles.</li>
              <li>Many students have limited access to strong networks and mentors.</li>
              <li>Opportunities are often concentrated around a small set of colleges.</li>
              <li>Employers expect proof of skills, projects, and readiness.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section section--solution-poster">
        <div className="solution-poster__layout">
          <div className="solution-poster__title">
            <h2>Solution</h2>
            <p>
              A practical, industry-aligned bridge that helps students move
              from classroom learning to real-world readiness.
            </p>
          </div>

          <div className="solution-poster__points">
            <article className="solution-point">
              <span className="solution-point__number">1</span>
              <p>UdyogSetu connects universities, students, mentors, and industry in one ecosystem.</p>
            </article>

            <article className="solution-point">
              <span className="solution-point__number">2</span>
              <p>Experts from industry guide students through real expectations, tools, and workflows.</p>
            </article>

            <article className="solution-point">
              <span className="solution-point__number">3</span>
              <p>Students work on industry-aligned projects instead of relying only on theory-based learning.</p>
            </article>

            <article className="solution-point">
              <span className="solution-point__number">4</span>
              <p>Learning is strengthened through live problem-solving, mentor feedback, and applied practice.</p>
            </article>

            <article className="solution-point">
              <span className="solution-point__number">5</span>
              <p>Evaluation is based on deliverables, execution, collaboration, and measurable outcomes.</p>
            </article>

            <article className="solution-point">
              <span className="solution-point__number">6</span>
              <p>The curriculum is updated continuously to match rapidly changing technologies and roles.</p>
            </article>

            <article className="solution-point">
              <span className="solution-point__number">7</span>
              <p>Students build portfolios, confidence, and job readiness through structured exposure to industry.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--journey">
        <div className="journey__header">
          <h2>How Is the Student Journey?</h2>
        </div>

        <div className="journey__panel">
          <article className="journey-phase">
            <h3>Kickstart</h3>
            <p>
              The first month focuses on prerequisites, fundamentals, and
              structured clarity. Students strengthen what they already know,
              fill foundational gaps, and learn how modern tools should be used
              with intent instead of dependency.
            </p>
            <ul className="journey-phase__list">
              <li>Revisits core concepts, logic, and technical basics.</li>
              <li>Evaluates attention span, discipline, and learning capacity.</li>
              <li>Introduces tool usage with correct thinking and workflow habits.</li>
              <li>
                Focus areas may include ChatGPT, Claude, Cursor, anti-gravity,
                open source, Copilot, Git, and version control.
              </li>
            </ul>
          </article>

          <article className="journey-phase">
            <h3>Sprint</h3>
            <p>
              The second month shifts from surface-level learning to depth.
              Students move into the why and how behind systems, explore
              advanced concepts, and begin solving problems that resemble real
              industry work.
            </p>
            <ul className="journey-phase__list">
              <li>Builds stronger depth in problem-solving and system thinking.</li>
              <li>Moves from guided learning into applied implementation.</li>
              <li>Encourages collaboration on real and evolving use cases.</li>
              <li>
                Focus areas may include RAG, vector databases, AI agents, MCP
                servers, APIs, and practical software workflows.
              </li>
            </ul>
          </article>

          <article className="journey-phase">
            <h3>Finish Line</h3>
            <p>
              The final month develops adaptability, independent thinking, and
              long-term readiness. Students learn how to keep up with changing
              technology, pick up new tools faster, and perform with confidence
              in unfamiliar domains.
            </p>
            <ul className="journey-phase__list">
              <li>Improves adaptability in fast-changing technical environments.</li>
              <li>Builds the habit of learning, unlearning, and relearning quickly.</li>
              <li>Strengthens critical thinking, ownership, and execution.</li>
              <li>Prepares students to transition from learning mode to work mode.</li>
            </ul>
          </article>
        </div>
      </section>

      <section id="pricing" className="section section--pricing">
        <div className="section__intro">
          <h2>Course Pricing</h2>
          <p>
            Choose a learning track based on your current level, preferred mode,
            and the depth of AI capability you want to build.
          </p>
        </div>

        <div className="pricing-grid">
          <article className="pricing-card">
            <p className="pricing-card__label">Online fundamentals</p>
            <h3>AI Pro User Basics</h3>
            <p className="pricing-card__price">Rs. 1000</p>
            <p className="pricing-card__meta">Online | Basics | Guided foundation</p>
            <ul className="pricing-card__list">
              <li>Introduces practical and responsible AI usage.</li>
              <li>Covers prompting, workflows, and productivity tools.</li>
              <li>Builds confidence for students who are just getting started.</li>
              <li>Best for learners who want to become strong AI power users.</li>
            </ul>
          </article>

          <article className="pricing-card pricing-card--featured">
            <p className="pricing-card__label">Offline immersive track</p>
            <h3>AI Pro Builder</h3>
            <p className="pricing-card__price">Rs. 3000</p>
            <p className="pricing-card__meta">Offline | In person | Applied projects</p>
            <ul className="pricing-card__list">
              <li>Hands-on sessions with real mentor interaction.</li>
              <li>Focuses on building solutions, not only using tools.</li>
              <li>Covers workflows, implementation thinking, and project execution.</li>
              <li>Best for students who want to move from user to builder.</li>
            </ul>
          </article>

          <article className="pricing-card">
            <p className="pricing-card__label">Offline advanced depth</p>
            <h3>Navigating AI in Depth</h3>
            <p className="pricing-card__price">Rs. 6000</p>
            <p className="pricing-card__meta">Offline | In-depth | Heavy hands-on practice</p>
            <ul className="pricing-card__list">
              <li>Deep focus on fundamentals, concepts, and practical understanding.</li>
              <li>Includes extensive hands-on work across tools and systems.</li>
              <li>Helps students understand how to navigate AI itself with clarity.</li>
              <li>Best for serious learners aiming for long-term technical depth.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section section--testimonials">
        <div className="section__intro">
          <h2>What Students Say</h2>
          <p>
            Learners, builders, and early professionals use UdyogSetu to gain
            clarity, confidence, and real industry exposure.
          </p>
        </div>

        <div className="testimonials-grid">
          <article className="testimonial-card testimonial-card--tall">
            <p className="testimonial-card__quote">
              "Before joining UdyogSetu, I only knew how to use AI tools at a
              basic level. The program helped me understand how to apply them
              properly in projects, interviews, and day-to-day problem-solving."
            </p>
            <div className="testimonial-card__author">
              <strong>Aryan S.</strong>
              <span>Student, AI Pro User Basics</span>
            </div>
          </article>

          <article className="testimonial-card">
            <p className="testimonial-card__quote">
              "The offline sessions gave me the confidence to build instead of
              just consume. Mentor feedback and project work made the learning
              feel real."
            </p>
            <div className="testimonial-card__author">
              <strong>Ritika M.</strong>
              <span>Student, AI Pro Builder</span>
            </div>
          </article>

          <article className="testimonial-card">
            <p className="testimonial-card__quote">
              "The resume and LinkedIn guidance were surprisingly valuable. I
              left with better projects, better positioning, and a clearer idea
              of what companies expect."
            </p>
            <div className="testimonial-card__author">
              <strong>Harsh P.</strong>
              <span>Exposure Program Learner</span>
            </div>
          </article>

          <article className="testimonial-card">
            <p className="testimonial-card__quote">
              "What stood out was the focus on thinking. We were not taught to
              depend on tools blindly. We were taught how to learn, verify, and
              build with intent."
            </p>
            <div className="testimonial-card__author">
              <strong>Neha K.</strong>
              <span>Student, Navigating AI in Depth</span>
            </div>
          </article>

          <article className="testimonial-card testimonial-card--highlight">
            <p className="testimonial-card__quote">
              "UdyogSetu feels different because it connects learning with
              execution. Students are not just trained for content consumption;
              they are prepared for industry reality."
            </p>
            <div className="testimonial-card__author">
              <strong>Mentor Review</strong>
              <span>Industry Professional</span>
            </div>
          </article>
        </div>
      </section>

      <footer id="contact-us" className="section footer">
        <div className="footer__brand">
          <h2>UdyogSetu</h2>
          <p>
            Your bridge to industry. Connect with us to learn more about our
            programs, student journeys, and collaboration opportunities.
          </p>
        </div>

        <div className="footer__details">
          <div className="footer__block">
            <h3>Contact</h3>
            <a href="tel:+919149154337">+91 91491 54337</a>
            <a href="mailto:enquiry@udyogsetu.com">enquiry@udyogsetu.com</a>
          </div>

          <div className="footer__block">
            <h3>Address</h3>
            <p>
              44, 2nd Cross, Tavarekere Main Rd,
              <br />
              Opp. Nexus Mall, Koramangala,
              <br />
              Bengaluru, Karnataka 560029
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default App
