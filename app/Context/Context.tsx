"use client";

import { createContext } from "react";

export type Task = {
  id:number,
  name: string;
};

export type TodoContextType = {
  showInput: boolean;
  setShowInput: React.Dispatch<React.SetStateAction<boolean>>;
  
  tabtask: Task[]; // array of Task objects
  setTabtask: React.Dispatch<React.SetStateAction<Task[]>>;

};

export const TodoContext = createContext<TodoContextType | null>(null);
