import React from 'react';

const TaskList = ({ tasks }) => {
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">Task List</h2>
      <ul className="list-disc pl-6">
        {tasks.map((task, index) => (
          <li key={index} className="text-lg text-gray-800 mb-2">
            {task}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
