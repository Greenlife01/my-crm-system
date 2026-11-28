"use client";

import FarmerStoryCard from "@/components/ui/FarmerStoryCard";
import { farmerStories } from "@/lib/farmer-stories";

export default function FarmerVideoGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {farmerStories.map((story) => (
        <FarmerStoryCard key={story.slug} story={story} />
      ))}
    </div>
  );
}
