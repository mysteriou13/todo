import Image from "next/image";
import Header from "./components/header";
import Todos from "./components/todos";

export default function Home() {
  return (
    <div className="h-screen p-10 bg-[#E3E9FF]">
      <div>
        <Header />
        <Todos />
      </div>
    </div>
    );
}

// button - #AE7EEA
