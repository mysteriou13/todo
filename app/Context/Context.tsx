"use client";

import { createContext } from "react";

export type TodoContextType = {
  showInput: boolean;
  setShowInput: React.Dispatch<React.SetStateAction<boolean>>;
};

export const TodoContext = createContext<TodoContextType | null>(null);
