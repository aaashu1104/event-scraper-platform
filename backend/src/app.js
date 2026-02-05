import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import Event from "./models/Event.js";
import { scrapeEventbrite } from "./scrapers/eventbrite.scraper.js";


connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API running...");
});

// Test DB save
app.get("/test-event", async (req, res) => {
  try {
    const event = await Event.create({
      title: "Test Event",
      dateTime: new Date(),
      source: "Test Source",
      originalUrl: "https://test-event-123.com"
    });

    res.json({
      message: "Event saved successfully",
      event
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Run scraper manually
app.get("/scrape-eventbrite", async (req, res) => {
  try {
    await scrapeEventbrite();
    res.send("✅ Eventbrite scraping completed");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// ⭐ EVENTS API (MOVE HERE)
app.get("/events", async (req, res) => {
  try {
    const events = await Event.find()
      .sort({ dateTime: -1 })
      .limit(50);

    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
app.post("/save-email", (req, res) => {
  const { email, eventUrl } = req.body;

  if (!email) {
    return res.status(400).json({
      error: "Email required"
    });
  }

  console.log("User email:", email);
  console.log("Event URL:", eventUrl);

  res.json({
    message: "Email saved successfully"
  });
});



export default app;


