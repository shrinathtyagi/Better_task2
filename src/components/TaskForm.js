import React, { useState } from 'react';

const TaskForm = ({ onTaskCreated }) => {
    const [title, setTitle] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return; 


        const newTask = { id: Date.now(), title: title }; 

        onTaskCreated(newTask); 
        setTitle(''); 
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Add a new task..."
            />
            <button type="submit">Add Task</button>
        </form>
    );
};

export default TaskForm;