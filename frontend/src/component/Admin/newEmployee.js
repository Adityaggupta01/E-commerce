// import React, { useState } from "react";
 import { createEmployee } from "../services/employeeService";

// const CreateEmployee = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     avatar: { public_id: "", url: "" },
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const data = await createEmployee(formData);
//       console.log("Employee created successfully", data);
//     } catch (error) {
//       console.error("Error creating employee", error);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         type="text"
//         name="name"
//         placeholder="Name"
//         value={formData.name}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="email"
//         name="email"
//         placeholder="Email"
//         value={formData.email}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="password"
//         name="password"
//         placeholder="Password"
//         value={formData.password}
//         onChange={handleChange}
//         required
//       />
//       {/* You can implement file upload for avatar */}
//       <button type="submit">Create Employee</button>
//     </form>
//   );
// };

// export default CreateEmployee;
import React, { useState } from 'react';
import EmployeeList from './employeeList.js';
import AddEmployeeForm from './addEmployeeForm.js';

const CreateEmployee = () => {
  const [view, setView] = useState('list'); // Default view is 'list' to show employees

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ marginLeft: '80px' }}>Employee Management</h1>
      <div style={{ marginBottom: '20px',marginLeft: '80px' }}>
        {/* Only the Add Employee button remains */}
        <button onClick={() => setView('add')} disabled={view === 'add'}>
          Add Employee
        </button>
      </div>
      <div>
        {/* Employees list is shown by default */}
        {view === 'list' && <EmployeeList />}
        {view === 'add' && <AddEmployeeForm />}
      </div>
    </div>
  );
};

export default CreateEmployee;

