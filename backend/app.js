const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/drivers", require("./routes/driverRoutes"));
app.use("/api/jobs", require("./routes/jobRoutes"));
app.use("/api/assignments", require("./routes/assignmentRoutes"));
app.use("/api/pod", require("./routes/podRoutes"));

module.exports = app;