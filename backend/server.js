require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

const deptRoutes = require("./routes/departmentRoutes");
const empRoutes = require("./routes/employeeRoutes");

// middlewares
app.use(express.json());

// mongodb database connection
connectDB();

// routes
app.use("/dept", deptRoutes);
app.use("/emp", empRoutes);

app.listen(process.env.PORT || 5555, () => {
  console.log(`Server started at: http://localhost:${process.env.PORT}/`);
});
