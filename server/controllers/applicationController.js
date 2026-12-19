
const mongoose = require("mongoose");
const Application = require("../models/Application");

// Fields allowed when creating or updating an application
const allowedApplicationFields = [
  "company",
  "role",
  "location",
  "applicationDate",
  "status",
  "jobLink",
  "description",
  "interviewDate",
  "interviewTime",
  "interviewType",
  "interviewNotes",
];

// Validate request body
const validateBody = (body) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Request body must be a valid object";
  }

  const invalidFields = Object.keys(body).filter(
    (field) => !allowedApplicationFields.includes(field)
  );

  if (invalidFields.length > 0) {
    return `Unsupported fields: ${invalidFields.join(", ")}`;
  }

  return null;
};

// @desc Create a new application
// @route POST /api/applications
const createApplication = async (req, res) => {
  try {
    const validationError = validateBody(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    // Assign application to the logged-in user
    const application = await Application.create({
      ...req.body,
      user: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Application created successfully",
      data: application,
    });
  } catch (error) {
    console.error("Create application error:", error);

    return res.status(
      error.name === "ValidationError" ? 400 : 500
    ).json({
      success: false,
      message:
        error.name === "ValidationError"
          ? error.message
          : "Unable to create application",
    });
  }
};

// @desc Get all applications belonging to logged-in user
// @route GET /api/applications
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user.id,
    }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    console.error("Get applications error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch applications",
    });
  }
};

// @desc Get a single application belonging to logged-in user
// @route GET /api/applications/:id
const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
    }

    const application = await Application.findOne({
      _id: id,
      user: req.user.id,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    console.error("Get application error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch application",
    });
  }
};

// @desc Update an application belonging to logged-in user
// @route PUT /api/applications/:id
const updateApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
    }

    const validationError = validateBody(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No update fields provided",
      });
    }

    const application = await Application.findOneAndUpdate(
      {
        _id: id,
        user: req.user.id,
      },
      {
        $set: req.body,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application updated successfully",
      data: application,
    });
  } catch (error) {
    console.error("Update application error:", error);

    return res.status(
      error.name === "ValidationError" ? 400 : 500
    ).json({
      success: false,
      message:
        error.name === "ValidationError"
          ? error.message
          : "Unable to update application",
    });
  }
};

// @desc Delete an application belonging to logged-in user
// @route DELETE /api/applications/:id
const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
    }

    const application = await Application.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    console.error("Delete application error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete application",
    });
  }
};

// Export controllers
module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
};
