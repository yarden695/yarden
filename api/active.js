// api/active.js
// מנהל רשימת משחקים פעילים שיש עליהם הימורים

let activeEvents = new Set();

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      const body = await req.json();
      if (!body.eventId) return res.status(400).json({ error: "Missing eventId" });
      activeEvents.add(String(body.eventId));
      return res.status(200).json({ ok: true, active: [...activeEvents] });
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  } else if (req.method === "GET") {
    return res.status(200).json({ active: [...activeEvents] });
  } else {
    return res.status(405).end();
  }
}

// פונקציות פנימיות לשימוש בקרון
export function getActiveEvents() {
  return [...activeEvents];
}
export function removeActiveEvent(id) {
  activeEvents.delete(String(id));
}
