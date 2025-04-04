import React from "react";
import { cn } from "@/lib/utils";

interface ActionButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  children,
  className,
  onClick,
}) => {
  return (
    <button
      className={cn(
        "bg-[#04825C] px-4 py-[9px] rounded-[10px] text-[#F7F7F7] font-extrabold text-base w-full",
        className,
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
