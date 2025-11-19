const router = require("express").Router();
const deptController = require("../controllers/departmentController");

// add new employee
router.post("/add", deptController.createDepartment);
router.get("/all", deptController.getAllDepartments);

module.exports = router;
