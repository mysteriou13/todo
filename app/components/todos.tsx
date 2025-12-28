import { IoMdAdd, IoMdClose } from "react-icons/io";
import { useContext } from "react";
import { TodoContext } from "../Context/Context";
import Button from "./button";
import React from "react";
function Todos() {
  const context = useContext(TodoContext);
  if (!context) return null;

  const { showInput, setShowInput, tabtask } = context;

  /*display or hidden input add  task*/

  function displayInputTash() {
    if (showInput == true) {
      setShowInput(false);
    } else {
      setShowInput(true);
    }
  }

  return (
    <div className="relative bg-white min-h-100 p-4 flex justify-center items-center">
     {tabtask.map((task) => (
  <React.Fragment key={task.id}>
    {task.name}
    <br />
  </React.Fragment>
))}


      <div className="w-full flex items-center justify-center absolute -bottom-5 left-0">
        <Button
          text={
            showInput ? (
              <>
                <IoMdClose /> Hide
              </>
            ) : (
              <>
                <IoMdAdd size={24} /> New Task
              </>
            )
          }
          onClick={displayInputTash}
          className="rounded-full"
        />
      </div>

      {tabtask.length == -1 && <p>No todos, add some</p>}
    </div>
  );
}

export default Todos;
