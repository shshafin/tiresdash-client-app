import { getBrands } from "@/src/services/brands";
import { getCategories } from "@/src/services/Categories";
import { getDrivingTypes } from "@/src/services/DrivingTypes";
import { getMakes } from "@/src/services/Makes";
import { getModels } from "@/src/services/Models";
import { getTrims } from "@/src/services/Trims";
import { getUsers } from "@/src/services/Users";
import { getYears } from "@/src/services/Years";
import {
  BarChart3,
  Boxes,
  Calendar,
  Car,
  Layers3,
  Scissors,
  Signature,
  Users,
  Zap,
} from "lucide-react";
import { Suspense } from "react";
import { DataError } from "./DataFetchingStates";
import GlassCard from "./GlassCard";
import GlassCardSkeleton from "./GlassCardsCollectionSkeleton";

export default async function GlassCardsCollection() {
  try {
    // 🏎️ Parallel Data Fetching
    const [
      categories,
      makes,
      drivingTypes,
      years,
      trims,
      users,
      brands,
      models,
    ] = await Promise.all([
      getCategories(undefined),
      getMakes({}),
      getDrivingTypes(),
      getYears({}),
      getTrims({}),
      getUsers(),
      getBrands({}),
      getModels({}),
    ]);

    // কার্ড কনফিগারেশন - যা দেখতে অনেক বেশি প্রফেশনাল
    const stats = [
      {
        title: "Total Users",
        promise: getUsers(),
        icon: <Users />,
        color: "from-orange-600 to-rose-600",
      },
      {
        title: "Categories",
        promise: getCategories(undefined),
        icon: <Layers3 />,
        color: "from-blue-600 to-indigo-700",
      },
      {
        title: "Vehicle Makes",
        promise: getMakes({}),
        icon: <Car />,
        color: "from-emerald-600 to-teal-700",
      },
      {
        title: "Drive Types",
        promise: getDrivingTypes(),
        icon: <BarChart3 />,
        color: "from-slate-700 to-slate-900",
      },
      {
        title: "Model Years",
        promise: getYears({}),
        icon: <Calendar />,
        color: "from-amber-500 to-orange-600",
      },
      {
        title: "Vehicle Trims",
        promise: getTrims({}),
        icon: <Scissors />,
        color: "from-zinc-700 to-zinc-900",
      },
      {
        title: "Car Models",
        promise: getModels({}),
        icon: <Boxes />,
        color: "from-rose-600 to-red-800",
      },
      {
        title: "Tire Brands",
        promise: getBrands({}),
        icon: <Signature />,
        color: "from-sky-600 to-blue-700",
      },
    ];

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, index) => (
          <Suspense
            key={index}
            fallback={<GlassCardSkeleton />}>
            <GlassCard
              title={stat.title}
              dataFetchingPromise={stat.promise}
              icon={stat.icon}
              color={stat.color}
            />
          </Suspense>
        ))}
      </div>
    );
  } catch (error) {
    return <DataError />;
  }
}
