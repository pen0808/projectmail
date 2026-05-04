import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function capture() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // High-fidelity viewport at 2x scale (16:10 aspect ratio)
  await page.setViewportSize({ width: 1280, height: 800 });
  
  const url = 'http://localhost:5173/__capture';
  console.log(`Navigating to ${url}...`);
  
  try {
    await page.goto(url, { waitUntil: 'networkidle' });
    
    // Brief wait for any initial animations or demo state simulation
    await page.waitForTimeout(3000);
    
    // Take screenshot centered on the dashboard
    const outputPath = path.join(__dirname, '../public/images/dashboard-screenshot.png');
    await page.screenshot({ 
      path: outputPath,
      fullPage: false,
      clip: { x: 0, y: 0, width: 1280, height: 800 }
    });
    
    console.log(`Screenshot saved to ${outputPath}`);
  } catch (error) {
    console.error('Failed to capture screenshot:', error);
  } finally {
    await browser.close();
  }
}

capture();
