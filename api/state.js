const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ACCESS_KEY = process.env.APP_ACCESS_KEY;

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET" && req.method !== "PUT") return res.status(405).json({ error: "Method not allowed" });
  if (!ACCESS_KEY || req.headers.authorization !== `Bearer ${ACCESS_KEY}`) return res.status(401).json({ error: "Unauthorized" });
  if (!SUPABASE_URL || !SERVICE_KEY) return res.status(503).json({ error: "Database is not configured" });

  const endpoint = `${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/app_state?id=eq.main`;
  const headers = { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}`, "Content-Type": "application/json" };
  try {
    if (req.method === "GET") {
      const result = await fetch(`${endpoint}&select=data`, { headers });
      if (!result.ok) throw new Error(`Database read failed (${result.status})`);
      const rows = await result.json();
      return res.status(200).json({ data: rows[0]?.data || null });
    }
    const data = req.body?.data;
    if (!data || typeof data !== "object" || Array.isArray(data)) return res.status(400).json({ error: "A valid app state is required" });
    const result = await fetch(`${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/app_state?on_conflict=id`, {
      method: "POST", headers: { ...headers, Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({ id: "main", data, updated_at: new Date().toISOString() })
    });
    if (!result.ok) throw new Error(`Database write failed (${result.status})`);
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: "Database request failed" });
  }
};
