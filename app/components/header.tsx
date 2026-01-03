"use client";

import { AiOutlineMenu } from "react-icons/ai";
import { useContext, useState } from "react";
import { TodoContext, Tasktype } from "../Context/Context";
import Button from "./button";

function Header() {
  const context = useContext(TodoContext);
  if (!context) return null;

  const { showInput, setTabtask } = context;

  const [taskName, setTaskName] = useState("");

  function addTask() {
  
    const newTask: Tasktype = {
      id: Date.now(),
      name: taskName,
    };

    setTabtask(prev => [...prev, newTask]);
    setTaskName(""); // vide l'input
  }

  return (
    <div className="p-4 flex h-20 items-center gap-2 justify-between bg-(--purplecolor) text-white">
      {showInput ? (
        <>
          <input
            type="text"
            name="task"
            placeholder="something..."
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            className="flex-1 h-full rounded-sm px-4 py-1.5 bg-white text-black outline-0 border-0"
          />
          <Button text={"Add"} className="shadow-md" onClick={addTask} />
        </>
      ) : (
        <>
          <AiOutlineMenu size={30} className="cursor-pointer" />
          <p className="text-2xl">Website Todo</p>
        </>
      )}
    </div>
  );
}

export default Header;
