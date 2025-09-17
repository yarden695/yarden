// api/cron-settlement.js
// קרון שבודק אם משחקים פעילים נסגרו (settled)

import { getActiveEvents, removeActiveEvent } from "./active.js";

const apiKey = process.env.ODDS_API_KEY;

export default async function handler(req, res) {
  try {
    const activeIds = getActiveEvents();
    if (!activeIds.length) {
      return res.status(200).json({ ok: true, msg: "no active events" });
    }

    const closed = [];
    for (const id of activeIds) {
      const url = `https://api.odds-api.io/v3/events?eventId=${id}&apiKey=${apiKey}`;
      const r = await fetch(url);
      if (!r.ok) continue;
      const ev = await r.json();
      if (ev.status === "settled") {
        removeActiveEvent(id);
        closed.push(id);
      }
    }

    res.status(200).json({ ok: true, closed });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
