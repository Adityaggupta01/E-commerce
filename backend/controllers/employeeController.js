const Employee = require("../models/employeeModel");
const ErrorHander = require("../utils/errorhander");
const catchAsyncErrors = require("../middleware/catchAsyncErrors");
const bcrypt = require("bcryptjs");

// Create Employee (Admin)
exports.createEmployee = catchAsyncErrors(async (req, res, next) => {
  const { name, email, password, avatar } = req.body;

  const employee = await Employee.create({
    name,
    email,
    password,
    avatar,
  });

  res.status(201).json({
    success: true,
    employee,
  });
});

// Get All Employees (Admin)
exports.getAllEmployees = catchAsyncErrors(async (req, res, next) => {
  const employees = await Employee.find();

  res.status(200).json({
    success: true,
    employees,
  });
});

// Get Single Employee (Admin)
exports.getEmployeeDetails = catchAsyncErrors(async (req, res, next) => {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    return next(new ErrorHandler("Employee not found", 404));
  }

  res.status(200).json({
    success: true,
    employee,
  });
});

// Update Employee (Admin)
exports.updateEmployee = catchAsyncErrors(async (req, res, next) => {
  let employee = await Employee.findById(req.params.id);

  if (!employee) {
    return next(new ErrorHandler("Employee not found", 404));
  }

  employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
    useFindAndModify: false,
  });

  res.status(200).json({
    success: true,
    employee,
  });
});

// Delete Employee (Admin)
exports.deleteEmployee = catchAsyncErrors(async (req, res, next) => {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    return next(new ErrorHandler("Employee not found", 404));
  }

  await employee.remove();

  res.status(200).json({
    success: true,
    message: "Employee deleted successfully",
  });
});
