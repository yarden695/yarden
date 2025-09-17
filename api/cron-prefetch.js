// api/cron-prefetch.js
// קרון שרץ כל כמה דקות ומעדכן את רשימת האירועים

import { updateEvents } from "./games.js";

const apiKey = process.env.ODDS_API_KEY;

export default async function handler(req, res) {
  try {
    const sports = ["football", "basketball"];

    for (const sport of sports) {
      const url = `https://api.odds-api.io/v3/events?sport=${sport}&apiKey=${apiKey}`;
      const r = await fetch(url);
      if (!r.ok) throw new Error(`events ${sport} ${r.status}`);
      const events = await r.json();
      updateEvents(sport, events);
    }

    res.status(200).json({ ok: true, ts: new Date().toISOString() });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
