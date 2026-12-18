
const express = require("express");
const router = express.Router();

const {
    createApplication,
    getApplications
} = require("../controllers/applicationController");

// Add a new job application
router.post("/", createApplication);

// Get all job applications
router.get("/", getApplications);

module.exports = router;
