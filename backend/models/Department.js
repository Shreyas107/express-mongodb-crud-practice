const mongoose = require("mongoose");

const departmentSchema = mongoose.Schema(
  {
    departmentName: { type: String, required: true },
    code: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

const Department = mongoose.model("Department", departmentSchema);
module.exports = Department;
