"use client";

import { useGetSingleTire } from "@/src/hooks/tire.hook";
import { DataError, DataLoading } from "../../_components/DataFetchingStates";
import Image from "next/image";
import { envConfig } from "@/src/config/envConfig";
import clsx from "clsx";
import { useState, useMemo } from "react";
import {
  Star,
  Shield,
  Truck,
  Award,
  Zap,
  Clock,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  X,
  Gauge,
  Ruler,
  Settings,
  Activity,
  Box,
  Thermometer,
  ShieldAlert,
} from "lucide-react";

export default function TireDetailPage({ params }: { params: { id: string } }) {
  const id = params.id;
  const { data: tire, isLoading, isError } = useGetSingleTire(id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);

  // 🚀 Performance: Calculated pricing logic
  const priceMetrics = useMemo(() => {
    if (!tire?.data) return null;
    const { price, discountPrice } = tire.data;
    const savings = price && discountPrice ? price - discountPrice : 0;
    const savingsPercent =
      price && discountPrice ? Math.round((savings / price) * 100) : 0;
    return { savings, savingsPercent };
  }, [tire]);

  if (isLoading) return <DataLoading />;
  if (isError) return <DataError />;
  if (!tire || !tire.data)
    return <div className="p-6 text-white text-center">Tire not found</div>;

  const t = tire.data;

  return (
    <div className="min-h-screen bg-[#0a0c10] text-slate-200 pb-20">
      {/* 🏁 Hero Header */}
      <div className="relative bg-gradient-to-b from-blue-600/20 to-transparent pt-12 pb-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6 backdrop-blur-md">
            <Award className="w-4 h-4 text-blue-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-300">
              High-Performance Equipment Spec
            </span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black italic uppercase tracking-tighter text-white mb-4">
            {t.name}
          </h1>
          <p className="text-lg text-slate-400 font-medium italic">
            {t.brand?.name} • {t.category?.name} • {t.vehicleType?.vehicleType}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* 📸 Gallery Section */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative bg-[#0f1115] border border-slate-800 rounded-[40px] p-6 shadow-2xl group overflow-hidden">
              <div className="aspect-square relative">
                <Image
                  src={`${envConfig.base_url}${t.images[currentImageIndex]}`}
                  alt={t.name}
                  fill
                  priority
                  className="object-contain transition-all duration-700 group-hover:scale-110"
                />
                <button
                  onClick={() => setShowLightbox(true)}
                  className="absolute bottom-4 right-4 bg-white/10 hover:bg-blue-600 backdrop-blur-md p-3 rounded-2xl text-white transition-all shadow-xl">
                  <ZoomIn size={20} />
                </button>
              </div>

              {/* Navigation */}
              {t.images.length > 1 && (
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() =>
                      setCurrentImageIndex(
                        (i) => (i - 1 + t.images.length) % t.images.length
                      )
                    }
                    className="p-2 bg-black/50 rounded-full text-white">
                    <ChevronLeft />
                  </button>
                  <button
                    onClick={() =>
                      setCurrentImageIndex((i) => (i + 1) % t.images.length)
                    }
                    className="p-2 bg-black/50 rounded-full text-white">
                    <ChevronRight />
                  </button>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-4 overflow-x-auto no-scrollbar py-2">
              {t.images.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={clsx(
                    "relative min-w-[80px] h-[80px] rounded-2xl overflow-hidden border-2 transition-all",
                    currentImageIndex === idx
                      ? "border-blue-500 scale-105 shadow-blue-500/20"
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

          {/* ⚙️ Pricing & Core Specs Section */}
          <div className="lg:col-span-7 space-y-8">
            {/* Pricing & Stock Card */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[32px] p-8 text-white shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-150 transition-transform duration-1000">
                <Zap size={120} />
              </div>
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-blue-200 mb-2">
                    Market Valuation
                  </p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-5xl font-black italic tracking-tighter">
                      ${t.discountPrice || t.price}
                    </span>
                    {t.discountPrice && (
                      <span className="text-xl text-blue-200 line-through opacity-60">
                        ${t.price}
                      </span>
                    )}
                  </div>
                  {priceMetrics?.savings && priceMetrics.savings > 0 && (
                    <div className="mt-2 inline-block bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase italic">
                      Profit Advantage: ${priceMetrics.savings} (
                      {priceMetrics.savingsPercent}% OFF)
                    </div>
                  )}
                </div>
                <div className="bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center gap-2 mb-1">
                    <Box
                      size={16}
                      className="text-blue-300"
                    />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-100">
                      Stock Ready
                    </span>
                  </div>
                  <p className="text-2xl font-black italic tracking-tighter">
                    {t.stockQuantity} UNITS
                  </p>
                  <span className="text-[9px] font-medium text-blue-200">
                    READY FOR DISPATCH
                  </span>
                </div>
              </div>
            </div>

            {/* Core Specs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <QuickSpec
                icon={<Ruler />}
                label="Tire Size"
                value={t.tireSize?.tireSize}
              />
              <QuickSpec
                icon={<Gauge />}
                label="Load Index"
                value={t.loadIndex}
              />
              <QuickSpec
                icon={<Activity />}
                label="Speed Rating"
                value={t.speedRatingRange}
              />
              <QuickSpec
                icon={<Shield />}
                label="Construction"
                value={t.constructionType}
              />
              <QuickSpec
                icon={<Clock />}
                label="Warranty"
                value={t.warranty}
              />
              <QuickSpec
                icon={<Zap />}
                label="Pattern"
                value={t.treadPattern}
              />
            </div>

            {/* Set Discounts */}
            {(t.twoSetDiscountPrice || t.fourSetDiscountPrice) && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5 flex items-center gap-4">
                <Star className="text-emerald-500 w-8 h-8 fill-emerald-500" />
                <div className="grid grid-cols-2 gap-8 w-full">
                  {t.twoSetDiscountPrice && (
                    <div>
                      <p className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">
                        2-Unit Set
                      </p>
                      <p className="text-lg font-black text-white italic tracking-tighter">
                        ${t.twoSetDiscountPrice}
                      </p>
                    </div>
                  )}
                  {t.fourSetDiscountPrice && (
                    <div>
                      <p className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">
                        4-Unit Set (Fleet)
                      </p>
                      <p className="text-lg font-black text-white italic tracking-tighter">
                        ${t.fourSetDiscountPrice}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 🛠️ Technical Blueprint Section */}
        <div className="mt-20 space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">
              Technical <span className="text-blue-500">Blueprint</span>
            </h2>
            <div className="h-1 w-20 bg-blue-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Dimensions Section */}
            <SpecCategoryCard
              title="Dimensions"
              icon={<Ruler className="text-blue-500" />}
              specs={[
                { label: "Section Width", value: `${t.sectionWidth}mm` },
                { label: "Overall Diameter", value: t.overallDiameter },
                { label: "Aspect Ratio", value: t.aspectRatioRange },
                { label: "Tread Depth", value: t.treadDepth },
                { label: "Rim Width Range", value: t.rimWidthRange },
              ]}
            />

            {/* Performance Ratings */}
            <SpecCategoryCard
              title="Performance"
              icon={<Zap className="text-yellow-500" />}
              specs={[
                { label: "Load Capacity", value: `${t.loadCapacity} lbs` },
                { label: "Load Range", value: t.loadRange },
                { label: "Max PSI", value: t.maxPSI },
                { label: "Traction Grade", value: t.tractionGradeRange },
                { label: "Temperature", value: t.temperatureGradeRange },
              ]}
            />

            {/* Technical Ranges */}
            <SpecCategoryCard
              title="Ranges"
              icon={<Activity className="text-purple-500" />}
              specs={[
                { label: "GTIN Range", value: t.gtinRange },
                { label: "Speed Rating", value: t.speedRatingRange },
                { label: "Treadwear Grade", value: t.treadwearGradeRange },
                { label: "Load Index Range", value: t.loadIndexRange },
                { label: "Sidewall Desc", value: t.sidewallDescriptionRange },
              ]}
            />

            {/* Construction & Identity */}
            <SpecCategoryCard
              title="Compliance"
              icon={<ClipboardCheck className="text-emerald-500" />}
              specs={[
                { label: "Construction", value: t.constructionType },
                { label: "Tire Type", value: t.tireType },
                { label: "Product Line", value: t.productLine },
                { label: "Unit ID", value: t.unitName },
                { label: "Gross Weight", value: t.grossWeightRange },
              ]}
            />

            {/* Compatibility Section */}
            <SpecCategoryCard
              title="Compatibility"
              icon={<Settings className="text-orange-500" />}
              specs={[
                { label: "Driving Type", value: t.drivingType?.title },
                { label: "Vehicle Type", value: t.vehicleType?.vehicleType },
                { label: "Year Range", value: t.year?.year },
                { label: "Rim Diameter", value: t.wheelRimDiameterRange },
              ]}
            />

            {/* Tech Summary Card */}
            <div className="bg-[#0f1115] border border-slate-800 rounded-[32px] p-8 shadow-lg">
              <h3 className="text-lg font-black uppercase italic text-white mb-4 border-b border-slate-800 pb-2 flex items-center gap-2">
                <Box
                  size={18}
                  className="text-blue-500"
                />{" "}
                Engineer's Note
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed italic">
                {t.description ||
                  "Premium grade tire engineered for maximum stability and performance. Optimized for durability across various environmental thresholds."}
              </p>
            </div>
          </div>
        </div>

        {/* 📦 Installation & Addons Section */}
        {(t.installationService ||
          (t.addonServices && t.addonServices.length > 0)) && (
          <div className="mt-16 bg-[#0f1115] border border-slate-800 rounded-[40px] p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-[100px]" />
            <h2 className="text-2xl font-black italic uppercase text-white mb-8 flex items-center gap-3">
              <Thermometer className="text-blue-500" /> Authorized Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
              {t.installationService && (
                <div className="flex items-center justify-between p-6 bg-blue-600/5 rounded-3xl border border-blue-500/20">
                  <div>
                    <p className="text-[10px] font-bold text-blue-400 uppercase">
                      Primary Service
                    </p>
                    <h4 className="text-xl font-black italic text-white uppercase">
                      {t.installationService}
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black italic text-blue-400">
                      ${t.installationPrice}
                    </span>
                  </div>
                </div>
              )}
              {t.addonServices && t.addonServices.length > 0 && (
                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    Service Enhancements
                  </p>
                  {t.addonServices.map((service: any, idx: number) => (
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
            className="absolute top-8 right-8 text-white hover:rotate-90 transition-transform duration-300">
            <X size={40} />
          </button>
          <div className="relative w-full max-w-5xl h-[80vh]">
            <Image
              src={`${envConfig.base_url}${t.images[currentImageIndex]}`}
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
// 🧱 Helper Components (Shared Design Logic)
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
    <div className="bg-[#0f1115] border border-slate-800 rounded-2xl p-4 transition-all hover:border-blue-500/50 group">
      <div className="text-slate-500 group-hover:text-blue-400 transition-colors mb-2">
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
    <div className="bg-[#0f1115] border border-slate-800 rounded-[32px] p-8 shadow-lg hover:border-slate-700 transition-all">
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

// 📋 Icons not present in standard lucide for this set
function ClipboardCheck(props: any) {
  return <CheckCircle {...props} />;
}
