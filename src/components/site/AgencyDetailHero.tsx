import { ArrowDown, ArrowUpRight } from "lucide-react";
import editorialPortrait from "@/assets/agency-editorial-hero.jpg";
import audiencePortrait from "@/assets/agency-editorial-audience.jpg";
import "./agency-detail-hero.css";

type Action = { label: string; href: string };

export function AgencyDetailHero({
  kind,
  title,
  description,
  tags,
  primary,
  secondary,
}: {
  kind: "Service" | "Who we help";
  title: string;
  description: string;
  tags: string[];
  primary: Action;
  secondary: Action;
}) {
  const longTitle = title.length > 20;
  return (
    <section className="agency-detail-hero" aria-labelledby="agency-detail-title">
      <div className="agency-detail-heading">
        <div className="agency-detail-meta">
          <span>© HQ360</span>
          <span>{kind === "Service" ? "CREATIVE + DIGITAL" : "WHO WE HELP"}</span>
        </div>
        <h1 id="agency-detail-title" className={longTitle ? "agency-detail-title-long" : undefined}>
          {title}
        </h1>
      </div>
      <div className="agency-detail-visual">
        <img
          src={kind === "Service" ? editorialPortrait : audiencePortrait}
          alt="Editorial portrait in dramatic orange studio light"
          fetchPriority="high"
        />
        <div className="agency-detail-visual-shade" />
        <div className="agency-detail-visual-top" aria-label="Our approach">
          <span>
            <b>01 /</b> Understand the brief
          </span>
          <span>
            <b>02 /</b> Make the work
          </span>
          <span>
            <b>03 /</b> Build what lasts
          </span>
        </div>
        <div className="agency-detail-visual-bottom">
          <div className="agency-detail-copy">
            <p>{description}</p>
            <div className="agency-detail-actions">
              <a href={primary.href} className="agency-detail-action-primary">
                {primary.label}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a href={secondary.href} className="agency-detail-action-secondary">
                {secondary.label}
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="agency-detail-tags" aria-label="Areas of focus">
            {tags.slice(0, 4).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="agency-detail-strip" aria-label="Areas of focus">
        {tags.slice(0, 4).map((tag) => (
          <span key={tag}>
            <i aria-hidden="true" />
            {tag}
          </span>
        ))}
      </div>
      <div className="agency-detail-editorial">
        <p>
          THE HQ360 APPROACH
          <br />
          ONE TEAM. EVERY ANGLE.
        </p>
        <div>
          <h2>
            Good work starts with <em>clarity.</em>
          </h2>
          <p>
            We shape the right brief, bring the right people together and make every detail count.
            Explore the thinking, the work and the people behind this service.
          </p>
        </div>
      </div>
    </section>
  );
}
