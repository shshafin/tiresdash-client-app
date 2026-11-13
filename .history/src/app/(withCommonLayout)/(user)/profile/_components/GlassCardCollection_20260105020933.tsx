import { getBrands } from "@/src/services/brands";
import { getTires } from "@/src/services/Tires";
import { getWheels } from "@/src/services/wheels";
import { getAllDeals } from "@/src/services/Deals";
import { Car, HeartHandshake, LoaderPinwheel, Signature } from "lucide-react";
import { Suspense } from "react";
import GlassCardSkeleton from "../../../(admin)/admin/_components/GlassCardsCollectionSkeleton";
import GlassCard from "../../../(admin)/admin/_components/GlassCard";
import { DataError } from "../../../(admin)/admin/_components/DataFetchingStates";

export default async function GlassCardsCollectionUser() {
  try {
    // 🏎️ parallel fetching for user stats
    const stats = [
      {
        title: "Tires Available",
        promise: getTires({}),
        icon: <Car />,
        accent: "indigo",
      },
      {
        title: "Wheels Available",
        promise: getWheels(undefined),
        icon: <LoaderPinwheel />,
        accent: "blue",
      },
      {
        title: "Active Deals",
        promise: getAllDeals(),
        icon: <HeartHandshake />,
        accent: "rose",
      },
      {
        title: "Tire Brands",
        promise: getBrands({}),
        icon: <Signature />,
        accent: "cyan",
      },
    ];

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, index) => (
          <Suspense
            key={index}
            fallback={<GlassCardSkeleton />}>
            <GlassCard
              title={stat.title}
              dataFetchingPromise={stat.promise}
              icon={stat.icon}
              accent={stat.accent}
            />
          </Suspense>
        ))}
      </div>
    );
  } catch (error) {
    return <DataError />;
  }
}
