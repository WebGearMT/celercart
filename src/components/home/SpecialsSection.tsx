import React from "react";

export const SpecialsSection: React.FC = () => {
  const handleSeeAllClick = () => {
    console.log("See All Specials clicked");
  };

  const handleShopNowClick = () => {
    console.log("Shop Now clicked");
  };

  return (
    <section className="flex flex-col items-center mt-[34px]">
      <div className="flex flex-col items-center">
        <h2 className="text-black text-xl font-bold">SPECIALS</h2>
        <button
          className="text-[#04825C] text-xs font-medium underline decoration-solid decoration-auto underline-offset-auto"
          onClick={handleSeeAllClick}
        >
          See All Specials
        </button>
      </div>
      <div className="w-full mt-1.5">
        <div className="relative flex w-full gap-2.5">
          <img
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/a2980398a1189cc56730fcd88338b67372cfb7ac?placeholderIfAbsent=true"
            className="aspect-[2.3] object-contain w-[345px] self-stretch z-0 min-w-60 my-auto"
            alt="Specials background"
          />
          <img
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/dbc2ca7b4f06a599e28b521731deebfe8c1c722a?placeholderIfAbsent=true"
            className="aspect-[1.97] object-contain w-[280px] absolute z-0 min-w-60 h-[142px] right-0 top-0"
            alt="Fruit image"
          />
          <img
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/77a269b88c0585c72aeb242c42f91e516019dbeb?placeholderIfAbsent=true"
            className="aspect-[3.62] object-contain w-[29px] absolute z-0 shrink-0 -translate-x-2/4 translate-y-[0%] h-2 left-2/4 bottom-3.5"
            alt="Carousel indicator"
          />
          <div className="absolute z-0 text-xl text-[#04825C] font-medium left-3 top-[18px]">
            <div>20% Off</div>
            <div className="mt-1.5">
              Fresh
              <br />
              Fruit
            </div>
          </div>
          <button
            className="text-[rgba(50,50,50,1)] text-sm font-normal underline absolute z-0 w-[69px] h-[17px] left-3 bottom-[19px]"
            onClick={handleShopNowClick}
          >
            Shop Now
          </button>
        </div>
      </div>
    </section>
  );
};
