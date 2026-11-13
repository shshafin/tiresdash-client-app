import {
  CheckCircle,
  Clock,
  RefreshCw,
  Truck,
  XCircle,
  AlertCircle,
} from "lucide-react";

// --- Component to show Order/Payment Status Badge ---
const StatusBadge = ({
  status,
  type,
}: {
  status: string;
  type: "order" | "payment";
}) => {
  const getStatusConfig = (status: string, type: "order" | "payment") => {
    const s = status?.toLowerCase();
    if (type === "order") {
      switch (s) {
        case "pending":
          return {
            color: "warning",
            icon: Clock,
            bg: "bg-amber-50 dark:bg-amber-900/10 text-amber-600 border-amber-200 dark:border-amber-900/20",
          };
        case "processing":
          return {
            color: "primary",
            icon: RefreshCw,
            bg: "bg-blue-50 dark:bg-blue-900/10 text-blue-600 border-blue-200 dark:border-blue-900/20",
          };
        case "shipped":
          return {
            color: "secondary",
            icon: Truck,
            bg: "bg-purple-50 dark:bg-purple-900/10 text-purple-600 border-purple-200 dark:border-purple-900/20",
          };
        case "delivered":
          return {
            color: "success",
            icon: CheckCircle,
            bg: "bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 border-emerald-200 dark:border-emerald-900/20",
          };
        case "cancelled":
          return {
            color: "danger",
            icon: XCircle,
            bg: "bg-red-50 dark:bg-red-900/10 text-red-600 border-red-200 dark:border-red-900/20",
          };
        default:
          return {
            color: "default",
            icon: AlertCircle,
            bg: "bg-gray-50 dark:bg-gray-800 text-gray-600 border-gray-200 dark:border-gray-700",
          };
      }
    } else {
      // Payment Status
      return s === "completed"
        ? {
            color: "success",
            icon: CheckCircle,
            bg: "bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 border-emerald-200 dark:border-emerald-900/20",
          }
        : {
            color: "warning",
            icon: Clock,
            bg: "bg-amber-50 dark:bg-amber-900/10 text-amber-600 border-amber-200 dark:border-amber-900/20",
          };
    }
  };

  const config = getStatusConfig(status, type);
  const Icon = config.icon;

  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border font-black uppercase italic text-[10px] tracking-widest ${config.bg}`}>
      <Icon
        size={12}
        strokeWidth={3}
      />
      {status}
    </div>
  );
};
export default StatusBadge;
