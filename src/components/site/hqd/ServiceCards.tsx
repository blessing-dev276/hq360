import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { CORE_SERVICES } from "@/data/agency";
import { Reveal } from "../Reveal";
import { Num, spotlight } from "./Hqd";

/** Client-facing service cards (homepage, About). */
export function ServiceCards() {
  return (
    <div className="hqd-cards">
      {CORE_SERVICES.map((service, index) => (
        <Reveal key={service.slug} delay={index * 70}>
          <Link
            to="/services/$slug"
            params={{ slug: service.slug }}
            preload="intent"
            className="hqd-card"
            onPointerMove={spotlight}
          >
            <span className="hqd-card-rule" aria-hidden="true" />
            <span className="hqd-card-top">
              <Num n={index + 1} />
              <span className="hqd-card-arrow" aria-hidden="true">
                <ArrowUpRight size={18} strokeWidth={2.4} />
              </span>
            </span>
            <span className="hqd-card-body">
              <h3>{service.name}</h3>
              <p>{service.description}</p>
            </span>
            <ul className="hqd-ticks">
              {service.deliverables.slice(0, 3).map((item) => (
                <li key={item}>
                  <Check size={15} strokeWidth={3} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
