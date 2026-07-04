const { chromium, devices } = require('playwright');

const URL = "https://ysyglobaloffers.netlify.app";

const profiles = [
  {
    name: "PC-1",
    config: {
      viewport: { width: 1440, height: 900 },
      userAgent: "Mozilla/5.0"
    }
  },
  {
    name: "PC-2",
    config: {
      viewport: { width: 1366, height: 768 },
      userAgent: "Mozilla/5.0"
    }
  },
  {
    name: "MOBILE-1",
    config: devices['iPhone 12']
  },
  {
    name: "MOBILE-2",
    config: devices['Pixel 5']
  }
];

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function run(profile) {
  let browser;

  try {
    browser = await chromium.launch();
    const context = await browser.newContext(profile.config);
    const page = await context.newPage();

    console.log("START:", profile.name);

    await page.goto(URL, { waitUntil: "domcontentloaded" });

    await sleep(30000 + Math.random() * 50000);

    await page.mouse.wheel(0, 900);
    await sleep(1500);

    await page.mouse.wheel(0, 1200);
    await sleep(1500);

    await page.click("body").catch(() => {});

    await sleep(2000);

    console.log("END:", profile.name);

  } catch (e) {
    console.log("ERROR:", profile.name, e.message);
  } finally {
    if (browser) await browser.close();
  }
}

async function cycle() {
  console.log("=== START ===");

  for (let i = 0; i < profiles.length; i++) {
    await run(profiles[i]);

    if (i < profiles.length - 1) {
      const wait = (4 + Math.random() * 3) * 60000;
      await sleep(wait);
    }
  }

  console.log("=== END ===");
}

cycle();
