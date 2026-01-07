"use client";

import { createContext } from "react";

export type Tasktype = {
  id: number;
  name: string;
};

export type TodoContextType = {
  showInput: boolean;
  setShowInput: React.Dispatch<React.SetStateAction<boolean>>;

  tabtask: Tasktype[]; // array of Task objects
  setTabtask: React.Dispatch<React.SetStateAction<Tasktype[]>>;

  textbutton: string;
  setTextbutton: React.Dispatch<React.SetStateAction<string>>;

  taskName: string;
  setTaskName: React.Dispatch<React.SetStateAction<string>>;

  idtaskclick: number;
  setIdtaskclick: React.Dispatch<React.SetStateAction<number>>;
};

export const TodoContext = createContext<TodoContextType | null>(null);
