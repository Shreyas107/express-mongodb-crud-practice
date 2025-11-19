const router = require("express").Router();
const empController = require("../controllers/employeeController");

// POST: add new employee
router.post("/add", empController.createEmployee);

// GET: fetch all employees
router.get("/all", empController.getAllEmployees);

// GET: employees by department
router.get("/:deptId", empController.getAllEmployeesInADepartment);

// PUT: update employee by id
router.put("/update/:empId", empController.updateEmployeeDetailsById);

// DELETE: remove employee by id
router.delete("/delete/:empId", empController.deleteEmployeeById);

module.exports = router;
