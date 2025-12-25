import { AiOutlineMenu } from "react-icons/ai";

function Header() {
  return (
    <div className="p-4 flex items-center justify-between  bg-(--purplecolor)  text-white shadow-xl/5">
      <AiOutlineMenu size={30} />
        <p className="text-2xl">Website Todo</p>
    </div>
  );
}

export default Header;
