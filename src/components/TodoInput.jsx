import React, { useState } from "react";

const TodoInput = ({addTask}) => {

    const [task,setTask]=useState("");

    const handleAddTask =() =>{
        if(task.trim()==="") return;
        addTask(task);
        setTask("")
    }
    
  return (
    <div className="border p-2 flex flex-col gap-2 w-full">
      <h2>Add New Task</h2>
     <input
  className="border p-4 w-fit rounded"
  type="text"
  value={task}
  placeholder="Enter your task..."
  onChange={(e) => {
    setTask(e.target.value);
  }}
/>
      <button
      onClick={handleAddTask}
       className="border w-fit active:scale-95
        transition duration-200 ease-in-out
       bg-white text-black font-semibold rounded py-1 px-2">
        Add Task
      </button>
    </div>
  );
};

export default TodoInput;
