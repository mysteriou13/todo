import { IoMdAdd, IoMdClose } from "react-icons/io";
import { useContext } from "react";
import { TodoContext } from "../Context/Context";
import Button from "./button";
function Todos() {
  const context = useContext(TodoContext);
  if (!context) return null;

  const { showInput, setShowInput } = context;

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

      <p>No todos, add some</p>
    </div>
  );
}

export default Todos;
