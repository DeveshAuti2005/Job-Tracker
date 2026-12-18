
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true
        },

        role: {
            type: String,
            required: [true, "Job role is required"],
            trim: true
        },

        location: {
            type: String,
            trim: true,
            default: "Not specified"
        },

        applicationDate: {
            type: Date,
            default: Date.now
        },

        status: {
            type: String,
            enum: [
                "Applied",
                "Interview",
                "Selected",
                "Rejected"
            ],
            default: "Applied"
        },

        jobLink: {
            type: String,
            trim: true,
            default: ""
        },

        description: {
            type: String,
            trim: true,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Application",
    applicationSchema
);
