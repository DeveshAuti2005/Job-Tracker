
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const applicationRoutes = require("./routes/applicationRoutes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/applications", applicationRoutes);
// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.get("/", (req, res) => {
        res.status(200).json({
            message: "Welcome to JobTrack API!",
            status: "Server is running successfully",
            database: "Connected"
        });
    });

    app.listen(PORT, () => {
        console.log(`JobTrack server running on port ${PORT}`);
    });
};

startServer();
