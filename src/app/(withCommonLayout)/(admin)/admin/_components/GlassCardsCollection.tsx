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
} from "lucide-react";
import { Suspense } from "react";
import GlassCard from "./GlassCard";
import GlassCardSkeleton from "./GlassCardsCollectionSkeleton";
import { DataError } from "./DataFetchingStates";

export default async function GlassCardsCollection() {
  const stats = [
    {
      title: "Total Users",
      promise: getUsers(),
      icon: <Users size={20} />,
      accent: "orange",
    },
    {
      title: "Categories",
      promise: getCategories(undefined),
      icon: <Layers3 size={20} />,
      accent: "blue",
    },
    {
      title: "Car Makes",
      promise: getMakes({}),
      icon: <Car size={20} />,
      accent: "rose",
    },
    {
      title: "Drive Types",
      promise: getDrivingTypes(),
      icon: <BarChart3 size={20} />,
      accent: "emerald",
    },
    {
      title: "Model Years",
      promise: getYears({}),
      icon: <Calendar size={20} />,
      accent: "amber",
    },
    {
      title: "Trims",
      promise: getTrims({}),
      icon: <Scissors size={20} />,
      accent: "cyan",
    },
    {
      title: "Models",
      promise: getModels({}),
      icon: <Boxes size={20} />,
      accent: "indigo",
    },
    {
      title: "Tire Brands",
      promise: getBrands({}),
      icon: <Signature size={20} />,
      accent: "red",
    },
  ];

  try {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {stats.map((stat: any, index: any): any => (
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
