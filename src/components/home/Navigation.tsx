import React from "react";

export const Navigation: React.FC = () => {
  return (
    <nav className="flex items-center gap-2 mt-2.5">
      <img
        src="https://cdn.builder.io/api/v1/image/assets/TEMP/158935e449428bba4ed7e38aa993aaa1fed2d6e9?placeholderIfAbsent=true"
        className="aspect-[1.04] object-contain w-[27px] self-stretch shrink-0 my-auto"
        alt="Navigation icon 1"
      />
      <img
        src="https://cdn.builder.io/api/v1/image/assets/TEMP/16993e0c98bcfed25d1081a24a055a3d4d2774f5?placeholderIfAbsent=true"
        className="aspect-[1] object-contain w-[25px] fill-[#F7F7F7] self-stretch shrink-0 my-auto"
        alt="Navigation icon 2"
      />
      <img
        src="https://cdn.builder.io/api/v1/image/assets/TEMP/bc538ae774d0f4fe27ccf690bd69dd04f3742d05?placeholderIfAbsent=true"
        className="aspect-[1] object-contain w-[30px] self-stretch shrink-0 my-auto"
        alt="Navigation icon 3"
      />
    </nav>
  );
};
