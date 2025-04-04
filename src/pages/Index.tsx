import React from "react";
import { StatusBar } from "@/components/home/StatusBar";
import { Navigation } from "@/components/home/Navigation";
import { Header } from "@/components/home/Header";
import { SearchBar } from "@/components/home/SearchBar";
import { ActionButtons } from "@/components/home/ActionButtons";
import { SpecialsSection } from "@/components/home/SpecialsSection";
import { AnnouncementsSection } from "@/components/home/AnnouncementsSection";

const Index: React.FC = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-[#F7F7F7] flex max-w-[375px] flex-col overflow-hidden items-stretch pb-16">
        {/* Status Bar */}
        <StatusBar />

        {/* Navigation */}
        <Navigation />

        {/* Divider */}
        <div className="border bg-[#F7F7F7] min-h-px w-full border-[rgba(247,247,247,1)] border-solid" />

        {/* Header with Location */}
        <Header />

        {/* Divider */}
        <div className="border bg-[#F7F7F7] z-10 min-h-px w-full -mt-12 border-[rgba(247,247,247,1)] border-solid" />

        {/* Search Bar */}
        <SearchBar />

        {/* Main Content */}
        <main className="self-center w-full max-w-[345px] mt-[38px]">
          {/* Action Buttons */}
          <ActionButtons />

          {/* Specials Section */}
          <SpecialsSection />

          {/* Announcements Section */}
          <AnnouncementsSection />
        </main>
      </div>
    </div>
  );
};

export default Index;
