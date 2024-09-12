const express = require("express");
const { 
  createEmployee, 
  getAllEmployees, 
  getEmployeeDetails, 
  updateEmployee, 
  deleteEmployee 
} = require("../controllers/employeeController");
const router = express.Router();

// Admin routes
router.route("/employees").get(getAllEmployees); // Get all employees
router.route("/employee/new").post(createEmployee); // Create new employee
router
  .route("/employee/:id")
  .get(getEmployeeDetails) // Get single employee details
  .put(updateEmployee) // Update employee
  .delete(deleteEmployee); // Delete employee

module.exports = router;
