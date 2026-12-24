import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { AUDIENCES, CORE_SERVICES } from "@/data/agency";
import officeImage from "@/assets/warm-golden-home-office.jpg";
import thumbOne from "@/assets/team-hero-1-thumb.webp";
import thumbTwo from "@/assets/team-hero-2-thumb.webp";
import thumbThree from "@/assets/team-hero-3-thumb.webp";
import "./home-showcase.css";

export function HomeShowcase() {
  return (
    <section className="home-showcase" aria-labelledby="home-showcase-title">
      <div className="home-showcase-stage">
        <div className="home-showcase-intro">
          <Link to="/about" className="home-showcase-proof">
            <span className="home-showcase-faces" aria-hidden="true">
              {[thumbOne, thumbTwo, thumbThree].map((src) => (
                <img key={src} src={src} alt="" />
              ))}
            </span>
            <span>
              One connected team <ArrowUpRight size={13} aria-hidden="true" />
            </span>
          </Link>
          <p className="home-showcase-eyebrow">CREATIVE + DIGITAL STUDIO</p>
          <h1 id="home-showcase-title">
            Make your next idea <em>matter.</em>
          </h1>
          <p className="home-showcase-lede">
            Websites, apps, automation and content—thoughtfully connected to help your business move
            forward.
          </p>
          <a href="#project-inquiry" className="home-showcase-start">
            Start a project <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <span className="home-showcase-watermark" aria-hidden="true">
            HQ360
          </span>
        </div>
        <div className="home-showcase-visual">
          <img
            src={officeImage}
            alt="Warm HQ360 workspace with a creative professional at a computer"
            fetchPriority="high"
          />
          <a href="#work" className="home-showcase-image-link" aria-label="Explore our work">
            <svg className="home-showcase-image-link-ring" viewBox="0 0 100 100" aria-hidden="true">
              <defs>
                <path
                  id="home-work-badge-circle"
                  d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                />
              </defs>
              <circle cx="50" cy="50" r="32" />
              <text>
                <textPath href="#home-work-badge-circle">
                  EXPLORE OUR WORK · SEE WHAT WE BUILD ·
                </textPath>
              </text>
            </svg>
            <ArrowUpRight className="home-showcase-image-link-arrow" size={19} aria-hidden="true" />
          </a>
        </div>
        <div className="home-showcase-services" id="services">
          <div className="home-showcase-services-label">
            <span>WHAT WE DO</span>
            <Link to="/services">
              All services <ArrowUpRight size={15} aria-hidden="true" />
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
                <span className="home-showcase-service-number">0{index + 1}</span>
                <strong>{service.name}</strong>
                <span className="home-showcase-service-detail">{service.description}</span>
                {index === 0 && <img src={officeImage} alt="" aria-hidden="true" />}
                <span className="home-showcase-service-arrow">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="home-showcase-editorial">
        <p className="home-showcase-editorial-label">
          <i aria-hidden="true" /> INTRODUCTION
        </p>
        <div>
          <h2>One team for the idea, the build and everything in between.</h2>
          <p>
            We bring design, technology and clear thinking together to make useful work for
            ambitious businesses. Start with one service or bring us a bigger challenge.
          </p>
        </div>
        <dl className="home-showcase-facts">
          <div>
            <dt>{CORE_SERVICES.length}</dt>
            <dd>Core services</dd>
          </div>
          <div>
            <dt>{AUDIENCES.length}</dt>
            <dd>Audiences we serve</dd>
          </div>
          <div>
            <dt>01</dt>
            <dd>Connected team</dd>
          </div>
        </dl>
      </div>
      <a href="#work" className="home-showcase-next">
        Explore selected work <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
