import { Meta } from "@/layouts/Meta";

export default function Index() {
  return (
    <div className="option-c" id="top">
      <Meta
        title="Matt Jaeh | Speaking and Founder Advice"
        canonical="https://www.mattjaeh.com/"
        description="Matt Jaeh, a co-founder of ProctorU and early-stage investor through Techstars. Keynotes and practical advice on building, scaling, and selling a startup."
      />
      <a className="jump" href="#main">
        Skip to content
      </a>
      <header className="header wrap">
        <span className="brand">
          Matt Jaeh<span className="dot">.</span>
        </span>
        <nav aria-label="Main">
          <a href="#speaking">Speaking</a>
          <a href="#founders">For founders</a>
        </nav>
      </header>
      <main id="main" className="wrap">
        <section className="hero" aria-labelledby="name">
          <div className="intro">
            <h1 id="name">
              Matt Jaeh<span className="dot">.</span>
            </h1>
            <p className="tag">From startup to exit.</p>
            <p className="lede">
              I’m a co-founder of ProctorU and an early-stage investor through
              Techstars. I speak to founders and business leaders about the
              decisions that shape a company: what to build, what to change as
              you grow, and how to prepare for an exit.
            </p>
            <div className="actions">
              <a className="button" href="#contact">
                Invite me to speak <span aria-hidden="true">↗</span>
              </a>
              <a className="quiet" href="#founders">
                Get founder advice
              </a>
            </div>
          </div>
          <figure className="photo">
            <img
              src="/assets/option-c/matt-jaeh.jpg"
              alt="Black-and-white portrait of Matt Jaeh"
            />
          </figure>
        </section>
        <section id="speaking" className="speaking" aria-labelledby="talks">
          <p className="label">Speaking</p>
          <h2 id="talks">Talks for founders and business leaders</h2>
          <p className="format">Keynotes, fireside chats, and panels</p>
          <div className="grid talks">
            <article className="card">
              <p className="label">Signature keynote</p>
              <h3>What Breaks When a Startup Starts to Scale</h3>
              <p>
                The systems that get a startup off the ground aren’t always the
                ones that help it scale. Drawing on lessons from ProctorU, Matt
                shows founders and team leaders how to spot when informal
                processes are straining, decide what to standardize, and protect
                the parts of their business that customers count on.
              </p>
            </article>
            <article className="card">
              <p className="label">Fundraising</p>
              <h3>What Investors Listen For in a First Pitch</h3>
              <p>
                How to make the case for your company before you have much
                traction, and which questions a polished deck can’t answer.
              </p>
            </article>
            <article className="card">
              <p className="label">Exits</p>
              <h3>What I’d Do Differently Before an Exit</h3>
              <p>
                Decisions founders can make before there’s a deal on the table,
                from documenting how the business runs to figuring out what they
                want from a sale.
              </p>
            </article>
          </div>
        </section>
        <section
          className="feature founders"
          id="founders"
          aria-labelledby="founder-heading"
        >
          <div>
            <p className="label">For founders</p>
            <h2 id="founder-heading">Working through a hard decision?</h2>
          </div>
          <div>
            <p>
              If you’re trying to decide what to build next, where to focus as
              you grow, or whether it’s time to consider an exit, I’m open to
              hearing from you.
            </p>
            <p className="founder-prompt">
              No pitch deck needed. Tell me what you’re building, what you’ve
              tried, and the decision you’re stuck on.
            </p>
            <a className="button" href="/contact/founder/">
              Ask about founder advice <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <section className="feature" id="background" aria-labelledby="bio">
          <div>
            <p className="label">About Matt</p>
            <h2 id="bio">From building to backing companies</h2>
          </div>
          <div>
            <p>
              I co-founded ProctorU, which later became part of Meazure
              Learning. I exited in a transaction valued at more than $500
              million, and I’m proud of what our team built. Today I invest in
              early-stage founders through Techstars. When I speak, I share what
              broke as we grew, what we changed, and what I’d do differently
              before a sale.
            </p>
            <p className="bio-links">
              <a
                className="quiet"
                href="https://www.techstars.com/team/matthew-jaeh"
              >
                Techstars profile ↗
              </a>{" "}
              <a
                className="quiet"
                href="https://louisshulman.substack.com/p/matthew-jaeh-proctoru-co-founder-252"
              >
                Hear the founder interview ↗
              </a>
            </p>
          </div>
        </section>
        <section
          className="contact"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <div>
            <h2 id="contact-heading">Invite Matt to speak</h2>
            <p>
              Tell me your event date, who’s in the room, and what you want them
              to take away.
            </p>
          </div>
          <a className="button" href="/contact/speaking/">
            Send a speaking inquiry <span aria-hidden="true">↗</span>
          </a>
        </section>
        <section className="press" aria-label="Coverage and recognition">
          <ul className="press-grid">
            <li>
              <a
                href="https://www.forbes.com/sites/zarastone/2018/08/12/inside-birminghams-bid-to-become-the-southern-silicon-valley/"
                className="press-link"
                aria-label="Forbes — Quoted on Birmingham’s growing tech scene"
                title="Forbes — Quoted on Birmingham’s growing tech scene"
              >
                <img alt="" src="/assets/option-c/forbes.svg" />
              </a>
            </li>
            <li>
              <a
                href="https://yellowhammernews.com/techstars-energytech-accelerator-brings-8-new-innovators-to-birmingham-building-on-68-startups-backed-since-2019/"
                className="press-link"
                aria-label="Yellowhammer News — Quoted on Alabama’s energy startup ecosystem"
                title="Yellowhammer News — Quoted on Alabama’s energy startup ecosystem"
              >
                <img alt="" src="/assets/option-c/yellowhammer.png" />
              </a>
            </li>
            <li>
              <a
                href="https://abc3340.com/news/local/hoover-officials-are-working-to-get-a-tech-incubator-up-and-running"
                className="press-link"
                aria-label="ABC 33/40 — Quoted in coverage of Hoover’s plans for a tech incubator"
                title="ABC 33/40 — Quoted in coverage of Hoover’s plans for a tech incubator"
              >
                <img alt="" src="/assets/option-c/abc3340.svg" />
              </a>
            </li>
            <li>
              <a
                href="https://www.al.com/business/2019/02/alabama-company-charting-out-the-science-of-cheating.html"
                className="press-link"
                aria-label="AL.com — Reporting on how ProctorU approaches online exams"
                title="AL.com — Reporting on how ProctorU approaches online exams"
              >
                <img alt="" src="/assets/option-c/al.png" />
              </a>
            </li>
            <li>
              <a
                href="https://bhamnow.com/2023/02/28/meet-3-birmingham-entrepreneurs-mentoring-alabama-startups/"
                className="press-link"
                aria-label="Bham Now — Profile of Birmingham entrepreneurs mentoring Alabama startups"
                title="Bham Now — Profile of Birmingham entrepreneurs mentoring Alabama startups"
              >
                <img alt="" src="/assets/option-c/bham-now.png" />
              </a>
            </li>
            <li>
              <a
                href="https://advancement.clas.ufl.edu/matthew-jaeh/"
                className="press-link"
                aria-label="University of Florida — Alumni profile on Matt’s path from ProctorU to venture capital"
                title="University of Florida — Alumni profile on Matt’s path from ProctorU to venture capital"
              >
                <img alt="" src="/assets/option-c/uf.png" />
              </a>
            </li>
            <li>
              <a
                href="https://www.proctoru.com/industry-news-and-notes/inc-5000-2014-no-183-proctoru"
                className="press-link"
                aria-label="Inc. 5000 — ProctorU ranked No. 183 in 2014"
                title="Inc. 5000 — ProctorU ranked No. 183 in 2014"
              >
                <img alt="" src="/assets/option-c/inc.svg" />
              </a>
            </li>
          </ul>
        </section>
      </main>
      <footer className="footer wrap">
        <span>
          Matt Jaeh · <a href="/privacy.html">Privacy</a>
        </span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
