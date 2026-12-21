export const RESERVED = new Set(["www","admin","api","app","auth","dashboard","expert","experts","mail","smtp","imap","pop","ftp","dns","ns1","ns2","cdn","assets","static","status","support","billing","payments","checkout","track","scout","staging","dev","preview","autodiscover","autoconfig"]);
export const SLUG = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
export const validUsername = (name: string) => SLUG.test(name) && !RESERVED.has(name);
export const templates = ["studio", "editorial", "minimal"] as const;
export const fonts = ["system", "serif", "mono"] as const;
export type SiteConfig = {
  username: string; template: typeof templates[number]; font: typeof fonts[number];
  accent: string; background: string; foreground: string; brand: string; logo: string;
  headline: string; intro: string; about: string; seoTitle: string; seoDescription: string;
  showWork: boolean; showReviews: boolean; showContact: boolean;
};
const string = (v: unknown, max: number) => typeof v === "string" ? v.trim().slice(0,max) : "";
const color = (v: unknown, fallback: string) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) ? v : fallback;
const url = (v: unknown) => { try { const u = new URL(string(v,500)); return u.protocol === "https:" && !u.username && !u.password ? u.href : ""; } catch { return ""; } };
export function normalizeConfig(value: unknown): SiteConfig {
  const v = (value && typeof value === "object" ? value : {}) as Record<string,unknown>;
  return {
    username: string(v.username,63).toLowerCase(), template: templates.includes(v.template as SiteConfig["template"]) ? v.template as SiteConfig["template"] : "studio",
    font: fonts.includes(v.font as SiteConfig["font"]) ? v.font as SiteConfig["font"] : "system",
    accent: color(v.accent,"#16675d"), background: color(v.background,"#f8f7f4"), foreground: color(v.foreground,"#1e2931"),
    brand: string(v.brand,100), logo: url(v.logo), headline: string(v.headline,160), intro: string(v.intro,400),
    about: string(v.about,4000), seoTitle: string(v.seoTitle,70), seoDescription: string(v.seoDescription,160),
    showWork: v.showWork !== false, showReviews: v.showReviews !== false, showContact: v.showContact !== false,
  };
}
export function configFromForm(form: FormData): SiteConfig {
  const raw = String(form.get("username") ?? "").trim().toLowerCase();
  if (raw && !validUsername(raw)) throw new Error("Use a unique subdomain with letters, numbers and hyphens (maximum 63 characters).");
  return normalizeConfig({...Object.fromEntries(form), username: raw, showWork: form.has("showWork"), showReviews: form.has("showReviews"), showContact: form.has("showContact")});
}
export function themeCss(config: SiteConfig): string {
  const c = normalizeConfig(config);
  const font = c.font === "serif" ? "Georgia,serif" : c.font === "mono" ? "ui-monospace,monospace" : "system-ui,sans-serif";
  return "body{background:"+c.background+";color:"+c.foreground+";font-family:"+font+"}.tag,.link{color:"+c.accent+"}.btn{background:"+c.accent+";color:#fff}.muted,footer{color:inherit;opacity:.8}.card,.contact,.skill,.initial{background:color-mix(in srgb,"+c.background+" 90%,"+c.accent+");color:inherit;border-color:color-mix(in srgb,"+c.foreground+" 18%,transparent)}.brand img{width:42px;height:42px;object-fit:contain;vertical-align:middle;margin-right:10px}.editorial .hero{grid-template-columns:1fr 1fr}.editorial h1,.editorial h2{font-family:Georgia,serif;font-weight:400;letter-spacing:-.06em}.editorial .portrait,.editorial .card,.editorial .contact{border-radius:0}.editorial .grid{grid-template-columns:repeat(2,minmax(0,1fr))}.minimal .hero{grid-template-columns:1fr;text-align:center;max-width:760px;margin:auto;padding:65px 0}.minimal .portrait{grid-row:1;width:126px;height:126px;aspect-ratio:1;border-radius:50%;margin:auto;font-size:48px}.minimal .skills{justify-content:center}.minimal .grid{grid-template-columns:1fr}.minimal .headline{margin-left:auto;margin-right:auto}.minimal .card{padding:28px}.minimal .section{max-width:850px;margin:auto}@media(max-width:700px){.editorial .hero,.editorial .grid{grid-template-columns:1fr}}";
}
