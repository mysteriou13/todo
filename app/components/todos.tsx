import { IoMdAdd, IoMdClose } from "react-icons/io";
import { useContext } from "react";
import { TodoContext } from "../Context/Context";
import { Task } from "../Context/Context";
import Button from "./button";
import { RiDeleteBin6Line } from "react-icons/ri";
function Todos() {
  const context = useContext(TodoContext);
  if (!context) return null;

  const { showInput, setShowInput, setTabtask, tabtask } = context;

  /*display or hidden input add  task*/
  function displayInputTash() {
    if (showInput == true) {
      setShowInput(false);
    } else {
      setShowInput(true);
    }
  }

  /*delete task in tabtask*/
  function deletetetask(id: Number) {
    let tabfilter: Task[] = tabtask.filter((task) => task.id !== id);
    setTabtask(tabfilter);
  }

  return (
    <div className="relative bg-white min-h-100 p-4 flex">
      <div>
        {/* liste of o task*/}
        {tabtask.map((task) => (
          <div key={task.id} className=" flex w-80  justify-around">
            <div> {task.name}</div>
            <div>
              <RiDeleteBin6Line
                className="cursor-pointer"
                onClick={() => deletetetask(task.id)}
              />
            </div>
          </div>
        ))}
      </div>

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
