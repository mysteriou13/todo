
import { IoMdAdd } from "react-icons/io";

function Todos() {

  return (
    <div className="relative bg-white min-h-100 p-4 flex justify-center items-center">
     
     <div className="w-full flex items-center justify-center absolute -bottom-5 left-0">
        <button className="bg-(--purplecolor) text-white rounded-full px-4 py-2 flex items-center justify-center text-xl cursor-pointer">
          <IoMdAdd size={24} /> New Task
        </button>
     </div>
     

      <p>No todos, add some</p>
    </div>
  );
}

export default Todos;
