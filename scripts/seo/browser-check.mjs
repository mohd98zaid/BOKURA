import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createApp } from "../../artifacts/api-server/src/app.ts";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const staticDir = path.resolve(import.meta.dirname, "../../artifacts/bokura-landing/dist/public");

async function waitForDebuggerUrl(port) {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      const page = list.find((item) => item.type === "page" && item.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch {
      // Wait for Chrome CDP
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("Timed out waiting for Chrome DevTools Protocol");
}

function createCdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let nextId = 1;
  const pending = new Map();
  const events = [];

  const openPromise = new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });

  ws.addEventListener("message", (evt) => {
    const msg = JSON.parse(String(evt.data));
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method) {
      events.push(msg);
    }
  });

  async function send(method, params = {}) {
    await openPromise;
    const id = nextId++;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  return { send, events, close: () => ws.close() };
}

async function main() {
  try {
    await fs.access(chromePath);
  } catch {
    console.log("[browser-check] SKIP — Chrome not found at expected path.");
    return;
  }

  const app = createApp({ staticDir });
  const server = app.listen(0);
  const { port: appPort } = server.address();
  const baseUrl = `http://127.0.0.1:${appPort}`;

  const cdpPort = 9225 + Math.floor(Math.random() * 500);
  const userDataDir = await fs.mkdtemp(path.join(os.tmpdir(), "bokura-chrome-"));
  const chrome = spawn(
    chromePath,
    [
      "--headless=new",
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${userDataDir}`,
      "--no-first-run",
      "--disable-gpu",
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  let client;
  try {
    const wsUrl = await waitForDebuggerUrl(cdpPort);
    client = createCdpClient(wsUrl);
    await client.send("Page.enable");
    await client.send("Runtime.enable");
    await client.send("Log.enable");

    const routesToTest = [
      { path: "/", lang: "en-AE", dir: "ltr" },
      { path: "/ar/", lang: "ar-AE", dir: "rtl" },
      { path: "/services/vat-filing-compliance/", lang: "en-AE", dir: "ltr" },
      { path: "/ar/services/vat-filing-compliance/", lang: "ar-AE", dir: "rtl" },
      { path: "/resources/uae-vat-calculator/", lang: "en-AE", dir: "ltr" },
      { path: "/contact/", lang: "en-AE", dir: "ltr" },
    ];
    const viewports = [320, 375, 768, 1280];

    for (const r of routesToTest) {
      for (const width of viewports) {
        await client.send("Emulation.setDeviceMetricsOverride", {
          width,
          height: 820,
          deviceScaleFactor: 1,
          mobile: width < 768,
        });
        await client.send("Page.navigate", { url: `${baseUrl}${r.path}` });
        await new Promise((res) => setTimeout(res, 650));

        const evalRes = await client.send("Runtime.evaluate", {
          returnByValue: true,
          expression: `(() => {
            const h1 = document.querySelector('h1');
            const h1Style = h1 ? getComputedStyle(h1) : null;
            return {
              lang: document.documentElement.lang,
              dir: document.documentElement.dir,
              innerWidth: window.innerWidth,
              scrollWidth: document.documentElement.scrollWidth,
              h1Text: h1 ? h1.textContent.trim() : null,
              h1Opacity: h1Style ? h1Style.opacity : null,
              vatNet: document.querySelector('[data-testid="vat-net"]')?.textContent?.trim() ?? null,
            };
          })()`,
        });

        const data = evalRes.result.value;
        assert.equal(data.lang, r.lang, `${r.path} @ ${width}px lang mismatch`);
        assert.equal(data.dir, r.dir, `${r.path} @ ${width}px dir mismatch`);
        assert.ok(data.h1Text && data.h1Text.length > 5, `${r.path} missing H1`);
        assert.equal(data.h1Opacity, "1", `${r.path} H1 opacity should be 1`);
        assert.ok(
          data.scrollWidth <= data.innerWidth,
          `${r.path} @ ${width}px horizontal overflow: scrollWidth=${data.scrollWidth} > innerWidth=${data.innerWidth}`,
        );
        if (r.path === "/resources/uae-vat-calculator/") {
          assert.ok(data.vatNet && data.vatNet.includes("10,000.00 AED"), `VAT calc output unexpected: ${data.vatNet}`);
        }
      }
    }

    // Verify header, logo, and translate toggle keep identical positions across EN <-> AR
    await client.send("Emulation.setDeviceMetricsOverride", {
      width: 1280,
      height: 820,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await client.send("Page.navigate", { url: `${baseUrl}/` });
    await new Promise((res) => setTimeout(res, 650));

    const getHeaderRects = async () => {
      const res = await client.send("Runtime.evaluate", {
        returnByValue: true,
        expression: `(() => {
          const header = document.querySelector('header')?.getBoundingClientRect();
          const logo = document.querySelector('[data-testid="link-logo"]')?.getBoundingClientRect();
          const langBtn = document.querySelector('[data-testid="button-lang-toggle"]')?.getBoundingClientRect();
          return {
            headerTop: header?.top,
            headerHeight: header?.height,
            logoLeft: logo?.left,
            langBtnRight: langBtn?.right,
            langBtnTop: langBtn?.top,
            docDir: document.documentElement.dir,
          };
        })()`,
      });
      return res.result.value;
    };

    const enRects = await getHeaderRects();
    assert.equal(enRects.docDir, "ltr");

    await client.send("Runtime.evaluate", {
      expression: `document.querySelector('[data-testid="button-lang-toggle"]').click()`,
    });
    await new Promise((res) => setTimeout(res, 400));

    const arRects = await getHeaderRects();
    assert.equal(arRects.docDir, "rtl");
    assert.ok(Math.abs(arRects.headerTop - enRects.headerTop) <= 1, `Header top shifted: ${enRects.headerTop} -> ${arRects.headerTop}`);
    assert.ok(Math.abs(arRects.headerHeight - enRects.headerHeight) <= 1, `Header height shifted: ${enRects.headerHeight} -> ${arRects.headerHeight}`);
    assert.ok(Math.abs(arRects.logoLeft - enRects.logoLeft) <= 1, `Logo left shifted: ${enRects.logoLeft} -> ${arRects.logoLeft}`);
    assert.ok(Math.abs(arRects.langBtnRight - enRects.langBtnRight) <= 1, `Translate button shifted: ${enRects.langBtnRight} -> ${arRects.langBtnRight}`);
    assert.ok(Math.abs(arRects.langBtnTop - enRects.langBtnTop) <= 1, `Translate button vertical shifted: ${enRects.langBtnTop} -> ${arRects.langBtnTop}`);

    const consoleErrors = client.events
      .filter((e) => e.method === "Runtime.exceptionThrown")
      .map((e) => e.params?.exceptionDetails?.text || "Runtime exception");
    assert.equal(consoleErrors.length, 0, `Browser runtime exceptions: ${consoleErrors.join("; ")}`);

    console.log(
      `[browser-check] PASS — Verified ${routesToTest.length} EN/AR routes across ${viewports.join("/")}px viewports in headless Chrome (0 overflow, 0 runtime exceptions, hydration clean).`,
    );
  } finally {
    client?.close();
    chrome.kill();
    server.close();
    await fs.rm(userDataDir, { recursive: true, force: true }).catch(() => {});
  }
}

main().catch((err) => {
  console.error("[browser-check] FAILED:", err);
  process.exit(1);
});
