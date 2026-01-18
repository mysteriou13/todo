"use client";

import { AiOutlineMenu } from "react-icons/ai";
import { useContext, useEffect } from "react";
import { TodoContext, Tasktype } from "../Context/Context";

import Button from "./button";

function Header() {
  const context = useContext(TodoContext);
  if (!context) return null;

  const {
    showInput,
    setTabtask,
    idtaskclick,
    textbutton,
    setTextbutton,
    taskName,
    setTaskName,
  } = context;

  useEffect(() => {
    setTextbutton("add");
  }, []);

  /*add new task in todo liste*/
  function addTask() {
    if (!taskName.trim()) return;

    const newTask: Tasktype = {
      id: Date.now(),
      name: taskName,
    };

    setTabtask((prev) => [...prev, newTask]);
  }
  /*update task*/
  function editionTask() {
    setTabtask((prevTasks) =>
      prevTasks.map((task) =>
        task.id === idtaskclick ? { ...task, name: taskName } : task,
      ),
    );
  }

  /*button task*/
  function buttontask() {
    switch (textbutton) {
      case "add":
        addTask();
        setTaskName("");
        break;

      case "save":
        editionTask();

        break;
      case "edit":
        // Switch to "save" mode so the user can confirm editing
        if (!taskName.trim()) return;

        editionTask();
        break;

      default:
        break;
    }
  }

  /*udapte task and display  update in real time*/
  function handleTaskName(value: string) {
    setTaskName(value);

    switch (textbutton) {
      case "edit":
        setTextbutton("save");
        break;
    }
  }

  /*add  task with key enter*/
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleTaskName(e.currentTarget.value);
      if (textbutton == "add" || textbutton == "save") {
        addTask();
      }
    }
  }

  /*cancel edit task*/
  function cancelEditTask() {
    setTextbutton("add");
    setTaskName("");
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
            onChange={(e) => handleTaskName(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e)}
            className="flex-1 h-full rounded-sm px-4 py-1.5 bg-white text-black outline-0 border-0"
          />
          <Button
            text={textbutton}
            className="shadow-md"
            onClick={buttontask}
          />

          {textbutton == "save" && (
            <Button
              text={"cancel"}
              className="shadow-md"
              onClick={cancelEditTask}
            />
          )}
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
