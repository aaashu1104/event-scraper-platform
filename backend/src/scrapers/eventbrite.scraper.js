import axios from "axios";
import * as cheerio from "cheerio";
import Event from "../models/Event.js";

const EVENTBRITE_URL =
  "https://www.eventbrite.com.au/d/australia--sydney/events/";

export const scrapeEventbrite = async () => {
  try {
    console.log("🔍 Scraping Eventbrite...");

    const { data } = await axios.get(EVENTBRITE_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const $ = cheerio.load(data);

    let count = 0;

    $("a[data-event-id]").each(async (i, el) => {
      const title = $(el).find("h3").text().trim();
      const url =
        "https://www.eventbrite.com.au" + $(el).attr("href");

      if (!title || !url) return;

      const existing = await Event.findOne({ originalUrl: url });

      if (existing) return;

      await Event.create({
        title,
        dateTime: new Date(),
        venue: "Sydney",
        city: "Sydney",
        source: "Eventbrite",
        originalUrl: url,
        status: "new",
        lastScrapedAt: new Date()
      });

      count++;
    });

    console.log(`✅ Eventbrite scraping done. New events: ${count}`);
  } catch (error) {
    console.error("❌ Eventbrite scrape failed:", error.message);
  }
};
