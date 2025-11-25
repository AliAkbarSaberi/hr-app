import React, { useState } from 'react';
import axios from 'axios';

const PersonCard = ({ employee, updateEmployee }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editedEmployee, setEditedEmployee] = useState(employee);
    const [savedMessage, setSavedMessage] = useState('');

    const handleEdit = () => {
        setIsEditing(true);
        setEditedEmployee(employee); // Reset to original on edit start
    };

    const handleSave = async () => {
        try {
            const updatedFields = {
                salary: editedEmployee.salary,
                location: editedEmployee.location,
                department: editedEmployee.department,
                skills: editedEmployee.skills,
            };
            const response = await axios.patch(`http://localhost:3001/employees/${employee.id}`, updatedFields);
            updateEmployee(employee.id, response.data); // Update local state
            setIsEditing(false);
            setSavedMessage('Changes saved!');
            setTimeout(() => setSavedMessage(''), 2000); // Clear message after 2 seconds
        } catch (error) {
            console.error('Error updating employee:', error);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        setEditedEmployee(employee); // Reset to original
    };

    const handleChange = (field, value) => {
        if (field === 'skills') {
            setEditedEmployee({ ...editedEmployee, skills: value.split(',').map(s => s.trim()) });
        } else {
            setEditedEmployee({ ...editedEmployee, [field]: value });
        }
    };

    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0', backgroundColor: savedMessage ? '#e8f5e8' : 'white' }}>
            {savedMessage && <p style={{ color: 'green' }}>{savedMessage}</p>}
            {!isEditing ? (
                <>
                    <p><strong>Name:</strong> {employee.name}</p>
                    <p><strong>Position:</strong> {employee.position}</p>
                    <p><strong>Email:</strong> {employee.email}</p>
                    <p><strong>Salary:</strong> {employee.salary}</p>
                    <p><strong>Location:</strong> {employee.location}</p>
                    <p><strong>Department:</strong> {employee.department}</p>
                    <p><strong>Skills:</strong> {employee.skills?.join(', ')}</p>
                    <button onClick={handleEdit}>Edit</button>
                </>
            ) : (
                <>
                    <p><strong>Name:</strong> {employee.name} (read-only)</p>
                    <p><strong>Position:</strong> {employee.position} (read-only)</p>
                    <p><strong>Email:</strong> {employee.email} (read-only)</p>
                    <label>Salary: <input type="number" value={editedEmployee.salary} onChange={(e) => handleChange('salary', e.target.value)} /></label><br />
                    <label>Location: <input type="text" value={editedEmployee.location} onChange={(e) => handleChange('location', e.target.value)} /></label><br />
                    <label>Department: <input type="text" value={editedEmployee.department} onChange={(e) => handleChange('department', e.target.value)} /></label><br />
                    <label>Skills (comma-separated): <input type="text" value={editedEmployee.skills?.join(', ')} onChange={(e) => handleChange('skills', e.target.value)} /></label><br />
                    <button onClick={handleSave}>Save</button>
                    <button onClick={handleCancel}>Cancel</button>
                </>
            )}
        </div>
    );
};

export default PersonCard;