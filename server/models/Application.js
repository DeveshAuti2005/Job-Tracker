
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    // Link each application to its owner
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: 120,
    },

    role: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
      maxlength: 120,
    },

    location: {
      type: String,
      trim: true,
      default: "Not specified",
      maxlength: 120,
    },

    applicationDate: {
      type: Date,
      default: Date.now,
    },

    status: {
      type: String,
      enum: [
        "Applied",
        "Interview",
        "Offer Received",
        "Selected",
        "Rejected",
        "Joined",
      ],
      default: "Applied",
    },

    jobLink: {
      type: String,
      trim: true,
      maxlength: 2048,
      validate: {
        validator: (value) => {
          if (!value) return true;

          try {
            const url = new URL(value);

            return (
              ["http:", "https:"].includes(url.protocol) &&
              Boolean(url.hostname)
            );
          } catch {
            return false;
          }
        },
        message: "Please provide a valid HTTP or HTTPS job link.",
      },
    },

    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: 5000,
    },

    // Interview scheduling details
    interviewDate: {
      type: Date,
      default: null,
    },

    interviewTime: {
      type: String,
      trim: true,
      default: "",
    },

    interviewType: {
      type: String,
      enum: ["Online", "Offline", ""],
      default: "",
    },

    interviewNotes: {
      type: String,
      trim: true,
      default: "",
      maxlength: 3000,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Application", applicationSchema);
