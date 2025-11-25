import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AddEmployee from './AddEmployee';
import PersonCard from './PersonCard'; // Add this import

const App = () => {
    const [employees, setEmployees] = useState([]);

    const fetchEmployees = async () => {
        try {
            const response = await axios.get('http://localhost:3001/employees');
            setEmployees(response.data);
        } catch (error) {
            console.error('Error fetching employee data:', error);
        }
    };

    const updateEmployee = (id, updatedEmployee) => {
        setEmployees(prev => prev.map(emp => emp.id === id ? updatedEmployee : emp));
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    return (
        <div>
            <h1>Employee List</h1>
            <AddEmployee fetchEmployees={fetchEmployees} />
            {employees.map(employee => (
                <PersonCard key={employee.id} employee={employee} updateEmployee={updateEmployee} />
            ))}
        </div>
    );
};

export default App;