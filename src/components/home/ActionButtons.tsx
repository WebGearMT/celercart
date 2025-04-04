import React from "react";
import { ActionButton } from "@/components/ui/ActionButton";

export const ActionButtons: React.FC = () => {
  const handleDepartmentsClick = () => {
    console.log("Departments clicked");
  };

  const handleShoppingListsClick = () => {
    console.log("Shopping Lists clicked");
  };

  return (
    <div className="flex items-stretch gap-[29px] text-base text-[#F7F7F7] font-extrabold text-center">
      <div className="whitespace-nowrap flex-1">
        <ActionButton onClick={handleDepartmentsClick}>
          Departments
        </ActionButton>
      </div>
      <div className="flex-1">
        <div className="max-w-full w-[158px]">
          <ActionButton onClick={handleShoppingListsClick}>
            Shopping Lists
          </ActionButton>
        </div>
      </div>
    </div>
  );
};
