"use client";

import { useGetSingleWheel } from "@/src/hooks/wheel.hook";
import { DataError, DataLoading } from "../../_components/DataFetchingStates";
import Image from "next/image";
import { envConfig } from "@/src/config/envConfig";
import clsx from "clsx";
import { useState, useMemo } from "react";
import {
  Star,
  Shield,
  Truck,
  Zap,
  Clock,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  X,
  Settings,
  Gauge,
  Wrench,
  Disc,
  Layers,
  Box,
  ClipboardCheck,
  Ruler,
  Award,
} from "lucide-react";

export default function WheelDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const id = params.id;
  const { data: wheel, isLoading, isError } = useGetSingleWheel(id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);

  // Performance Optimization: Derived state calculations
  const priceStats = useMemo(() => {
    if (!wheel?.data) return null;
    const { price, discountPrice } = wheel.data;
    const savings = price && discountPrice ? price - discountPrice : 0;
    const percent =
      price && discountPrice ? Math.round((savings / price) * 100) : 0;
    return { savings, percent };
  }, [wheel]);

  if (isLoading) return <DataLoading />;
  if (isError) return <DataError />;
  if (!wheel || !wheel.data)
    return <div className="p-6 text-white">Wheel not found</div>;

  const w = wheel.data;

  return (
    <div className="min-h-screen bg-[#0a0c10] text-slate-200 pb-20">
      {/* 🏁 Premium Hero Header */}
      <div className="relative bg-gradient-to-b from-indigo-600/20 to-transparent pt-12 pb-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 mb-6 backdrop-blur-md">
            <Disc className="w-4 h-4 text-indigo-400 animate-spin-slow" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-300">
              Technical Component Profile
            </span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black italic uppercase tracking-tighter text-white mb-4">
            {w.name}
          </h1>
          <p className="text-lg text-slate-400 font-medium italic tracking-wide">
            {w.brand?.name} • {w.category?.name} • {w.vehicleType?.vehicleType}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* 📸 Visual Assets Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative bg-[#0f1115] border border-slate-800 rounded-[40px] p-6 shadow-2xl group overflow-hidden">
              <div className="aspect-square relative">
                <Image
                  src={`${envConfig.base_url}${w.images[currentImageIndex]}`}
                  alt={w.name}
                  fill
                  priority
                  className="object-contain transition-transform duration-700 group-hover:scale-110"
                />
                <button
                  onClick={() => setShowLightbox(true)}
                  className="absolute bottom-4 right-4 bg-white/10 hover:bg-indigo-600 backdrop-blur-md p-3 rounded-2xl text-white transition-all shadow-xl">
                  <ZoomIn size={20} />
                </button>
              </div>

              {w.images.length > 1 && (
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() =>
                      setCurrentImageIndex(
                        (i) => (i - 1 + w.images.length) % w.images.length
                      )
                    }
                    className="p-2 bg-black/50 rounded-full text-white">
                    <ChevronLeft />
                  </button>
                  <button
                    onClick={() =>
                      setCurrentImageIndex((i) => (i + 1) % w.images.length)
                    }
                    className="p-2 bg-black/50 rounded-full text-white">
                    <ChevronRight />
                  </button>
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="flex gap-4 overflow-x-auto no-scrollbar py-2">
              {w.images.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={clsx(
                    "relative min-w-[80px] h-[80px] rounded-2xl overflow-hidden border-2 transition-all",
                    currentImageIndex === idx
                      ? "border-indigo-500 scale-105 shadow-lg shadow-indigo-500/20"
                      : "border-slate-800 opacity-50 hover:opacity-100"
                  )}>
                  <Image
                    src={`${envConfig.base_url}${img}`}
                    alt="thumb"
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ⚙️ Core Specs & Pricing Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Price & Stock Card */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-[32px] p-8 text-white shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-150 transition-transform duration-1000">
                <Zap size={120} />
              </div>
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-indigo-200 mb-2">
                    MSRP Valuation
                  </p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-5xl font-black italic tracking-tighter">
                      ${w.discountPrice || w.price}
                    </span>
                    {w.discountPrice && (
                      <span className="text-xl text-indigo-200 line-through opacity-60">
                        ${w.price}
                      </span>
                    )}
                  </div>
                  {priceStats?.savings && priceStats.savings > 0 ? (
                    <div className="mt-2 inline-block bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase italic">
                      Profit Advantage: ${priceStats.savings} (
                      {priceStats.percent}% OFF)
                    </div>
                  ) : null}
                </div>
                <div className="bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center gap-2 mb-1">
                    <Box
                      size={16}
                      className="text-indigo-300"
                    />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-100">
                      Live Inventory
                    </span>
                  </div>
                  <p className="text-2xl font-black italic tracking-tighter">
                    {w.stockQuantity} UNITS
                  </p>
                  <span className="text-[9px] font-medium text-indigo-200">
                    READY FOR DEPLOYMENT
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Tech Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <QuickSpec
                icon={<Ruler />}
                label="Wheel Size"
                value={w.wheelSize}
              />
              <QuickSpec
                icon={<Shield />}
                label="Material"
                value={w.materialType}
              />
              <QuickSpec
                icon={<Gauge />}
                label="Load Rating"
                value={w.loadRating}
              />
              <QuickSpec
                icon={<Clock />}
                label="Warranty"
                value={w.warranty}
              />
              <QuickSpec
                icon={<Disc />}
                label="Wheel Type"
                value={w.wheelType}
              />
              <QuickSpec
                icon={<Layers />}
                label="Pieces"
                value={w.wheelPieces}
              />
            </div>

            {/* Multi-Set Discount Banner */}
            {(w.twoSetDiscountPrice || w.fourSetDiscountPrice) && (
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5 flex items-center gap-4">
                <Award className="text-amber-500 w-8 h-8" />
                <div className="grid grid-cols-2 gap-8 w-full">
                  {w.twoSetDiscountPrice && (
                    <div>
                      <p className="text-[9px] font-bold text-amber-500/70 uppercase">
                        2-Unit Set
                      </p>
                      <p className="text-lg font-black text-white italic tracking-tighter">
                        ${w.twoSetDiscountPrice}
                      </p>
                    </div>
                  )}
                  {w.fourSetDiscountPrice && (
                    <div>
                      <p className="text-[9px] font-bold text-amber-500/70 uppercase">
                        4-Unit Set (Full Fleet)
                      </p>
                      <p className="text-lg font-black text-white italic tracking-tighter">
                        ${w.fourSetDiscountPrice}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 🛠️ Deep Engineering Specs Grid */}
        <div className="mt-20 space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">
              Engineering <span className="text-indigo-500">Blueprint</span>
            </h2>
            <div className="h-1 w-20 bg-indigo-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SpecCategoryCard
              title="Design & Finish"
              icon={<Disc className="text-indigo-500" />}
              specs={[
                { label: "Wheel Color", value: w.wheelColor },
                { label: "Accent Color", value: w.wheelAccent },
                { label: "Surface Finish", value: w.finish },
                { label: "Condition", value: w.conditionInfo },
              ]}
            />
            <SpecCategoryCard
              title="Dimensional Data"
              icon={<Gauge className="text-blue-500" />}
              specs={[
                { label: "Rim Width", value: `${w.rimWidth}"` },
                { label: "Center Bore", value: w.hubBore },
                { label: "Bore Size", value: `${w.hubBoreSize}mm` },
                { label: "Offset (ET)", value: w.offset },
                { label: "ATV Offset", value: w.ATVOffset },
              ]}
            />
            <SpecCategoryCard
              title="Structural Integrity"
              icon={<Shield className="text-emerald-500" />}
              specs={[
                { label: "Construction", value: w.constructionType },
                { label: "Load Capacity", value: `${w.loadCapacity} lbs` },
                { label: "Bolts Quantity", value: w.BoltsQuantity },
                { label: "Bolt Pattern", value: w.boltPattern },
                { label: "Bolt Count", value: w.numberOFBolts },
              ]}
            />
            <SpecCategoryCard
              title="Logistics & Compliance"
              icon={<ClipboardCheck className="text-orange-500" />}
              specs={[
                { label: "GTIN / SKU", value: w.GTIN },
                { label: "Gross Weight", value: w.grossWeight },
                { label: "Product Line", value: w.productLine?.join(", ") },
                { label: "Unit Name", value: w.unitName },
              ]}
            />
            <SpecCategoryCard
              title="Compatibility"
              icon={<Wrench className="text-purple-500" />}
              specs={[
                { label: "Driving Type", value: w.drivingType?.title },
                { label: "Vehicle Type", value: w.vehicleType?.vehicleType },
                { label: "Tire Compatibility", value: w.tireSize?.tireSize },
                { label: "Width System", value: w.widthType?.widthType },
              ]}
            />
            {/* Description Section */}
            <div className="bg-[#0f1115] border border-slate-800 rounded-[32px] p-8 lg:row-span-1 shadow-lg">
              <h3 className="text-lg font-black uppercase italic text-white mb-4 border-b border-slate-800 pb-2">
                Technical Summary
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed italic">
                {w.description ||
                  "No technical description provided for this alloy unit."}
              </p>
            </div>
          </div>
        </div>

        {/* 📦 Installation & Services */}
        {(w.installationService ||
          (w.addonServices && w.addonServices.length > 0)) && (
          <div className="mt-16 bg-[#0f1115] border border-slate-800 rounded-[40px] p-10 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 blur-[100px] -z-0" />
            <h2 className="text-2xl font-black italic uppercase text-white mb-8 flex items-center gap-3">
              <Wrench className="text-indigo-500" /> Authorized Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {w.installationService && (
                <div className="flex items-center justify-between p-6 bg-indigo-600/5 rounded-3xl border border-indigo-500/20">
                  <div>
                    <p className="text-[10px] font-bold text-indigo-400 uppercase">
                      Primary Service
                    </p>
                    <h4 className="text-xl font-black italic text-white uppercase">
                      {w.installationService}
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black italic text-indigo-400">
                      ${w.installationPrice}
                    </span>
                  </div>
                </div>
              )}
              {w.addonServices && w.addonServices.length > 0 && (
                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-slate-500 uppercase">
                    Available Enhancements
                  </p>
                  {w.addonServices.map((service: any, idx: any) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center py-3 border-b border-slate-800 last:border-0">
                      <span className="text-slate-300 font-bold italic text-sm">
                        {service.name}
                      </span>
                      <span className="text-white font-black italic">
                        ${service.price}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 🖼️ Lightbox Modal */}
      {showLightbox && (
        <div className="fixed inset-0 bg-black/95 z-[999] flex items-center justify-center p-4 backdrop-blur-md">
          <button
            onClick={() => setShowLightbox(false)}
            className="absolute top-8 right-8 text-white hover:rotate-90 transition-transform">
            <X size={40} />
          </button>
          <div className="relative w-full max-w-5xl h-[80vh]">
            <Image
              src={`${envConfig.base_url}${w.images[currentImageIndex]}`}
              alt="zoom"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 🧱 Refactored Sub-Components
// ---------------------------------------------------------------------------

function QuickSpec({
  icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: any;
}) {
  return (
    <div className="bg-[#0f1115] border border-slate-800 rounded-2xl p-4 transition-all hover:border-indigo-500/50 group">
      <div className="text-slate-500 group-hover:text-indigo-400 transition-colors mb-2">
        {icon}
      </div>
      <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">
        {label}
      </p>
      <p className="text-sm font-black text-slate-200 uppercase italic truncate">
        {value || "---"}
      </p>
    </div>
  );
}

function SpecCategoryCard({
  title,
  icon,
  specs,
}: {
  title: string;
  icon: any;
  specs: { label: string; value: any }[];
}) {
  return (
    <div className="bg-[#0f1115] border border-slate-800 rounded-[32px] p-8 shadow-lg hover:border-slate-700 transition-colors">
      <div className="flex items-center gap-3 mb-6">
        {icon}
        <h3 className="text-lg font-black uppercase italic text-white tracking-tight">
          {title}
        </h3>
      </div>
      <div className="space-y-4">
        {specs.map((spec, idx) => (
          <div
            key={idx}
            className="flex justify-between items-center group">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-tighter">
              {spec.label}
            </span>
            <span className="text-sm font-black text-slate-300 uppercase italic group-hover:text-white transition-colors">
              {spec.value ?? "N/A"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
