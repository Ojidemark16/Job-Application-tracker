const express = require("express");
const router = express.Router();
const controller = require("../controllers/applicationController");

router.get("/", controller.getApplications);
router.post("/", controller.createApplication);
router.put("/:id", controller.updateApplication);
router.delete("/:id", controller.deleteApplication);

router.post("/:id/status", controller.updateStatus);
router.get("/analytics/summary", controller.getAnalytics);

module.exports = router;

