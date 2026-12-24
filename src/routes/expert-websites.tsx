import { createFileRoute } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { buildSeo } from "@/lib/seo";
import "./expert-platform.css";

export const Route = createFileRoute("/expert-websites")({
  head: () =>
    buildSeo({
      title: "HQ360 — Build your expert website",
      description:
        "Create your professional website, showcase your portfolio and testimonials, and publish at your own hq360.space address.",
      path: "/expert-websites",
    }),
  component: ExpertPlatform,
});

function ExpertPlatform() {
  return (
    <div className="ep-platform">
      <header className="ep-nav">
        <a href="/expert-websites" aria-label="HQ360 expert websites">
          <Logo variant="mono" size={38} />
        </a>
        <nav aria-label="Website platform">
          <a href="#templates">Templates</a>
          <a href="#how-it-works">How it works</a>
          <a href="/expert">Sign in</a>
          <a className="ep-button" href="/expert-signup">
            Create your website
          </a>
        </nav>
      </header>
      <section className="ep-hero">
        <div>
          <p className="ep-kicker">Your expertise. Your identity.</p>
          <h1>
            Your own website.
            <br />
            <em>Built around you.</em>
          </h1>
          <p className="ep-lead">
            Create a professional home for your work. Choose a design, showcase your skills and
            publish at your own HQ360 address — no coding required.
          </p>
          <div className="ep-actions">
            <a className="ep-button" href="/expert-signup">
              Create your website
            </a>
            <a className="ep-secondary" href="/expert">
              Open your dashboard
            </a>
          </div>
          <p className="ep-domain">yourname.hq360.space</p>
        </div>
        <div className="ep-mock">
          <div className="ep-browser">
            <span>● ● ●</span>
            <span>yourname.hq360.space</span>
          </div>
          <div className="ep-example">
            <div className="ep-example-top">
              <strong>Alex Morgan</strong>
              <span>About &nbsp; Work &nbsp; Contact</span>
            </div>
            <div className="ep-example-hero">
              <p>INDEPENDENT CREATIVE</p>
              <h2>
                Make good work
                <br />
                impossible to ignore.
              </h2>
              <div className="ep-example-mark">AM</div>
              <span className="ep-example-btn">Explore my work</span>
            </div>
            <div className="ep-example-work">
              <div>
                <b>01</b> Brand identity
              </div>
              <div>
                <b>02</b> Digital design
              </div>
            </div>
            <small>Illustrative website preview</small>
          </div>
        </div>
      </section>
      <section className="ep-section" id="templates">
        <div className="ep-section-head">
          <h2>A design that fits your style.</h2>
          <p>Start with a template, then make it your own.</p>
        </div>
        <div className="ep-templates">
          {[
            ["Studio", "A bold introduction with a portfolio grid."],
            ["Editorial", "A refined, typography-led layout."],
            ["Minimal", "A clean, centered profile and selected work."],
          ].map(([name, description]) => (
            <article key={name}>
              <div className={"ep-template ep-" + name.toLowerCase()}>
                <div className="ep-t-copy">
                  <span>YOUR NAME</span>
                  <strong>
                    Your work.
                    <br />
                    Your story.
                  </strong>
                  <i>Selected work</i>
                </div>
                <div className="ep-t-image" />
                <div className="ep-t-lines">
                  <i />
                  <i />
                </div>
              </div>
              <h3>{name}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="ep-section" id="how-it-works">
        <div className="ep-section-head">
          <h2>From profile to published.</h2>
          <p>Everything you need to put your expertise online.</p>
        </div>
        <div className="ep-steps">
          <article>
            <h3>1. Create your profile</h3>
            <p>Add your introduction, portrait, skills, and professional links.</p>
          </article>
          <article>
            <h3>2. Design your website</h3>
            <p>
              Choose a template, set your colors, manage your portfolio and preview changes
              instantly.
            </p>
          </article>
          <article>
            <h3>3. Publish your address</h3>
            <p>
              Choose a unique username, set search details, and publish your website when ready.
            </p>
          </article>
        </div>
      </section>
      <section className="ep-cta">
        <h2>Your work deserves its own website.</h2>
        <a className="ep-button" href="/expert-signup">
          Get started
        </a>
      </section>
      <footer className="ep-footer">
        <Logo variant="mono" size={28} />
        <span>Build your professional presence.</span>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href="/contact">Support</a>
        <a href="/services">Existing agency services</a>
      </footer>
    </div>
  );
}
