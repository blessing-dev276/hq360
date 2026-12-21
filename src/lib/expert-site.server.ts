import { expertProfiles, expertPortfolioItems } from "./expert-auth.server";
import { expertTestimonials } from "./expert-testimonials.server";
import { expertReviews } from "./expert-reviews.server";

const DOMAIN = "hq360.space";
import { RESERVED, SLUG, normalizeConfig, themeCss, type SiteConfig } from "./expert-site-config";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { SupabaseClient } from "@supabase/supabase-js";
export const siteDb = () => supabaseAdmin as SupabaseClient;
type Target = { slug: string; valid: boolean; preview: boolean };
export function expertSiteTarget(url: URL): Target | null {
  const host = url.hostname.toLowerCase();
  if (host !== "www." + DOMAIN && host.endsWith("." + DOMAIN)) {
    const slug = host.slice(0, -DOMAIN.length - 1);
    return { slug, valid: SLUG.test(slug) && !RESERVED.has(slug) && url.pathname === "/", preview: false };
  }
  // Same renderer on the preview deployment, without depending on public wildcard DNS.
  if (host === DOMAIN || host === "www." + DOMAIN || host.endsWith(".vercel.app") || host === "localhost" || host === "127.0.0.1") {
    if (!url.pathname.startsWith("/expert-site/")) return null;
    const slug = url.pathname.slice("/expert-site/".length).replace(/\/$/, "");
    return { slug, valid: SLUG.test(slug) && !RESERVED.has(slug), preview: true };
  }
  return null;
}

