import { getTourBySlug } from "@/lib/api";
import TourDetailClient from "./TourDetailClient";

export default async function TourDetailPage({ params }) {
  const slug = params.slug; // just access it directly
  const tour = await getTourBySlug(slug);

  if (!tour)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 text-xl">
        ⚠️ Tour not found
      </div>
    );

  return <TourDetailClient tour={tour} />;
}
