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

  // 🏎️ Dual Mode Accent Mapping (Light mode has more solid borders/text)
  const accents: any = {
    orange:
      "bg-orange-50/50 dark:bg-orange-600/10 border-orange-200 dark:border-orange-600/20 text-orange-600",
    blue: "bg-blue-50/50 dark:bg-blue-600/10 border-blue-200 dark:border-blue-600/20 text-blue-600",
    rose: "bg-rose-50/50 dark:bg-rose-600/10 border-rose-200 dark:border-rose-600/20 text-rose-600",
    emerald:
      "bg-emerald-50/50 dark:bg-emerald-600/10 border-emerald-200 dark:border-emerald-600/20 text-emerald-600",
    amber:
      "bg-amber-50/50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20 text-amber-600",
    cyan: "bg-cyan-50/50 dark:bg-cyan-500/10 border-cyan-200 dark:border-cyan-500/20 text-cyan-600",
    indigo:
      "bg-indigo-50/50 dark:bg-indigo-600/10 border-indigo-200 dark:border-indigo-600/20 text-indigo-600",
    red: "bg-red-50/50 dark:bg-red-600/10 border-red-200 dark:border-red-600/20 text-red-600",
  };

  const currentAccent = accents[accent] || accents.orange;
  const iconColor = currentAccent.split(" ").pop(); // Gets the text-color class

  return (
    <div
      className={`relative overflow-hidden rounded-[28px] p-6 bg-white dark:bg-[#0f1115] border ${currentAccent.split(" text-")[0].split(" ").slice(1).join(" ")} shadow-sm dark:shadow-xl transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between min-h-[140px]`}>
      {/* 🏁 Background Glow (Subtle in light, stronger in dark) */}
      <div
        className={`absolute -right-8 -top-8 w-24 h-24 rounded-full blur-3xl opacity-20 dark:opacity-40 bg-current ${iconColor}`}
      />

      {/* 🏎️ Icon Header */}
      <div className="flex justify-between items-start relative z-10">
        <div
          className={`p-3 rounded-2xl bg-white dark:bg-black/40 shadow-sm border border-gray-100 dark:border-white/10 ${iconColor}`}>
          {/* এইখানে আইকনটা হোয়াইট মোডেও যেন কড়া দেখায় */}
          {React.cloneElement(icon as React.ReactElement, {
            size: 24,
            strokeWidth: 2.5,
          })}
        </div>
        <div className="flex gap-1 items-center opacity-40">
          <div className={`h-1.5 w-1.5 rounded-full bg-current ${iconColor}`} />
          <div className={`h-1.5 w-6 rounded-full bg-current ${iconColor}`} />
        </div>
      </div>

      {/* 📊 Data Section */}
      <div className="mt-4 relative z-10">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic leading-none mb-1.5">
          {title}
        </p>
        <h3 className="text-3xl font-black italic tracking-tighter text-gray-900 dark:text-white leading-none">
          {count}
        </h3>
      </div>

      {/* Decorative Progress Line at Bottom */}
      <div
        className={`absolute bottom-0 left-0 h-[4px] w-0 group-hover:w-full transition-all duration-500 bg-current ${iconColor}`}
      />
    </div>
  );
};

export default GlassCard;
