export default async function handler(req, res) {
  const { store_id, from, to, limit = 500 } = req.query;
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: 'Clé API Zelty manquante' });
  }
  if (!store_id) {
    return res.status(400).json({ error: 'store_id manquant' });
  }

  const url = `https://api.zelty.fr/2.10/orders?store_id=${encodeURIComponent(store_id)}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&limit=${encodeURIComponent(limit)}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': authHeader,
        'Accept': 'application/json'
      }
    });
    const text = await response.text();
    res.setHeader('Content-Type', 'application/json');
    return res.status(response.status).send(text);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
