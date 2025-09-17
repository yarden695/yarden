// api/odds.js
// מושך ליינים (odds) לפי eventId

const apiKey = process.env.ODDS_API_KEY;
let oddsCache = {};

export default async function handler(req, res) {
  try {
    const { eventId } = req.query;
    if (!eventId) return res.status(400).json({ error: "Missing eventId" });

    // קאש ל־30 שניות
    if (oddsCache[eventId] && (Date.now() - oddsCache[eventId].ts < 30000)) {
      return res.status(200).json(oddsCache[eventId].data);
    }

    const url = `https://api.odds-api.io/v3/odds?eventId=${eventId}&apiKey=${apiKey}`;
    const r = await fetch(url);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const data = await r.json();

    oddsCache[eventId] = { data, ts: Date.now() };

    res.status(200).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
