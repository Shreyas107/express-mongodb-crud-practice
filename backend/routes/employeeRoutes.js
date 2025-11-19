const router = require("express").Router();
const empController = require("../controllers/employeeController");

// add new employee
router.post("/add", empController.createEmployee);
router.get("/all", empController.getAllEmployees);

module.exports = router;
