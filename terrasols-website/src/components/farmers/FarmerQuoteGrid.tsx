import { User } from "lucide-react";
import { farmerStories } from "@/lib/farmer-stories";

export default function FarmerQuoteGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {farmerStories.map((story) => (
        <div
          key={story.slug}
          className="flex flex-col rounded-xl border border-border-subtle bg-white p-5 text-center"
        >
          <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-primary/12 text-green-primary">
            <User className="h-5 w-5" />
          </span>
          <p className="mt-3 font-display text-sm font-semibold text-text-dark">{story.name}</p>
          <p className="text-[11px] text-text-muted">
            {story.village}, {story.district} &middot; {story.cropType}
          </p>
          <p className="mt-3 text-sm italic text-text-mid">&ldquo;{story.quoteEnglish}&rdquo;</p>
        </div>
      ))}
    </div>
  );
}
