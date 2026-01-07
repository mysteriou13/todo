"use client";

import { useState } from "react";
import { TodoContext } from "./Context";
import type { Tasktype } from "./Context";

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [showInput, setShowInput] = useState<boolean>(false);
  const [tabtask, setTabtask] = useState<Tasktype[]>([]);
  const [textbutton, setTextbutton] = useState<string>("");
  const [taskName, setTaskName] = useState<string>("");
  const [idtaskclick, setIdtaskclick] = useState<number>(0);
  return (
    <TodoContext.Provider
      value={{
        showInput,
        setShowInput,
        tabtask,
        setTabtask,
        textbutton,
        setTextbutton,
        taskName,
        setTaskName,
        idtaskclick,
        setIdtaskclick,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}
