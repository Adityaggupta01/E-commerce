import axios from "axios";

// Set the base URL for your API
const API_URL = "http://localhost:4000/api/v1";

// Create a new employee
export const createEmployee = async (employeeData) => {
  const response = await axios.post(`/api/v1/employee/new`, employeeData);
  return response.data;
};

// Get all employees
export const getAllEmployees = async () => {
  const response = await axios.get(`/api/v1/employees`);
  return response.data;
};

// Get employee details by ID
export const getEmployeeDetails = async (id) => {
  const response = await axios.get(`${API_URL}/employee/${id}`);
  return response.data;
};

// Update employee by ID
export const updateEmployee = async (id, employeeData) => {
  const response = await axios.put(`${API_URL}/employee/${id}`, employeeData);
  return response.data;
};

// Delete employee by ID
export const deleteEmployee = async (id) => {
  const response = await axios.delete(`${API_URL}/employee/${id}`);
  return response.data;
};