type Row = Record<string, unknown>;
const str = (v: unknown) => typeof v === "string" ? v : "";
export const esc = (v: unknown) => str(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c] ?? ""));
function safeUrl(v: unknown): string {
  try {
    const raw = str(v).trim();
    if (!raw) return "";
    const u = raw.startsWith("/") && !raw.startsWith("//") ? new URL(raw, "https://www.hq360.space") : new URL(raw);
    return u.protocol === "https:" && !u.username && !u.password ? u.href : "";
  } catch { return ""; }
}
const link = (v: unknown, label: string) => {
  const url = safeUrl(v);
  return url ? '<a class="link" href="' + esc(url) + '" rel="noopener noreferrer" target="_blank">' + esc(label) + ' ↗</a>' : "";
};
const image = (v: unknown, alt: unknown, className = "") => {
  const url = safeUrl(v);
  return url ? '<img class="' + className + '" src="' + esc(url) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">' : "";
};
const video = (v: unknown) => {
  const url = safeUrl(v);
  if (!url) return "";
  return /\.(mp4|webm|ogg)(?:[?#]|$)/i.test(url) ? '<video controls playsinline preload="none" src="' + esc(url) + '"></video>' : link(url, "Watch video");
};
const css = '*,*:before,*:after{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f8f7f4;color:#1e2931;font:16px/1.65 system-ui,-apple-system,sans-serif}a{color:inherit;text-decoration:none}a:focus-visible{outline:3px solid #007c74;outline-offset:4px}main,header,footer{max-width:1160px;margin:auto;padding:0 32px}header{display:flex;justify-content:space-between;align-items:center;gap:24px;min-height:84px;border-bottom:1px solid #dddcd6}nav{display:flex;gap:24px;flex-wrap:wrap;font-size:14px}.brand{font-weight:750;letter-spacing:-.04em;font-size:22px}.hero{display:grid;grid-template-columns:1.45fr 1fr;gap:64px;align-items:center;padding:92px 0 78px}.tag{color:#00776c;text-transform:uppercase;letter-spacing:.13em;font-weight:700;font-size:12px}h1,h2,h3,p{margin-top:0}h1{font-size:clamp(44px,7vw,90px);letter-spacing:-.075em;line-height:.96;margin:14px 0 24px}h2{font-size:clamp(32px,5vw,54px);letter-spacing:-.055em;line-height:1.06;margin-bottom:28px}h3{font-size:21px;line-height:1.25;letter-spacing:-.025em}p{white-space:pre-line}.headline{font-size:clamp(19px,2.4vw,29px);line-height:1.35;max-width:600px}.muted{color:#536169}.portrait{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:20px;background:#e3e7e1}.initial{display:grid;place-items:center;background:#dfe8dc;color:#235e51;font-size:clamp(64px,12vw,130px);font-weight:700}.btn{display:inline-block;background:#16675d;color:white;padding:13px 24px;border-radius:7px;font-weight:650}.link{color:#12645b;font-weight:650;display:inline-block;margin:8px 16px 0 0}.skills{display:flex;flex-wrap:wrap;gap:8px;margin:25px 0}.skill{background:#e8ece5;padding:5px 14px;border-radius:40px;font-size:13px}.section{padding:64px 0;border-top:1px solid #dddcd6}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}.card{background:white;border:1px solid #e1e2db;border-radius:14px;overflow:hidden;padding:24px;overflow-wrap:anywhere}.card img,.card video{width:100%;max-height:360px;object-fit:contain;border-radius:8px;margin-bottom:20px}.card p{margin-bottom:10px}.quote{font-size:19px}.contact{background:#e1eee8;border-radius:20px;padding:42px;margin-bottom:64px}.contact h2{margin-bottom:10px}footer{padding-top:25px;padding-bottom:30px;border-top:1px solid #dddcd6;font-size:13px;color:#536169}footer a{text-decoration:underline}@media(max-width:700px){main,header,footer{padding-left:21px;padding-right:21px}header{align-items:flex-start;flex-direction:column;padding-top:18px;padding-bottom:18px;gap:8px}nav{gap:14px}.hero{grid-template-columns:1fr;gap:30px;padding:48px 0}.portrait{aspect-ratio:5/4}.section{padding:42px 0}.grid{grid-template-columns:1fr}.contact{padding:26px}}';
function response(request: Request, body: string, status: number, noindex = true): Response {
  const headers = new Headers({
    "content-type":"text/html; charset=utf-8",
    "cache-control":"private, no-store",
    "vary":"Host",
    "x-content-type-options":"nosniff",
    "referrer-policy":"strict-origin-when-cross-origin",
    "content-security-policy":"default-src 'none'; style-src 'unsafe-inline'; img-src https:; media-src https:; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
  });
  if (noindex) headers.set("x-robots-tag", "noindex, nofollow");
  if (status === 405) headers.set("allow", "GET, HEAD");
  return new Response(request.method === "HEAD" ? null : body, { status, headers });
}
const errorPage = (message: string) => '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + esc(message) + '</title><style>' + css + '</style><main class="section"><h1 style="font-size:42px">' + esc(message) + '</h1><a class="btn" href="https://www.hq360.space">Visit HQ360</a></main></html>';

export async function handleExpertSite(request: Request, target: Target): Promise<Response> {
  if (!target.valid) return response(request, errorPage("Website not found"), 404);
  if (request.method !== "GET" && request.method !== "HEAD") return response(request, errorPage("Method not allowed"), 405);
  try {
    // Resolve unique current profile or its reserved alias; public visibility is checked again.
    const alias = await siteDb().from("expert_slug_aliases").select("expert_id").eq("slug",target.slug).maybeSingle();
    if (alias.error) throw alias.error;
    // Service role bypasses RLS. Only select public fields and bind all child queries
    // to the unique approved profile resolved from the trusted request hostname.
    const query = expertProfiles()
      .select("id, slug, full_name, headline, summary, bio, photo_url, specialties, location, website_url, linkedin_url, fiverr_url, upwork_url")
      .eq("is_public", true).eq("status", "approved");
    const {data: profile,error} = await query.eq(alias.data ? "id" : "slug", alias.data?.expert_id ?? target.slug).maybeSingle();
    if (error) throw error;
    if (!profile) return response(request, errorPage("Website not found"), 404);
    const settings = await siteDb().from("expert_site_settings").select("published_config,username,published").eq("expert_id",profile.id).maybeSingle();
    if (settings.error) throw settings.error;
    if (settings.data?.published === false) return response(request,errorPage("Website not found"),404);
    const config = normalizeConfig(settings.data?.published_config);
    const canonicalSlug = settings.data?.username || profile.slug;
    const body = await renderExpertSite(profile, config, canonicalSlug);
    return response(request, body, 200, target.preview);
  } catch {
    return response(request,errorPage("Website temporarily unavailable"),503);
  }
}

export async function renderExpertSite(profile: Row, config: SiteConfig, slug: string): Promise<string> {
    const [portfolio, testimonials, reviews] = await Promise.all([
      expertPortfolioItems().select("title, description, image_url, video_url, external_link, source:portfolio_items(title, description, media_url, thumbnail_url, external_link)")
        .eq("expert_id", profile.id).eq("status", "approved").order("sort_order").order("created_at"),
      expertTestimonials().select("client_name, client_role, quote, video_url")
        .eq("expert_id", profile.id).eq("status", "approved").order("sort_order").order("created_at", {ascending:false}),
      expertReviews().select("client_name, platform, rating, review_text, screenshot_url")
        .eq("expert_id", profile.id).eq("status", "approved").order("sort_order").order("review_date", {ascending:false, nullsFirst:false}),
    ]);
    if (portfolio.error || testimonials.error || reviews.error) throw new Error("Expert website content unavailable");
    const p = profile as Row;
    const name = config.brand || str(p.full_name) || slug;
    const headline = config.headline || str(p.headline);
    const bio = config.about || str(p.bio) || str(p.summary);
    const skills = Array.isArray(p.specialties) ? p.specialties.filter(v => typeof v === "string") : [];
    const photo = image(p.photo_url, name, "portrait") || '<div class="portrait initial" aria-hidden="true">' + esc(name.split(/\s+/).slice(0,2).map(n => n[0]).join("")) + '</div>';
    const work = (config.showWork ? portfolio.data ?? [] : []).map((item: Row) => {
      const src = (Array.isArray(item.source) ? item.source[0] : item.source) as Row | null;
      return '<article class="card">' + image(src?.thumbnail_url || src?.media_url || item.image_url, src?.title || item.title) + video(item.video_url) + '<h3>' + esc(src?.title || item.title) + '</h3><p class="muted">' + esc(src?.description || item.description) + '</p>' + link(src?.external_link || item.external_link, "View project") + '</article>';
    }).join("");
    const quotes = (config.showReviews ? testimonials.data ?? [] : []).map((t: Row) => '<article class="card">' + video(t.video_url) + (t.quote ? '<p class="quote">“' + esc(t.quote) + '”</p>' : "") + '<strong>' + esc(t.client_name) + '</strong><p class="muted">' + esc(t.client_role) + '</p></article>').join("");
    const feedback = (config.showReviews ? reviews.data ?? [] : []).map((r: Row) => '<article class="card">' + (typeof r.rating === "number" && r.rating >= 1 && r.rating <= 5 ? '<p class="tag">' + r.rating + '/5</p>' : "") + '<p class="quote">' + esc(r.review_text) + '</p><strong>' + esc(r.client_name) + '</strong><p class="muted">' + esc(r.platform) + '</p>' + image(r.screenshot_url, "Review screenshot") + '</article>').join("");
    const socials = link(p.linkedin_url,"LinkedIn") + link(p.fiverr_url,"Fiverr") + link(p.upwork_url,"Upwork") + link(p.website_url,"Website");
    const section = (id: string, title: string, contents: string) => contents ? '<section class="section" id="' + id + '"><h2>' + title + '</h2><div class="grid">' + contents + '</div></section>' : "";
    const canonical = "https://" + (SLUG.test(slug) && !RESERVED.has(slug) ? slug : "www") + "." + DOMAIN + "/";
    const legacy = "https://www.hq360.space/experts/" + encodeURIComponent(str(p.slug));
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + esc(config.seoTitle || name + (headline ? " — " + headline : "")) + '</title><meta name="description" content="' + esc(config.seoDescription || (config.intro || str(p.summary) || headline).slice(0,160)) + '"><link rel="canonical" href="' + canonical + '"><style>' + css + themeCss(config) + '</style></head><body class="' + config.template + '"><header><a class="brand" href="#top">' + image(config.logo,name) + esc(name) + '</a><nav aria-label="Main navigation">' + (bio ? '<a href="#about">About</a>' : "") + (work ? '<a href="#work">Work</a>' : "") + (quotes || feedback ? '<a href="#reviews">Reviews</a>' : "") + (config.showContact ? '<a href="#contact">Contact</a>' : "") + '</nav></header><main id="top"><section class="hero"><div>' + (p.location ? '<p class="tag">' + esc(p.location) + '</p>' : "") + '<h1>' + esc(name) + '</h1><p class="headline">' + esc(headline) + '</p><p class="muted">' + esc(config.intro || p.summary) + '</p><div class="skills">' + skills.map(s => '<span class="skill">' + esc(s) + '</span>').join("") + '</div>' + (config.showContact ? '<a class="btn" href="#contact">Get in touch</a>' : "") + '</div>' + photo + '</section>' + (bio ? '<section class="section" id="about"><h2>About me</h2><p>' + esc(bio) + '</p></section>' : "") + section("work","Selected work",work) + section("reviews","Client feedback",quotes + feedback) + (config.showContact ? '<section class="contact" id="contact"><h2>Let’s talk.</h2><p>Find me on the web.</p>' + socials + '<p><a class="link" href="' + legacy + '">View my HQ360 profile ↗</a></p></section>' : "") + '</main><footer>Personal website powered by <a href="https://www.hq360.space">HQ360</a></footer></body></html>';
}
