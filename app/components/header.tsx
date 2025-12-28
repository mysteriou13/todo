"use client";

import { AiOutlineMenu } from "react-icons/ai";
import { useContext } from "react";
import { TodoContext } from "../Context/Context";
import { useState } from "react";
import Button from "./button";

function Header() {
  const context = useContext(TodoContext);
  if (!context) return null;

  const { showInput, tabtask, setTabtask } = context;

  const [taskName, setTaskName] = useState("");

  return (
    <div className="p-4 flex h-20 items-center gap-2 justify-between bg-(--purplecolor) text-white">

      {showInput ? (
        <>
            <input placeholder="something..." className="flex-1 h-full rounded-sm px-4 py-1.5 bg-white text-black outline-0 border-0" name="task" type="text" />
            <Button text={"Add"} className="shadow-md"  />
        </>
      ): (
        <>
          <AiOutlineMenu size={30} className="cursor-pointer" />
          <p className="text-2xl">Website Todo</p>
        </>
      )}

    </div>
  );
}

export default Header;
