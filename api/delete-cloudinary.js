module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    return res.status(500).json({ error: '尚未在 Vercel 設定 Cloudinary API 環境變數' });
  }
  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');
  try {
    const url = `https://api.cloudinary.com/v1_1/${cloudName}/resources/image/upload?prefix=classroom_uploads/`;
    const response = await fetch(url, { method: 'DELETE', headers: { 'Authorization': `Basic ${auth}` } });
    const data = await response.json();
    return res.status(200).json({ status: 'success', deleted: data.deleted || {} });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
