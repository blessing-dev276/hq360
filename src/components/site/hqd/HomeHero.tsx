import { MarketingHero } from "../MarketingHero";

export function HomeHero() {
  return (
    <MarketingHero
      eyebrow="Your digital growth partner"
      title={
        <>
          Build better digital experiences.
          <br />
          <em>Grow your business.</em>
        </>
      }
      description="One connected team to build your website or app, automate your operations, and create marketing and content that help customers discover you."
      primary={{ label: "Discuss your project", href: "#project-inquiry" }}
      secondary={{ label: "Explore our work", href: "#work" }}
      highlights={["Technology & design", "Automation & CRM", "Marketing & creative"]}
    />
  );
}
