const Employee = require("../models/Employee");
const { errorResponse, successResponse } = require("../utils/apiResponse");

// POST: add new employee into db
const createEmployee = async (request, response) => {
  try {
    const employee = await Employee.create(request.body);
    return response.send(successResponse("Employee added successfully."));
  } catch (error) {
    console.log("error", error);
    return response.send(errorResponse(error.message));
  }
};

// get all employees
const getAllEmployees = async (request, response) => {
  try {
    const empList = await Employee.find();

    if (empList.length === 0)
      return response.send(successResponse("No employee record found."));

    return response.send(successResponse(empList));
  } catch (error) {
    console.log("error", error);
    return response.send(errorResponse(error.message));
  }
};

module.exports = {
  createEmployee,
  getAllEmployees,
};
