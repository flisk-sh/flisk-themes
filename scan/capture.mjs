// Visit every Flisk site, take a screenshot, and record the computed look:
// page colours, fonts, button/card shape, layout signals.
import puppeteer from "puppeteer-core";
import { mkdirSync, writeFileSync } from "node:fs";

const SITES = {
  analytics: "https://analytics.flisk.si/",
  "flisk-si": "https://flisk.si/",
  "flisk-sh": "https://flisk.sh/",
  "flisk-sh-docs": "https://flisk.sh/docs/",
  chat: "https://chat.flisk.si/",
  os: "https://os.flisk.si/",
  "run-my-agents": "https://run-my-agents.flisk.si/",
  pages: "https://pages.flisk.si/",
  citable: "https://citable.flisk.si/",
  readme: "https://readme.flisk.si/",
  diagram: "https://diagram.flisk.si/",
  gardener: "https://gardener.flisk.si/",
  helpdock: "https://helpdock.flisk.si/",
  tools: "https://tools.flisk.si/",
  build: "https://build.flisk.si/",
  inference: "https://inference.flisk.si/",
  fleet: "https://fleet.flisk.si/",
  host: "https://host.flisk.si/",
  roadmap: "https://roadmap.flisk.si/",
  cmd: "https://cmd.flisk.si/",
  demo: "https://demo.flisk.si/",
  publish: "https://publish.flisk.si/",
  bot: "https://bot.flisk.si/",
  "create-flisk": "https://flisk-sh.github.io/create-flisk/",
  "demo-animation": "https://flisk-sh.github.io/flisk-demo-animation/",
  comparer: "https://flisk-sh.github.io/comparer/",
  checks: "https://flisk-sh.github.io/checks/",
  "fs-a": "http://localhost:8141/live/a.html",
  "fs-b": "http://localhost:8141/live/b.html",
  "fs-c": "http://localhost:8141/live/c.html",
  "fs-d": "http://localhost:8141/live/d.html",
  "fs-e": "http://localhost:8141/live/e.html",
  "fs-f": "http://localhost:8141/live/f.html",
  "fs-g": "http://localhost:8141/live/g.html",
  "fs-h": "http://localhost:8141/live/h.html",
  "fs-i": "http://localhost:8141/live/i.html",
  "fs-j": "http://localhost:8141/live/j.html",
  "fs-k": "http://localhost:8141/live/k.html",
  "fs-l": "http://localhost:8141/live/l.html",
  "fs-m": "http://localhost:8141/live/m.html",
  "fs-n": "http://localhost:8141/live/n.html",
  "chat-ivory": "https://chat.flisk.si/",
  "chat-classic": "https://chat.flisk.si/",
  "chat-focus": "https://chat.flisk.si/",
  "chat-voice": "https://chat.flisk.si/",
  "chat-glow": "https://chat.flisk.si/",
};

const only = process.argv.slice(2);
mkdirSync("shots", { recursive: true });
mkdirSync("data", { recursive: true });

const browser = await puppeteer.connect({ browserURL: "http://127.0.0.1:9333" });

