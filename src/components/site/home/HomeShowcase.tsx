import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CORE_SERVICES } from "@/data/agency";
import teamPortrait from "@/assets/team-hero-2-rim-720.webp";
import "./home-showcase.css";

export function HomeShowcase() {
  return (
    <section className="home-showcase" aria-labelledby="home-showcase-title">
      <div className="home-showcase-heading">
        <div className="home-showcase-meta">
          <span>© HQ360 SPACE</span>
          <span>CREATIVE + DIGITAL STUDIO</span>
        </div>
        <h1 id="home-showcase-title">
          MAKE IT
          <br />
          <em>MATTER.</em>
        </h1>
      </div>
      <div className="home-showcase-visual">
        <img src={teamPortrait} alt="HQ360 team member" fetchPriority="high" />
        <div className="home-showcase-visual-shade" />
        <div className="home-showcase-visual-top">
          <span>
            <b>01 /</b> Strategy
          </span>
          <span>
            <b>02 /</b> Creativity
          </span>
          <span>
            <b>03 /</b> Delivery
          </span>
        </div>
        <div className="home-showcase-visual-bottom">
          <div>
            <p>
              Websites, apps, automation and content. One connected team to turn your next idea into
              work that moves your business forward.
            </p>
            <div className="home-showcase-actions">
              <a href="#project-inquiry">
                Start a project <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#work">
                See our work <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="home-showcase-tags">
            <span>Clear thinking</span>
            <span>Useful technology</span>
            <span>Better experiences</span>
          </div>
        </div>
      </div>
      <div className="home-showcase-ticker" aria-label="Our services">
        {CORE_SERVICES.map((service) => (
          <Link key={service.slug} to="/services/$slug" params={{ slug: service.slug }}>
            <i aria-hidden="true" />
            {service.name}
          </Link>
        ))}
      </div>
      <div className="home-showcase-editorial">
        <p>
          HQ360 SPACE
          <br />
          THE WAY WE WORK
        </p>
        <div>
          <h2>
            We make the complex <em>feel clear.</em>
          </h2>
          <p>
            Good work starts with understanding what matters. We shape the right brief, assemble the
            right people and bring every part together—from the first idea to the finished
            experience.
          </p>
        </div>
      </div>
      <div className="home-showcase-services" id="services">
        <div className="home-showcase-section-head">
          <div>
            <span>01 / WHAT WE DO</span>
            <h2>
              One team.
              <br />
              Many ways forward.
            </h2>
          </div>
          <Link to="/services">
            Explore all services <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="home-showcase-service-list">
          {CORE_SERVICES.map((service, index) => (
            <Link
              key={service.slug}
              to="/services/$slug"
              params={{ slug: service.slug }}
              className="home-showcase-service"
            >
              <span>0{index + 1}</span>
              <strong>{service.name}</strong>
              <p>{service.description}</p>
              <ArrowUpRight size={25} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
