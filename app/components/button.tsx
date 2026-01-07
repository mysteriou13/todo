import { ReactNode } from "react";

type Props = {
  text: ReactNode;
  onClick?: () => void;
  className?: string;
  //type: "primary" | "secondary"
};

function Button({ text, onClick, className }: Props) {
  return (
    <button
      onClick={onClick}
      className={`bg-(--purplecolor) text-white px-4 py-2 flex items-center justify-center text-xl cursor-pointer ${className}`}
    >
      {text}
    </button>
  );
}

export default Button;
