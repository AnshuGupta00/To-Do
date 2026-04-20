import { useState } from 'react'
import './App.css'
import Darkmode from './Darkmode';

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [Store,setstore] = useState([]);


  const addTask = () => {
    if (task.trim() === "") return;
    setTasks(prev => [...prev, task]);
    setTask(""); 
  };
  
  const deletTask = (indexToDelet) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelet));
    console.log(tasks);
  }

  const store=()=>{

  }
  return (
    <div className="
      min-h-screen 
      flex flex-col 
      items-center 
      justify-center 
      gap-4 sm:gap-6 
      bg-white dark:bg-emerald-500
      text-black dark:text-white
      transition-colors duration-1000
      px-4 sm:px-6 lg:px-8
      py-8
    ">

      {/* Heading */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center">
        Make your own preference.
      </h1>

      {/* Input + Button */}
      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">

        <input
          className="
            border-2 border-gray-300
            bg-white dark:bg-gray-800
            text-black dark:text-white
            px-4 py-2
            text-center
            outline-none
            rounded
            w-full sm:flex-1
            text-sm sm:text-base
          "
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter your list"
        />

        <div className="flex gap-3 justify-center">
          <button
            onClick={addTask}
            className="
              relative overflow-hidden z-10
              bg-black dark:bg-white
              text-white dark:text-black
              font-bold cursor-pointer
              rounded-[0.625em]
              transition-colors duration-500
              w-[5.5em] h-[2.2em]
              text-sm sm:text-base"
          >
            Add
          </button>

          <Darkmode/>
        </div>
      </div>

      {/* Task List */}
      <ul className="mt-4 w-full max-w-md px-4 sm:px-0">
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center text-sm sm:text-base">No tasks yet...</p>
        ) : (
          tasks.map((t, index) => (
            <li
              key={index}
              className="
                flex justify-between items-center 
                bg-gray-200 dark:bg-gray-700 
                px-3 sm:px-4 
                py-2 sm:py-3
                rounded 
                mt-2
                text-sm sm:text-base
              "
            >
              <span className="flex-1 pr-2 text-left">
                {t}
              </span>

              <button
                onClick={() => deletTask(index)}
                className="
                  ml-2
                  text-red-500
                  font-bold
                  hover:scale-125
                  transition-transform
                  flex-shrink-0;
                  text-lg sm:text-xl
                "
              >
                ❌
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;