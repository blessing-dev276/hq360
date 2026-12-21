import { randomBytes } from "node:crypto";
import { isExpertRequest, expertProfiles } from "./expert-auth.server";
import { esc, renderExpertSite, siteDb } from "./expert-site.server";
import { configFromForm, normalizeConfig, templates, fonts, validUsername, type SiteConfig } from "./expert-site-config";

const pathname = "/expert/website-builder";
const fields = "id,slug,full_name,headline,summary,bio,photo_url,specialties,location,website_url,linkedin_url,fiverr_url,upwork_url,is_public";
const headers = {"cache-control":"private, no-store","x-robots-tag":"noindex, nofollow","x-content-type-options":"nosniff","referrer-policy":"no-referrer"};
const plain = (text: string, status: number) => new Response(text,{status,headers:{...headers,"content-type":"text/plain; charset=utf-8"}});
const input = (label: string, name: string, value: string, placeholder = "", max = 160, type = "text") => '<label>'+esc(label)+'<input name="'+name+'" type="'+type+'" value="'+esc(value)+'" placeholder="'+esc(placeholder)+'" maxlength="'+max+'"></label>';
const area = (label: string, name: string, value: string, placeholder: string, max: number) => '<label>'+esc(label)+'<textarea name="'+name+'" placeholder="'+esc(placeholder)+'" maxlength="'+max+'">'+esc(value)+'</textarea></label>';
const select = (label:string,name:string,values:readonly string[],current:string) => '<label>'+label+'<select name="'+name+'">'+values.map(v=>'<option value="'+v+'"'+(v===current?' selected':'')+'>'+v[0].toUpperCase()+v.slice(1)+'</option>').join("")+'</select></label>';
const toggle = (label:string,name:string,on:boolean) => '<label class="check"><input type="checkbox" name="'+name+'"'+(on?' checked':'')+'>'+label+'</label>';
const style = `@font-face{font-family:Inter;src:url('/fonts/inter-latin.woff2') format('woff2');font-display:swap}@font-face{font-family:'Space Grotesk';src:url('/fonts/space-grotesk-latin.woff2') format('woff2');font-display:swap}h1,h2,legend{font-family:'Space Grotesk',Inter,system-ui,sans-serif}*{box-sizing:border-box}body{margin:0;background:#0a0a0b;color:#f5f2ed;font:15px/1.5 Inter,system-ui,sans-serif;color-scheme:dark}a{color:#ff8500}header{background:#141415;border-bottom:1px solid #2c2c2e;padding:16px 26px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}header a{text-decoration:none;font-weight:700}h1{font-size:23px;margin:0}h2{font-size:17px;margin:8px 0}main{display:grid;grid-template-columns:minmax(310px,410px) minmax(0,1fr);height:calc(100dvh - 67px)}form{padding:20px 24px;overflow:auto;background:#141415;border-right:1px solid #2c2c2e}fieldset{border:0;border-bottom:1px solid #2c2c2e;margin:0 0 14px;padding:0 0 18px;min-width:0}legend{font-weight:750;font-size:17px;margin-bottom:12px}label{display:block;font-size:12px;font-weight:650;margin-bottom:12px}input,textarea,select{width:100%;display:block;padding:10px;border:1px solid #454548;border-radius:7px;margin-top:4px;background:#1a1a1c;color:#f5f2ed;font:14px system-ui}textarea{min-height:76px;resize:vertical}input[type=color]{height:38px;padding:3px}input[type=checkbox]{width:auto;margin:0}.check{display:flex;gap:8px;align-items:center;font-size:14px}.colors{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}.preview{padding:18px;min-height:0;display:flex;flex-direction:column;gap:12px}.bar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}.frame{border:1px solid #2c2c2e;border-radius:12px;overflow:hidden;background:white;height:100%;width:100%;margin:auto}.frame.mobile{max-width:390px}iframe{border:0;width:100%;height:100%}button{border:1px solid #454548;padding:10px 13px;border-radius:7px;color:#f5f2ed;background:#141415;font:600 14px system-ui;cursor:pointer}button.primary{background:linear-gradient(96deg,#ff5a00,#ff8500);color:#0a0a0b;border-color:#ff8500}button.danger{color:#ff9d81}.actions{display:flex;gap:8px;flex-wrap:wrap}.notice{padding:10px;border-radius:8px;background:#27201a;margin-bottom:14px}.error{background:#48231f}small{display:block;color:#b6b0aa;font-size:12px;margin:6px 0 12px}input:focus-visible,textarea:focus-visible,select:focus-visible,a:focus-visible,button:focus-visible{outline:2px solid #ff8500;outline-offset:3px}button:disabled{opacity:.45}@media(max-width:760px){main{display:flex;flex-direction:column;height:auto}form{overflow:visible;border:0}.preview{height:75vh}header{padding:14px}}`;
function editor(profile: Record<string,unknown>, config: SiteConfig, live: boolean, liveSlug: string, message = "", failed = false): Response {
  const nonce = randomBytes(18).toString("base64");
  const slug = validUsername(liveSlug) ? liveSlug : "";
  const url = slug ? "https://"+slug+".hq360.space" : "";
  const body = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Website builder | HQ360</title><style>'+style+'</style></head><body><header><a href="/expert">← Expert dashboard</a><h1>Website builder</h1><div>'+ (live && url ? '<a href="'+url+'" target="_blank" rel="noopener">View live site ↗</a>' : 'Not published')+'</div></header><main><form id="editor" method="post" action="'+pathname+'">'+(message?'<div class="notice'+(failed?' error':'')+'" role="status">'+esc(message)+'</div>':'')+
  '<fieldset><legend>Website address</legend>'+input("Subdomain username","username",config.username,String(profile.slug??""),63)+'<small>.hq360.space · Existing published addresses remain reserved to you. Changes take effect when published.</small></fieldset>'+
  '<fieldset><legend>Design & branding</legend>'+select("Template","template",templates,config.template)+select("Typography","font",fonts,config.font)+'<div class="colors">'+input("Accent","accent",config.accent,"",7,"color")+input("Background","background",config.background,"",7,"color")+input("Text","foreground",config.foreground,"",7,"color")+'</div>'+input("Display name","brand",config.brand,String(profile.full_name??""),100)+input("Logo URL (HTTPS)","logo",config.logo,"https://…",500,"url")+'</fieldset>'+
  '<fieldset><legend>Website content</legend>'+input("Headline","headline",config.headline,String(profile.headline??""),160)+area("Introduction","intro",config.intro,String(profile.summary??""),400)+area("About","about",config.about,String(profile.bio??""),4000)+'<small>Leave a field blank to use your existing profile.</small><a href="/expert#profile">Manage profile, portrait and social links ↗</a></fieldset>'+
  '<fieldset><legend>Sections</legend>'+toggle("Portfolio","showWork",config.showWork)+toggle("Testimonials and reviews","showReviews",config.showReviews)+toggle("Contact links","showContact",config.showContact)+'<small>Approved portfolio items and testimonials appear automatically.</small><a href="/expert#portfolio">Manage portfolio, testimonials and reviews ↗</a></fieldset>'+
  '<fieldset><legend>Search appearance</legend>'+input("SEO title","seoTitle",config.seoTitle,"Your name — expertise",70)+area("SEO description","seoDescription",config.seoDescription,"Describe your website",160)+'</fieldset>'+
  '<div class="actions"><button name="action" value="save">Save draft</button><button class="primary" name="action" value="publish"'+(!profile.is_public?' disabled':'')+'>Publish website</button>'+(live?'<button class="danger" name="action" value="unpublish">Unpublish</button>':'')+'</div>'+(!profile.is_public?'<small>Publishing requires your profile to be approved for public visibility. You can still save and preview drafts.</small>':'<small>Draft changes stay private until you publish.</small>')+'</form><section class="preview"><div class="bar"><h2>Live preview</h2><div><button type="button" id="desktop">Desktop</button> <button type="button" id="mobile">Mobile</button></div><span id="status" role="status"></span></div><div class="frame" id="frame"><iframe title="Website preview" sandbox="" id="preview"></iframe></div></section></main><script nonce="'+nonce+'">'+
  'const f=document.getElementById("editor"),frame=document.getElementById("preview"),status=document.getElementById("status");let timer,seq=0,controller;async function preview(){const n=++seq;controller?.abort();controller=new AbortController();status.textContent="Updating…";const data=new FormData(f);data.set("action","preview");try{const res=await fetch(f.action,{method:"POST",body:new URLSearchParams(data),signal:controller.signal});const text=await res.text();if(n!==seq)return;if(!res.ok)throw Error(text);frame.srcdoc=text;status.textContent="Up to date"}catch(e){if(n===seq&&e.name!=="AbortError")status.textContent=e.message||"Preview unavailable"}}f.addEventListener("input",()=>{clearTimeout(timer);timer=setTimeout(preview,500)});document.getElementById("desktop").onclick=()=>document.getElementById("frame").classList.remove("mobile");document.getElementById("mobile").onclick=()=>document.getElementById("frame").classList.add("mobile");preview();</script></body></html>';
  return new Response(body,{status:failed?400:200,headers:{...headers,"content-type":"text/html; charset=utf-8","content-security-policy":"default-src 'none'; script-src 'nonce-"+nonce+"'; style-src 'unsafe-inline'; img-src https:; media-src https:; font-src 'self'; connect-src 'self'; frame-src 'self' about:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"}});
}
export async function handleExpertBuilder(request: Request): Promise<Response> {
  if (!["GET","POST"].includes(request.method)) return plain("Method not allowed",405);
  const id = await isExpertRequest(request,{profileWrite:true});
  if (!id) return request.method==="GET" ? new Response(null,{status:303,headers:{...headers,location:"/expert"}}) : plain("Unauthorized",401);
  if (request.method==="POST" && request.headers.get("origin")!==new URL(request.url).origin) return plain("Invalid origin",403);
  const profile = await expertProfiles().select(fields).eq("id",id).maybeSingle();
  const saved = await siteDb().from("expert_site_settings").select("draft,username,published").eq("expert_id",id).maybeSingle();
  if (profile.error || saved.error || !profile.data) return plain("Website settings unavailable",503);
  const p = profile.data as Record<string,unknown>;
  let config = normalizeConfig(saved.data?.draft);
  const live = Boolean(p.is_public && saved.data?.published!==false);
  const liveSlug = String(saved.data?.username || p.slug || "");
  if (request.method==="GET") return editor(p,config,live,liveSlug);
  try {
    const length = Number(request.headers.get("content-length") || "0");
    if (length>40000) return plain("Request too large",413);
    const raw = await request.text();
    if (raw.length>40000) return plain("Request too large",413);
    if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) return plain("Invalid form",415);
    const form = new FormData();
    for (const [key,value] of new URLSearchParams(raw)) form.append(key,value);
    const action = String(form.get("action")||"");
    config = configFromForm(form);
    if (action==="preview") {
      const html = await renderExpertSite(p,config,config.username||String(p.slug||""));
      return new Response(html,{headers:{...headers,"content-type":"text/html; charset=utf-8","content-security-policy":"default-src 'none'; style-src 'unsafe-inline'; img-src https:; media-src https:; frame-ancestors 'none'"}});
    }
    if (!["save","publish","unpublish"].includes(action)) return plain("Invalid action",400);
    const result = await siteDb().rpc("save_expert_website",{p_expert:id,p_config:config,p_action:action});
    if (result.error) {
      const msg = ["Subdomain already taken","Profile must be approved for public visibility first","Choose a valid subdomain","Invalid subdomain"].includes(result.error.message)?result.error.message:"Could not save website. Please try again.";
      return editor(p,config,live,liveSlug,msg,true);
    }
    return editor(p,config,action==="publish"?true:action==="unpublish"?false:live,action==="publish"?(config.username||String(p.slug||"")):liveSlug,action==="publish"?"Website published.":action==="unpublish"?"Website unpublished.":"Draft saved.");
  } catch(e) { return editor(p,config,live,liveSlug,e instanceof Error && e.message.startsWith("Use a unique")?e.message:"Could not complete request.",true); }
}
