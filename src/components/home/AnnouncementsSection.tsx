import React from "react";

export const AnnouncementsSection: React.FC = () => {
  const handleLearnMoreClick = () => {
    console.log("Learn More clicked");
  };

  return (
    <section className="flex flex-col items-center mt-9">
      <h2 className="text-black text-xl font-bold">ANOUNCEMENTS</h2>
      <div className="w-full mt-3">
        <div className="bg-[rgba(214,210,224,1)] flex items-start gap-5 text-[#04825C] justify-between pl-[13px] pr-[69px] py-[3px]">
          <div className="my-auto">
            <div className="text-sm font-medium">
              NEW FEATURE! BEHOLD THE SHOPPING LIST!
            </div>
            <div className="text-xs font-normal mt-[7px]">
              Do your Shopping in <br />
              just a few Clicks.
            </div>
          </div>
          <img
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/2a299d03286aaa91ac4a9e2dac06554bd6859283?placeholderIfAbsent=true"
            className="aspect-[0.57] object-contain w-[81px] shrink-0"
            alt="Shopping list illustration"
          />
        </div>
        <div className="bg-[rgba(235,237,236,1)] flex flex-col text-xs text-[rgba(50,50,50,1)] font-normal underline pl-[13px] pr-[69px] py-2.5">
          <button className="text-left" onClick={handleLearnMoreClick}>
            Learn More
          </button>
          <img
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/d4f08a6f4859bb3f5b27f106d170de569c52dd86?placeholderIfAbsent=true"
            className="aspect-[3.62] object-contain w-[29px] self-center mt-1.5"
            alt="Carousel indicator"
          />
        </div>
      </div>
    </section>
  );
};
