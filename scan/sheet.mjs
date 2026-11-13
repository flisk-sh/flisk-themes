import puppeteer from "puppeteer-core";
const b = await puppeteer.connect({ browserURL: "http://127.0.0.1:9333" });
const p = await b.newPage(); await p.setViewport({width:1800,height:800});
await p.goto("file://"+process.cwd()+"/contact.html"); await new Promise(r=>setTimeout(r,800));
await p.screenshot({path:"contact.png",fullPage:true}); await p.close(); await b.disconnect();