function extract() {
  const cs = (el) => (el ? getComputedStyle(el) : null);
  const pick = (sel) => document.querySelector(sel);
  const font = (el) => (el ? cs(el).fontFamily.split(",")[0].replace(/["']/g, "").trim() : null);
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && cs(el).visibility !== "hidden";
  };
  const bgOf = (el) => {
    while (el) {
      const c = cs(el).backgroundColor;
      if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c;
      el = el.parentElement;
    }
    return "rgb(255, 255, 255)";
  };
  // Skip the shared Flisk bar so it does not count as the site's own look.
  const all = [...document.querySelectorAll("body *")].filter(
    (e) => !e.closest("#flisk-bar, flisk-bar, [data-flisk-bar], .flisk-bar") && visible(e),
  );
  const tally = (fn) => {
    const m = {};
    for (const e of all) {
      const r = e.getBoundingClientRect();
      const area = Math.min(r.width * r.height, 2e5);
      const k = fn(e);
      if (k) m[k] = (m[k] || 0) + area;
    }
    return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => [k, Math.round(v)]);
  };
  const textEls = all.filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  const textTally = (fn) => {
    const m = {};
    for (const e of textEls) {
      const k = fn(e);
      const w = [...e.childNodes].filter((n) => n.nodeType === 3).reduce((s, n) => s + n.textContent.trim().length, 0);
      if (k) m[k] = (m[k] || 0) + w;
    }
    return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 6);
  };
  const buttons = all.filter((e) => e.matches("button, a.btn, .btn, .button, [role=button], input[type=submit], a[class*=btn], a[class*=button]"));
  const btn = buttons.find((b) => {
    const c = cs(b).backgroundColor;
    return c !== "rgba(0, 0, 0, 0)" && c !== "transparent";
  }) || buttons[0];
  const cardish = all.filter((e) => {
    const s = cs(e);
    return parseFloat(s.borderTopWidth) > 0 && e.getBoundingClientRect().width > 180 && e.getBoundingClientRect().height > 80;
  });
  const radii = {};
  for (const e of [...cardish, ...buttons, ...all.filter((e) => e.matches("input,textarea"))]) {
    const r = cs(e).borderTopLeftRadius;
    radii[r] = (radii[r] || 0) + 1;
  }
  const h1 = pick("h1") || pick("h2");
  const vars = {};
  for (const sheet of document.styleSheets) {
    let rules;
    try { rules = sheet.cssRules; } catch { continue; }
    for (const r of rules) {
      if (r.selectorText === ":root" || r.selectorText === "html" || r.selectorText === ":root, [data-theme]") {
        for (const p of r.style) if (p.startsWith("--")) vars[p] = r.style.getPropertyValue(p).trim();
      }
    }
  }
  const sidebar = all.some((e) => {
    const r = e.getBoundingClientRect();
    return (e.matches("aside, nav, [class*=side]")) && r.left < 40 && r.height > innerHeight * 0.6 && r.width < 420 && r.width > 150;
  });
  return {
    title: document.title,
    pageBg: bgOf(document.body),
    text: cs(document.body).color,
    bodyFont: font(document.body),
    headingFont: font(h1),
    headingWeight: h1 ? cs(h1).fontWeight : null,
    headingSize: h1 ? cs(h1).fontSize : null,
    headingText: h1 ? h1.textContent.trim().slice(0, 80) : null,
    fonts: textTally((e) => font(e)),
    textColors: textTally((e) => cs(e).color),
    bgColors: tally((e) => {
      const c = cs(e).backgroundColor;
      return c === "rgba(0, 0, 0, 0)" ? null : c;
    }),
    borderColors: tally((e) => (parseFloat(cs(e).borderTopWidth) > 0 ? cs(e).borderTopColor : null)),
    button: btn ? {
      text: btn.textContent.trim().slice(0, 40),
      bg: cs(btn).backgroundColor, color: cs(btn).color, radius: cs(btn).borderTopLeftRadius,
      font: font(btn), transform: cs(btn).textTransform, border: cs(btn).border,
    } : null,
    radii,
    cardCount: cardish.length,
    shadows: all.filter((e) => cs(e).boxShadow !== "none").length,
    hasSidebar: sidebar,
    upperMonoLabels: textEls.filter((e) => cs(e).textTransform === "uppercase").length,
    vars: Object.fromEntries(Object.entries(vars).slice(0, 60)),
    themeAttr: document.documentElement.getAttribute("data-theme"),
  };
}

for (const [key, url] of Object.entries(SITES)) {
  if (only.length && !only.includes(key)) continue;
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }]);
  const look = key.startsWith("chat-") ? key.slice(5) : null;
  if (look) await page.setCookie({ name: "chat_theme", value: look, domain: "chat.flisk.si", path: "/" });
  try {
    const res = await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
    await new Promise((r) => setTimeout(r, 1500));
    const data = await page.evaluate(extract);
    data.url = url;
    data.finalUrl = page.url();
    data.status = res ? res.status() : null;
    await page.screenshot({ path: `shots/${key}.png` });
    // dark-preference view too, to see if the site follows the OS
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "dark" }]);
    await new Promise((r) => setTimeout(r, 400));
    data.darkPageBg = await page.evaluate(() => {
      let el = document.body;
      while (el) {
        const c = getComputedStyle(el).backgroundColor;
        if (c !== "rgba(0, 0, 0, 0)") return c;
        el = el.parentElement;
      }
      return "rgb(255, 255, 255)";
    });
    writeFileSync(`data/${key}.json`, JSON.stringify(data, null, 2));
    console.log("ok", key, data.status, data.pageBg, data.bodyFont, "|", data.headingFont);
  } catch (e) {
    console.log("FAIL", key, e.message.slice(0, 100));
  }
  await page.close();
}
await browser.disconnect();
