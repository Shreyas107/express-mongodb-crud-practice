const Department = require("../models/Department");
const { errorResponse, successResponse } = require("../utils/apiResponse");

// GET: fetch all departments
const getAllDepartments = async (request, response) => {
  try {
    const deptList = await Department.find();

    if (deptList.length === 0)
      return response.send(successResponse("No departments exists"));

    return response.send(successResponse(deptList));
  } catch (error) {
    console.log("error", error);
    return response.send(errorResponse(error.message));
  }
};

// POST: create new department
const createDepartment = async (request, response) => {
  try {
    await Department.create(request.body);

    return response.send(successResponse("Department created successfully."));
  } catch (error) {
    console.log("error", error);
    return response.send(errorResponse(error.message));
  }
};

// PUT: update department by ID
const updateDepartmentById = async (request, response) => {
  try {
    const { deptId } = request.params;

    const updateResult = await Department.updateOne(
      { _id: deptId },
      { $set: request.body }
    );

    if (updateResult.matchedCount === 0) {
      return response.send(
        errorResponse(`Department not found with Id: ${deptId}`)
      );
    }

    return response.send(successResponse("Department updated successfully."));
  } catch (error) {
    console.log("error", error);
    return response.send(errorResponse(error.message));
  }
};

// DELETE: delete a department by ID
const deleteDepartmentById = async (request, response) => {
  try {
    const { deptId } = request.params;

    const deleteResult = await Department.deleteOne({ _id: deptId });

    if (deleteResult.deletedCount === 0) {
      return response.send(
        errorResponse(`Department not found with Id: ${deptId}`)
      );
    }

    return response.send(successResponse("Department deleted successfully."));
  } catch (error) {
    console.log("error", error);
    return response.send(errorResponse(error.message));
  }
};

module.exports = {
  getAllDepartments,
  createDepartment,
  updateDepartmentById,
  deleteDepartmentById,
};
