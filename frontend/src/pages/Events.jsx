import UpcomingEvents from "../sections/UpcomingEvents";
import { useState } from "react";
import SearchSection from "../sections/SerachSections";

export default function Events() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  return (
    <>
      {/* All event cards */}
      <SearchSection
        search={search}
        setSearch={setSearch}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <UpcomingEvents search={search} selectedCategory={selectedCategory} />
    </>
  );
}
