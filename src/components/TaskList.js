import React, { useState, useEffect } from 'react';
import TaskForm from './TaskForm';

const TaskList = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTasks([
            { id: 1, title: "Learn Docker" },
            { id: 2, title: "Finish assignment" }
        ]);
        setLoading(false);
    }, []);

    const handleTaskCreated = (newTask) => {
        setTasks([...tasks, newTask]);
    };

    const handleDelete = async (taskId) => {
       
       setTasks(tasks.filter(task => task.id !== taskId));
    };


    if (loading) {
        return <div>Loading tasks...</div>;
    }

    return (
        <div>
            <h2>My Tasks</h2>
            <TaskForm onTaskCreated={handleTaskCreated} />
            <ul>
                {tasks.map(task => (
                    <li key={task.id}>
                        {task.title}
                        <button onClick={() => {/* TODO: Set as editing */}}>Edit</button>
                        <button onClick={() => handleDelete(task.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TaskList;