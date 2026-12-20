import HeroSection from "../sections/HeroSection";
import SearchSection from "../sections/SerachSections";
import UpcomingEvents from "../sections/UpcomingEvents";
import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  return (
    <>
      <HeroSection />
      <SearchSection
        search={search}
        setSearch={setSearch}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <UpcomingEvents search={search} selectedCategory={selectedCategory} />
      {/* Search Section */}
      {/* Upcoming Events */}
      {/* Categories Section */}
    </>
  );
}
