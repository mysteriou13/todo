
import Header from "./components/header";
import Todos from "./components/todos";

export default function Home() {
  return (
    <div className="flex md:items-center md:justify-center h-screen p-4 md:p-10 bg-[#E3E9FF]">
      <div className="flex flex-col gap-10 w-full md:w-125 2xl:w-150">
        <Header />
        <Todos />
      </div>
    </div>
    );
}
