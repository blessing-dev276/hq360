import { createFileRoute } from "@tanstack/react-router";
import { HomeExperience } from "@/components/site/home/HomeExperience";
import { buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    buildSeo({
      title: "HQ360 — Digital Growth & Technology Agency",
      description:
        "HQ360 builds websites, apps and CRM automations, and provides marketing, video production, creative design and publishing support for businesses.",
      path: "/",
    }),
  component: HomeExperience,
});
