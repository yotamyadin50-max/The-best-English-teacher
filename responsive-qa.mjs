import { spawn } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const edgePath = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const siteUrl = "file:///C:/Users/yotam/OneDrive/Desktop/EnglishTeacherApp/index.html";
const port = 9333 + Math.floor(Math.random() * 500);
const userDataDir = await mkdtemp(join(tmpdir(), "english-teacher-qa-"));

const viewports = [
  { name: "phone", width: 390, height: 844, mobile: true, scale: 2 },
  { name: "tablet", width: 820, height: 1180, mobile: true, scale: 2 },
  { name: "laptop", width: 1366, height: 768, mobile: false, scale: 1 },
];

const edge = spawn(edgePath, [
  "--headless=new",
  "--disable-gpu",
  "--no-first-run",
  "--no-default-browser-check",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${userDataDir}`,
  "--window-size=1366,768",
], { stdio: "ignore" });

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForEdge() {
  const started = Date.now();
  while (Date.now() - started < 10000) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return;
    } catch {}
    await sleep(200);
  }
  throw new Error("Edge did not expose a debugging endpoint in time.");
}

async function newTarget() {
  const res = await fetch(`http://127.0.0.1:${port}/json/new`, { method: "PUT" });
  if (!res.ok) throw new Error(`Could not create target: ${res.status}`);
  return res.json();
}

function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  const pending = new Map();
  const events = [];
  let nextId = 1;

  ws.addEventListener("message", (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    } else if (msg.method) {
      events.push(msg);
    }
  });

  const opened = new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });

  async function send(method, params = {}) {
    await opened;
    const id = nextId++;
    ws.send(JSON.stringify({ id, method, params }));
    const msg = await new Promise((resolve) => pending.set(id, resolve));
    if (msg.error) throw new Error(`${method}: ${msg.error.message}`);
    return msg.result;
  }

  return { send, events, close: () => ws.close() };
}

async function evaluate(client, expression) {
  const result = await client.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.text || "Evaluation failed");
  }
  return result.result.value;
}

async function screenshot(client, name) {
  const shot = await client.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false,
  });
  const out = `C:/Users/yotam/OneDrive/Desktop/EnglishTeacherApp/qa-${name}.png`;
  await writeFile(out, Buffer.from(shot.data, "base64"));
  return out;
}

async function runViewport(viewport) {
  const target = await newTarget();
  const client = connect(target.webSocketDebuggerUrl);
  const errors = [];
  await client.send("Runtime.enable");
  await client.send("Page.enable");
  await client.send("Log.enable");
  await client.send("Page.addScriptToEvaluateOnNewDocument", {
    source: "try { localStorage.clear(); sessionStorage.clear(); } catch (e) {}",
  });
  await client.send("Emulation.setDeviceMetricsOverride", {
    width: viewport.width,
    height: viewport.height,
    deviceScaleFactor: viewport.scale,
    mobile: viewport.mobile,
  });
  await client.send("Page.navigate", { url: siteUrl });
  await sleep(1300);

  for (const event of client.events) {
    if (event.method === "Runtime.exceptionThrown") errors.push(event.params.exceptionDetails.text);
    if (event.method === "Log.entryAdded" && ["error", "warning"].includes(event.params.entry.level)) {
      errors.push(`${event.params.entry.level}: ${event.params.entry.text}`);
    }
  }

  const initial = await evaluate(client, `(() => {
    const active = document.querySelector(".view.active")?.id || "";
    const offscreen = [...document.querySelectorAll("body *")].filter((el) => {
      const r = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return style.display !== "none" && style.visibility !== "hidden" && r.width > 0 && (r.right > innerWidth + 2 || r.left < -2);
    }).slice(0, 8).map((el) => ({ tag: el.tagName, cls: el.className, text: (el.innerText || el.value || "").slice(0, 60), left: Math.round(el.getBoundingClientRect().left), right: Math.round(el.getBoundingClientRect().right) }));
    return {
      title: document.title,
      active,
      navButtons: document.querySelectorAll(".nav-item").length,
      buttons: document.querySelectorAll("button").length,
      inputs: document.querySelectorAll("input,select,textarea").length,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
      offscreen
    };
  })()`);

  const flow = await evaluate(client, `(() => {
    const report = [];
    const click = (selector) => {
      const el = document.querySelector(selector);
      if (!el) { report.push("missing " + selector); return false; }
      el.click();
      report.push("clicked " + selector);
      return true;
    };
    const set = (selector, value) => {
      const el = document.querySelector(selector);
      if (!el) { report.push("missing " + selector); return false; }
      el.value = value;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
      report.push("set " + selector);
      return true;
    };
    return new Promise((resolve) => {
      setTimeout(() => {
        set("#studentName", "QA");
        const grade = document.querySelector("#studentGrade option[value]:not([value=''])")?.value || "7";
        set("#studentGrade", grade);
        set("#studentCountry", "Israel");
        set("#studentInterests", "sports, music");
        click("#setupForm .primary-btn");
        setTimeout(() => {
          document.querySelectorAll("#placementQuiz input[type=radio]").forEach((input, index) => {
            if (index % 3 === 0) input.checked = true;
          });
          click("#finishPlacement");
          setTimeout(() => {
            const afterPlacement = document.querySelector(".view.active")?.id || "";
            const navResults = [...document.querySelectorAll(".nav-item")].map((btn) => {
              btn.click();
              return { view: btn.dataset.view, active: document.querySelector(".view.active")?.id || "", title: document.querySelector("#pageTitle")?.innerText || "" };
            });
            click('[data-jump="vocab"]');
            click('[data-vocab-mode="choice"]');
            const vocabHasExercise = !!document.querySelector("#vocabExercise .answer-btn, #vocabExercise .flashcard");
            click('[data-jump="grammar"]');
            const grammarHasExercise = !!document.querySelector("#grammarExercise .answer-btn, #grammarExercise input");
            resolve({ report, afterPlacement, navResults, vocabHasExercise, grammarHasExercise, active: document.querySelector(".view.active")?.id || "" });
          }, 250);
        }, 250);
      }, 250);
    });
  })()`);

  await sleep(500);
  const finalMetrics = await evaluate(client, `(() => ({
    active: document.querySelector(".view.active")?.id || "",
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
    profile: document.querySelector("#profilePill")?.innerText || "",
    textLength: document.body.innerText.length
  }))()`);

  const screenshotPath = await screenshot(client, viewport.name);
  client.close();
  return { viewport, errors, initial, flow, finalMetrics, screenshotPath };
}

try {
  await waitForEdge();
  const results = [];
  for (const viewport of viewports) {
    results.push(await runViewport(viewport));
  }
  console.log(JSON.stringify(results, null, 2));
} finally {
  edge.kill();
  await sleep(500);
  await rm(userDataDir, { recursive: true, force: true }).catch(() => {});
}
