
const express = require("express");
const router = express.Router();

const {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");

// All application routes require authentication
router.use(protect);

// Routes for all applications
router.route("/")
  .post(createApplication)
  .get(getApplications);

// Routes for an individual application
router.route("/:id")
  .get(getApplicationById)
  .put(updateApplication)
  .delete(deleteApplication);

module.exports = router;
