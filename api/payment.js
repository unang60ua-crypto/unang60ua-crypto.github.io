export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "https://unang60ua-crypto.github.io");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { action, paymentId, txid } = req.body || {};

  if (!paymentId || !action) {
    return res.status(400).json({ error: "action dan paymentId wajib diisi" });
  }

  const piHeaders = {
    "Authorization": `Key ${process.env.PI_API_KEY}`,
    "Content-Type": "application/json",
  };

  const baseUrl = "https://api.minepi.com/v2/payments/
    ";

  try {
    if (action === "approve") {
      const response = await fetch(baseUrl + paymentId + "/approve", {
        method: "POST",
        headers: piHeaders,
      });
      const data = await response.json();
      return res.status(response.status).json(data);
    }

    if (action === "complete") {
      if (!txid) {
        return res.status(400).json({ error: "txid wajib diisi untuk complete" });
      }
      const response = await fetch(baseUrl + paymentId + "/complete", {
        method: "POST",
        headers: piHeaders,
        body: JSON.stringify({ txid }),
      });
      const data = await response.json();
      return res.status(response.status).json(data);
    }

    return res.status(400).json({ error: "Action tidak valid" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
