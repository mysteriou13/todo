"use client";

import { useState } from "react";
import { TodoContext } from "./Context";
import type { Task } from "./Context";

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [showInput, setShowInput] = useState<boolean>(false);
  const [tabtask, setTabtask] = useState<Task[]>([]);

  return (
    <TodoContext.Provider
      value={{ showInput, setShowInput, tabtask, setTabtask }}
    >
      {children}
    </TodoContext.Provider>
  );
}
