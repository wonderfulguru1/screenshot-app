// screenshot.js
import puppeteer from "puppeteer";

async function takeScreenshot(url, outputPath = "screenshot.png") {
  if (!url) {
    throw new Error("Please provide a URL.");
  }

  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // optional: set viewport
  await page.setViewport({ width: 1280, height: 800 });

  await page.goto(url, {
    waitUntil: "networkidle2"
  });

  await page.screenshot({ path: outputPath, fullPage: true });

  await browser.close();
  console.log(`Saved screenshot to ${outputPath}`);
}

const url = process.argv[2]; // usage: node screenshot.js https://example.com
takeScreenshot(url).catch(console.error);
