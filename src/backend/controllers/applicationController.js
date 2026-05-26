const service = require("../services/applicationService");

// GET all
exports.getApplications = async (req, res) => {
  try {
    const data = await service.getAllApplications();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE
exports.createApplication = async (req, res) => {
  try {
    const id = await service.createApplication(req.body);
    res.json({ message: "Application created", id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateApplication = async (req, res) => {
  try {
    await service.updateApplication(req.params.id, req.body);
    res.json({ message: "Updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteApplication = async (req, res) => {
  try {
    await service.deleteApplication(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE STATUS
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    await service.updateStatus(req.params.id, status);
    res.json({ message: "Status updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ANALYTICS
exports.getAnalytics = async (req, res) => {
  try {
    const data = await service.getAnalytics();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// GET with filters


  // GET with pagination, search, and status filter
exports.getApplications = async (req, res) => {
  try {
    const { search, status, page, limit } = req.query;

    const result = await service.getApplications(
      search,
      status,
      Number(page) || 1,
      Number(limit) || 5
    );

    res.json(result);
  } catch (err) {

    console.error("Error in getApplications:", err);
    res.status(500).json({ error: err.message });
  }
};