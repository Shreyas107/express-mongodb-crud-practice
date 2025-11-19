const Department = require("../models/Department");
const { errorResponse, successResponse } = require("../utils/apiResponse");

const getAllDepartments = async (request, response) => {
  try {
    const deptList = await Department.find();

    if (deptList.length === 0)
      return response.send(successResponse("No departments exists"));

    return response.send(successResponse(deptList));
  } catch (error) {
    console.log("error", error);
    response.response(errorResponse(error.message));
  }
};

const createDepartment = async (request, response) => {
  try {
    const dept = await Department.create(request.body);
    console.log("dept", dept);

    return response.send(successResponse("Department created successfully."));
  } catch (error) {
    console.log("error", error);
    response.send(errorResponse(error.message));
  }
};

module.exports = {
  getAllDepartments,
  createDepartment,
};
