import { ArrowDown, ArrowUpRight } from "lucide-react";
import portraitOne from "@/assets/team-hero-1.jpg";
import portraitTwo from "@/assets/team-hero-2.jpg";
import portraitThree from "@/assets/team-hero-3.jpg";
import portraitFour from "@/assets/team-hero-4.jpg";
import portraitFive from "@/assets/team-hero-5.jpg";
import "./agency-detail-hero.css";

const portraits = [portraitOne, portraitTwo, portraitThree, portraitFour, portraitFive];

type Action = { label: string; href: string };

export function AgencyDetailHero({
  kind,
  title,
  description,
  tags,
  imageIndex = 0,
  primary,
  secondary,
}: {
  kind: "Service" | "Who we help";
  title: string;
  description: string;
  tags: string[];
  imageIndex?: number;
  primary: Action;
  secondary: Action;
}) {
  return (
    <section className="agency-detail-hero" aria-labelledby="agency-detail-title">
      <div className="agency-detail-heading">
        <div className="agency-detail-meta">
          <span>HQ360 SPACE</span>
          <span>{kind}</span>
        </div>
        <h1 id="agency-detail-title">{title}</h1>
      </div>
      <div className="agency-detail-visual">
        <img
          src={portraits[imageIndex % portraits.length]}
          alt="HQ360 team member"
          fetchPriority="high"
        />
        <div className="agency-detail-visual-shade" />
        <div className="agency-detail-visual-top">
          <span>Ideas made real.</span>
          <span>Every angle covered.</span>
        </div>
        <div className="agency-detail-visual-bottom">
          <div className="agency-detail-copy">
            <p>{description}</p>
            <div className="agency-detail-actions">
              <a href={primary.href} className="agency-detail-action-primary">
                {primary.label}
                <ArrowUpRight size={17} />
              </a>
              <a href={secondary.href} className="agency-detail-action-secondary">
                {secondary.label}
                <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <div className="agency-detail-tags" aria-label="Areas of focus">
            {tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="agency-detail-strip">
        {tags.map((tag) => (
          <span key={tag}>
            <i aria-hidden="true" />
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
}
