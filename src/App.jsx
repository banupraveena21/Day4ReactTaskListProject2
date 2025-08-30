import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TaskList from './TaskList';
import './index.css'

function App() {
   const tasks = [
    'Learn React',
    'Build a Todo App',
    'Master Tailwind CSS',
    'Understand State Management',
    'Publish Your First App'
  ];

  return (
    <>
     <div className="flex justify-center items-center h-screen bg-gray-200">
      <TaskList tasks={tasks} />
    </div> 
    </>
  )
}

export default App
