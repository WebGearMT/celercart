import React from "react";

interface StatusBarProps {
  time?: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({ time = "11:34" }) => {
  return (
    <div className="w-full text-xs text-white font-normal whitespace-nowrap">
      <div className="w-full">
        <div className="bg-black w-full px-6 py-2">{time}</div>
      </div>
    </div>
  );
};
