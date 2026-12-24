import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CORE_SERVICES } from "@/data/agency";
import teamImage from "@/assets/team-group-hero.webp";
import "./home-showcase.css";

export function HomeShowcase() {
  return (
    <section className="home-showcase" aria-labelledby="home-showcase-title">
      <div className="home-showcase-intro">
        <p className="home-showcase-kicker">
          HQ360 SPACE <span /> Creative and digital studio
        </p>
        <h1 id="home-showcase-title">
          Ideas made real.
          <br />
          <em>From every angle.</em>
        </h1>
        <p className="home-showcase-lede">
          Websites, apps, automation and content built by one connected team for the way your
          business works.
        </p>
        <div className="home-showcase-actions">
          <a href="#project-inquiry" className="home-showcase-primary">
            Start a project <ArrowUpRight size={17} />
          </a>
          <a href="#work" className="home-showcase-secondary">
            Explore our work <ArrowDown size={16} />
          </a>
        </div>
        <span className="home-showcase-watermark" aria-hidden="true">
          HQ360
        </span>
      </div>

      <div className="home-showcase-feature">
        <div className="home-showcase-image">
          <img src={teamImage} alt="The HQ360 creative team together" fetchPriority="high" />
          <div className="home-showcase-image-caption">
            <span>One team. Every angle.</span>
            <Link to="/about">
              Meet HQ360 <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="home-showcase-services" id="services">
          <div className="home-showcase-services-heading">
            <span>What we do</span>
            <Link to="/services">
              View all services <ArrowUpRight size={15} />
            </Link>
          </div>
          {CORE_SERVICES.map((service, index) => (
            <Link
              key={service.slug}
              to="/services/$slug"
              params={{ slug: service.slug }}
              className="home-showcase-service"
            >
              <span className="home-showcase-service-number">0{index + 1}</span>
              <span className="home-showcase-service-name">{service.name}</span>
              <span className="home-showcase-service-description">{service.description}</span>
              <span className="home-showcase-service-arrow">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
