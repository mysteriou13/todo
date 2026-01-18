import { RiDeleteBin6Line } from "react-icons/ri";
import { useContext } from "react";
import { Tasktype } from "../Context/Context";
import { TodoContext } from "../Context/Context";
import { FaRegCircle, FaRegCircleDot } from "react-icons/fa6";
import { MdModeEditOutline } from "react-icons/md";

export default function Task({ task }: { task: Tasktype }) {
  const context = useContext(TodoContext);
  if (!context) return null;

  const {
    setTabtask,
    tabtask,
    setIdtaskclick,
    setTextbutton,
    setTaskName,
  } = context;

  function deletetetask(id: Number) {
    let tabfilter: Tasktype[] = tabtask.filter((task) => task.id !== id);
    setTabtask(tabfilter);
    setTextbutton("add")
  }

  function editTask() {
    setIdtaskclick(task.id);

    setTaskName(task.name);
    setTextbutton("edit");
  }

  // <FaRegCircle />
  //
  return (
    <div className="group border flex items-center max-w-3/4  justify-between w-full p-2">
      <FaRegCircleDot />

      <p>{task.name}</p>
      <div className="min-w-10">
        <div className="hidden group-hover:flex items-center gap-2">
          <RiDeleteBin6Line
            className="cursor-pointer hover:text-(--purplecolor)"
            onClick={() => deletetetask(task.id)}
          />
          <MdModeEditOutline
            onClick={editTask}
            className="cursor-pointer hover:text-(--purplecolor)"
          />
        </div>
      </div>
    </div>
  );
}
