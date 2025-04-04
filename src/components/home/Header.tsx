import React from "react";

interface HeaderProps {
  location?: string;
}

export const Header: React.FC<HeaderProps> = ({
  location = "Your Location",
}) => {
  return (
    <header className="w-full text-xl text-[#F7F7F7] z-10 mt-[-41px]">
      <div className="w-full">
        <div className="bg-[#04825C] w-full font-black whitespace-nowrap px-3 py-[13px]">
          CelerCart
        </div>
        <div className="bg-[#04825C] flex w-full flex-col font-medium justify-center px-3 py-[13px]">
          <div className="flex min-h-6 items-center gap-px">
            <img
              src="https://cdn.builder.io/api/v1/image/assets/TEMP/49b7c252270735e722a6c1edcbd3a50f5651159d?placeholderIfAbsent=true"
              className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto"
              alt="Location icon"
            />
            <div className="self-stretch my-auto">{location}</div>
          </div>
        </div>
      </div>
    </header>
  );
};
