"use client"
import Header from "./components/header";
import Todos from "./components/todos";
import { useState, createContext } from "react";
import { TodoContext } from "./Context/Context";



export default function Home() {

  const [showInput,setShowInput] =useState<boolean>(false)


  return (
 
 <div className="flex md:items-center md:justify-center h-screen p-4 md:p-10 bg-[#E3E9FF]">
      <div className="flex flex-col gap-10 w-full md:w-125 2xl:w-150">
      <TodoContext.Provider value={{ showInput, setShowInput }}>
        <Header />
        <Todos />
   </TodoContext.Provider>

      </div>
    </div>
    );
}
