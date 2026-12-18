
const Application = require("../models/Application");

// @desc    Add a new job application
// @route   POST /api/applications
const createApplication = async (req, res) => {
    try {
        const application = await Application.create(req.body);

        res.status(201).json({
            success: true,
            message: "Application added successfully",
            data: application
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all job applications
// @route   GET /api/applications
const getApplications = async (req, res) => {
    try {
        const applications = await Application.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createApplication,
    getApplications
};
