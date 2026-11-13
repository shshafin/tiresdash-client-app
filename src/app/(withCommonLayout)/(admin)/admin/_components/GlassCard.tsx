import React from "react";

const GlassCard = async ({
  title,
  dataFetchingPromise,
  icon,
  accent = "orange",
}: {
  title: string;
  dataFetchingPromise: Promise<any>;
  icon: React.ReactNode;
  accent?: string;
}) => {
  const data = await dataFetchingPromise;
  const count = data?.data?.length || 0;

  // 🏎️ Dual Persona Mapping: Solid for Light, Glassy for Dark
  const themeMap: any = {
    orange:
      "from-orange-500 to-rose-600 dark:from-orange-600/20 dark:to-orange-600/5 dark:border-orange-600/20",
    blue: "from-blue-500 to-indigo-600 dark:from-blue-600/20 dark:to-blue-600/5 dark:border-blue-600/20",
    rose: "from-rose-500 to-red-600 dark:from-rose-600/20 dark:to-rose-600/5 dark:border-rose-600/20",
    emerald:
      "from-emerald-500 to-teal-600 dark:from-emerald-600/20 dark:to-emerald-600/5 dark:border-emerald-600/20",
    amber:
      "from-amber-400 to-orange-500 dark:from-amber-500/20 dark:to-amber-500/5 dark:border-amber-500/20",
    cyan: "from-cyan-400 to-blue-500 dark:from-cyan-500/20 dark:to-cyan-500/5 dark:border-cyan-500/20",
    indigo:
      "from-indigo-500 to-purple-600 dark:from-indigo-600/20 dark:to-indigo-600/5 dark:border-indigo-600/20",
    red: "from-red-500 to-rose-700 dark:from-red-600/20 dark:to-red-600/5 dark:border-red-600/20",
  };

  const currentTheme = themeMap[accent] || themeMap.orange;

  return (
    <div
      className={`relative overflow-hidden rounded-[28px] p-6 bg-gradient-to-br ${currentTheme} border shadow-xl transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between min-h-[140px] border-white/20 dark:border-orange-600/20`}>
      {/* 🏁 Background Pattern (Only visible in light mode for texture) */}
      <div className="absolute top-0 right-0 p-4 opacity-10 dark:hidden">
        {React.cloneElement(icon as React.ReactElement, {
          size: 80,
          strokeWidth: 1,
        })}
      </div>

      {/* 🏎️ Icon Header */}
      <div className="flex justify-between items-start relative z-10">
        <div className="p-3 rounded-2xl bg-white/20 dark:bg-black/40 backdrop-blur-md shadow-sm border border-white/30 text-white">
          {React.cloneElement(icon as React.ReactElement, {
            size: 24,
            strokeWidth: 2.5,
          })}
        </div>

        {/* Dash Indicator */}
        <div className="flex gap-1 items-center opacity-40 text-white">
          <div className="h-1.5 w-1.5 rounded-full bg-current" />
          <div className="h-1.5 w-6 rounded-full bg-current" />
        </div>
      </div>

      {/* 📊 Data Section */}
      <div className="mt-4 relative z-10">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70 dark:text-gray-400 italic leading-none mb-1.5">
          {title}
        </p>
        <h3 className="text-3xl font-black italic tracking-tighter text-white leading-none">
          {count}
        </h3>
      </div>

      {/* Bottom Gloss Line */}
      <div className="absolute bottom-0 left-0 h-[4px] w-0 group-hover:w-full transition-all duration-500 bg-white dark:bg-orange-600" />
    </div>
  );
};

export default GlassCard;
