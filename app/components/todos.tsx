import { IoMdAdd, IoMdClose } from "react-icons/io";
import { useContext } from "react";
import { TodoContext } from "../Context/Context";
import { Tasktype } from "../Context/Context";
import Task from "./task";
import Button from "./button";
function Todos() {
  const context = useContext(TodoContext);
  if (!context) return null;

  const { showInput, setShowInput, tabtask, setTextbutton, setTabtask } =
    context;
  const NOTASK = tabtask.length === 0;

  /*display or hidden input add  task*/
  function displayInputTash() {
    if (showInput == true) {
      setShowInput(false);
    } else {
      setShowInput(true);
    }
  }

  function emptyalltask() {
    setTabtask([]);
    setTextbutton("add");
  }

  return (
    <>
      <div className="flex justify-evenly">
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

        {tabtask.length >= 1 && (
          <Button
            className="rounded-full"
            text={"delette all task"}
            onClick={emptyalltask}
          />
        )}
      </div>

      <div
        className={`relative bg-white h-[50vh] p-4 flex flex-col items-center overflow-y-auto ${NOTASK && "justify-center"
          }`}
      >
        {/* liste of o task*/}
        {NOTASK && (
          <>
            <p>There's no task. Add some!</p>
          </>
        )}
        {tabtask.map((task) => (
          <Task key={task.id} task={task} />
        ))}

        <div className="w-full flex items-center justify-center absolute -bottom-5 left-0">
          <></>
        </div>
      </div>
    </>
  );
}

export default Todos;
