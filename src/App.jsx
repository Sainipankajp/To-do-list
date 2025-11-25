import React, { useState } from 'react'
import { Trash2, Plus } from "lucide-react";

const App = () => {

  const [task , setTask] = useState("");
  const [todos , setTodos] = useState([]);

  const addtask = () => {
    if(task.trim() === "") return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        completed: false
      }
    ]);

    setTask("");
  }

  const notedelete = (id) => {
    const filteredTodos = todos.filter((item) => item.id !== id);
    setTodos(filteredTodos);
  }

  return (
    <div  className='bg-gradient-to-r p-4 text-center h-screen from-yellow-300 to-yellow-700'>
      <h1 className='font-bold text-6xl text-center mt-4 text-white'>To Do List</h1>

      <div className='relative mb-4'>
        <input
          type="text"
          placeholder='enter your task'
          className='py-2 px-2 border-2 w-full mt-9 rounded-lg'
          value={task}
          onChange={(e)=> setTask(e.target.value)}
        />

        <button
          onClick={addtask}
          className="bg-blue-500 absolute right-3 rounded-lg mt-11 text-white px-1 py-1 hover:bg-blue-600"
        >
          <Plus strokeWidth={2.75} />
        </button>
      </div>

      <ul>
        {todos.map((item) => (
          <li key={item.id} className='flex justify-between bg-white border-2 rounded-lg p-2 mt-2 rounded'>
            {item.text}

            <button
              onClick={() => notedelete(item.id)}
              className='text-red-600'
            >
              <Trash2 />
            </button>
          </li>
        ))}
      </ul>
    </div>  
  )
}

export default App;
