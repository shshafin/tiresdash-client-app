import React from "react";

const GlassCard = async ({
  title,
  dataFetchingPromise,
  icon,
  accent = "orange", // Default accent
}: {
  title: string;
  dataFetchingPromise: Promise<any>;
  icon: React.ReactNode;
  accent?: string;
}) => {
  const data = await dataFetchingPromise;
  const count = data?.data?.length || 0;

  // 🏎️ USA Sporty Accent Mapping
  const accents: any = {
    orange:
      "from-orange-600/20 to-orange-600/5 border-orange-600/20 text-orange-600",
    blue: "from-blue-600/20 to-blue-600/5 border-blue-600/20 text-blue-600",
    rose: "from-rose-600/20 to-rose-600/5 border-rose-600/20 text-rose-600",
    emerald:
      "from-emerald-600/20 to-emerald-600/5 border-emerald-600/20 text-emerald-600",
    amber:
      "from-amber-500/20 to-amber-500/5 border-amber-500/20 text-amber-500",
    cyan: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/20 text-cyan-500",
    indigo:
      "from-indigo-600/20 to-indigo-600/5 border-indigo-600/20 text-indigo-600",
    red: "from-red-600/20 to-red-600/5 border-red-600/20 text-red-600",
  };

  const currentAccent = accents[accent] || accents.orange;

  return (
    <div
      className={`relative overflow-hidden rounded-[28px] p-6 bg-gradient-to-br ${currentAccent.split(" text-")[0]} backdrop-blur-xl border shadow-xl transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between min-h-[140px]`}>
      {/* 🏁 Icon Header */}
      <div className="flex justify-between items-start">
        <div
          className={`p-3 rounded-2xl bg-white dark:bg-black/40 shadow-sm border border-white/10 ${currentAccent.split(" ").pop()}`}>
          {icon}
        </div>
        <div className="h-2 w-8 bg-gray-400/10 rounded-full overflow-hidden">
          <div
            className={`h-full w-2/3 rounded-full bg-current ${currentAccent.split(" ").pop()}`}
          />
        </div>
      </div>

      {/* 📊 Data Section */}
      <div className="mt-4">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 italic leading-none mb-1">
          {title}
        </p>
        <h3 className="text-3xl font-black italic tracking-tighter dark:text-white leading-none">
          {count}
        </h3>
      </div>

      {/* Decorative Line */}
      <div
        className={`absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500 bg-current ${currentAccent.split(" ").pop()}`}
      />
    </div>
  );
};

export default GlassCard;
