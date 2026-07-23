const Link = require('../models/link');

// ===========================================================
// CREATE LINK (POST /links)
// ===========================================================
module.exports.createLink = async (req, res) => {
  try {
    const link = new Link(req.body);
    await link.save();
    return res.status(201).json(link);
  } catch (err) {
    console.error("Create error:", err);
    return res.status(500).json({ message: "Could not create link" });
  }
};

// ===========================================================
// GET ALL LINKS (GET /links)
// ===========================================================
module.exports.getAllLinks = async (req, res) => {
  try {
    const links = await Link.find();
    return res.status(200).json(links);
  } catch (err) {
    console.error("Fetch error:", err);
    return res.status(500).json({ message: "Could not fetch links" });
  }
};

// ===========================================================
// DELETE LINK (DELETE /links/:id)
// ===========================================================
module.exports.deleteLink = async (req, res) => {
  try {
    await Link.findByIdAndDelete(req.params.id);
    return res.status(204).send();
  } catch (err) {
    console.error("Delete error:", err);
    return res.status(500).json({ message: "Could not delete link" });
  }
};

// ===========================================================
// HEALTH CHECK (GET /healthz)
// ===========================================================
module.exports.healthCheck = async (req, res) => {
  return res.status(200).json({
    ok: true,
    version: "1.0",
    uptime: process.uptime(),
  });
};

// ===========================================================
// API LIST (GET /api/list)
// ===========================================================
module.exports.apiList = async (req, res) => {
  return res.status(200).json({ message: "API List" });
};

// ===========================================================
// API STATS (GET /api/stats)
// ===========================================================
module.exports.apiStats = async (req, res) => {
  return res.status(200).json({ message: "API Stats" });
};

// ===========================================================
// REDIRECT LINK (GET /links/redirect/:id)
// ===========================================================
module.exports.redirectLink = async (req, res) => {
  // Logic to redirect link
  return res.status(302).redirect('http://example.com');
};

// ===========================================================
// RENDER DASHBOARD (GET /dashboard)
// ===========================================================
module.exports.renderDashboard = (req, res) => {
  return res.render('dashboard');
};

// ===========================================================
// RENDER STATS (GET /stats)
// ===========================================================
module.exports.renderStats = (req, res) => {
  return res.render('stats');
};