import React, { useState } from 'react';
import axios from 'axios';

const AddEmployee = ({ fetchEmployees }) => {
    const [name, setName] = useState('');
    const [position, setPosition] = useState('');
    const [email, setEmail] = useState(''); // Added email state

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newEmployee = { name, position, email }; // Include email

        try {
            await axios.post('http://localhost:3001/employees', newEmployee);
            fetchEmployees(); // Re-fetch employees after adding a new one
            setName('');
            setPosition('');
            setEmail(''); // Reset email
        } catch (error) {
            console.error('Error adding employee:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />
            <input
                type="text"
                placeholder="Position"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                required
            />
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <button type="submit">Add Employee</button>
        </form>
    );
};

export default AddEmployee;