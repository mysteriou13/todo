"use client";

import { AiOutlineMenu } from "react-icons/ai";
import { useContext } from "react";
import { TodoContext } from "../Context/Context";

function Header() {
  const context = useContext(TodoContext);
  if (!context) return null;

  const { showInput } = context;
 console.log(showInput);

  return (

    <div className="p-4 flex items-center justify-between bg-(--purplecolor) text-white">
      <AiOutlineMenu
        size={30}
        className="cursor-pointer"
      />



    { showInput && "textinput" }
  
      <p className="text-2xl">Website Todo</p>
    </div>
  );
}

export default Header;
