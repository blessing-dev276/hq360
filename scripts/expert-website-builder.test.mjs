import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeConfig, configFromForm, validUsername, themeCss } from "../src/lib/expert-site-config.ts";

test("username validation rejects reserved, unsafe, and oversized labels", () => {
  assert.equal(validUsername("my-name"), true);
  for (const value of ["www", "mail", "<script>", "a.b", "-bad", "bad-", "a".repeat(64)]) assert.equal(validUsername(value), false);
});
test("form parsing normalizes username and preserves section toggles", () => {
  const form = new FormData();
  form.set("username", "My-Name"); form.set("template", "editorial"); form.set("showWork", "on");
  const c = configFromForm(form);
  assert.deepEqual([c.username,c.template,c.showWork,c.showReviews],["my-name","editorial",true,false]);
  form.set("username","www"); assert.throws(() => configFromForm(form));
});
test("untrusted config cannot inject CSS or unsafe URLs", () => {
  const c = normalizeConfig({template:"<script>",accent:"#123456}body{display:none}",logo:"javascript:alert(1)",font:"hack",showWork:false});
  assert.deepEqual([c.template,c.accent,c.logo,c.font,c.showWork],["studio","#16675d","","system",false]);
  assert(!themeCss(c).includes("display:none"));
  for(const template of ["studio","editorial","minimal"]) assert.equal(normalizeConfig({template}).template,template);
});
