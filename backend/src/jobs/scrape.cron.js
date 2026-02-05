import cron from "node-cron";
import { scrapeEventbrite } from "../scrapers/eventbrite.scraper.js";

// Har 6 ghante scraping
cron.schedule("0 */6 * * *", () => {
  console.log("Auto scraping started...");
  scrapeEventbrite();
});
