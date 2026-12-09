
const express = require("express");

const taskRoutes = require("./routes/taskRoutes");
const logger = require("./middleware/logger");

const app = express();

// Log incoming requests
app.use(logger);

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "DIVILAB API is running"
  });
});

app.use("/tasks", taskRoutes);

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

// Global error handler (must have 4 parameters)
app.use((err, req, res, next) => {
  const status = err.status || 500;

  res.status(status).json({
    message: status === 500 ? "Internal server error" : err.message
  });
});


module.exports = app;
