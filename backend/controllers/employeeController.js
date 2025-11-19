const Employee = require("../models/Employee");
const { errorResponse, successResponse } = require("../utils/apiResponse");

// POST: add new employee
const createEmployee = async (request, response) => {
  try {
    const employee = await Employee.create(request.body);
    return response.send(successResponse("Employee added successfully."));
  } catch (error) {
    console.log("error", error);
    return response.send(errorResponse(error.message));
  }
};

// GET: fetch all employees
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

// GET: employees by department
const getAllEmployeesInADepartment = async (request, response) => {
  try {
    const { deptId } = request.params;
    const empList = await Employee.find({ department: deptId });

    if (empList.length === 0)
      return response.send(successResponse("No employee record found."));

    return response.send(successResponse(empList));
  } catch (error) {
    console.log("error", error);
    return response.send(errorResponse(error.message));
  }
};

// PUT: update employee by id
const updateEmployeeDetailsById = async (request, response) => {
  try {
    const { empId } = request.params;

    const updatedEmp = await Employee.updateOne(
      { _id: empId },
      { $set: request.body }
    );

    if (updatedEmp.matchedCount === 0) {
      return response.send(
        errorResponse(`Employee not found with Id: ${empId}`)
      );
    }

    return response.send(
      successResponse("Employee details updated successfully.")
    );
  } catch (error) {
    console.log("error", error);
    return response.send(errorResponse(error.message));
  }
};

// DELETE: remove employee by id
const deleteEmployeeById = async (request, response) => {
  try {
    const { empId } = request.params;

    const result = await Employee.deleteOne({ _id: empId });

    if (result.deletedCount === 0) {
      return response.send(
        errorResponse(`Employee not found with Id: ${empId}`)
      );
    }

    return response.send(successResponse("Employee deleted successfully."));
  } catch (error) {
    console.log("error", error);
    return response.send(errorResponse(error.message));
  }
};

module.exports = {
  createEmployee,
  getAllEmployees,
  getAllEmployeesInADepartment,
  updateEmployeeDetailsById,
  deleteEmployeeById,
};
