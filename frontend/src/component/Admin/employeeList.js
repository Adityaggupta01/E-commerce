import React, { useState } from 'react';
import { getAllEmployees } from '../services/employeeService';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchEmployees = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllEmployees();
      setEmployees(data.employees);
    } catch (err) {
      setError('Failed to fetch employees');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Employees List</h2>
      <button onClick={fetchEmployees} disabled={loading}>
        {loading ? 'Loading...' : 'View Employees'}
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      {/* Table to display employee data */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid black', padding: '8px' }}>Name</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>Email</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>Avatar</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee._id}>
              <td style={{ border: '1px solid black', padding: '8px' }}>{employee.name}</td>
              <td style={{ border: '1px solid black', padding: '8px' }}>{employee.email}</td>
              <td style={{ border: '1px solid black', padding: '8px', textAlign: 'center' }}>
                {employee.avatar && employee.avatar.url ? (
                  <img src={employee.avatar.url} alt={employee.name} width="50" />
                ) : (
                  'No Avatar'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeList;
