const router = require("express").Router();
const deptController = require("../controllers/departmentController");

// POST: create new department
router.post("/add", deptController.createDepartment);

// GET: fetch all departments
router.get("/all", deptController.getAllDepartments);

// PUT: update department by ID
router.put("/update/:deptId", deptController.updateDepartmentById);

// DELETE: delete a department by ID
router.delete("/delete/:deptId", deptController.deleteDepartmentById);

module.exports = router;
