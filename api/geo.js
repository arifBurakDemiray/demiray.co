/**
 * Returns the visitor's country as Vercel resolved it from their IP, or null when the
 * request did not pass through Vercel's edge (local dev).
 */
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ country: req.headers['x-vercel-ip-country'] || null });
};
