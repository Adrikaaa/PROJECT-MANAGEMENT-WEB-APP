import { ClipboardList, Clock, Loader, CheckCircle2 } from "lucide-react";

const stats = [
  {
    id: "total",
    label: "Total Tasks",
    icon: ClipboardList,
    color: "from-blue-500 to-blue-600",
    bgLight: "bg-blue-50",
    textColor: "text-blue-600",
  },
  {
    id: "pending",
    label: "Pending",
    icon: Clock,
    color: "from-amber-400 to-orange-500",
    bgLight: "bg-amber-50",
    textColor: "text-amber-600",
  },
  {
    id: "inprogress",
    label: "In Progress",
    icon: Loader,
    color: "from-blue-500 to-cyan-400",
    bgLight: "bg-cyan-50",
    textColor: "text-cyan-600",
  },
  {
    id: "completed",
    label: "Completed",
    icon: CheckCircle2,
    color: "from-emerald-400 to-green-500",
    bgLight: "bg-emerald-50",
    textColor: "text-emerald-600",
  },
];

function TaskStats({ tasks }) {
  const counts = {
    total: tasks.length,
    pending: tasks.filter((t) => t.status === "Pending").length,
    inprogress: tasks.filter((t) => t.status === "In Progress").length,
    completed: tasks.filter((t) => t.status === "Completed").length,
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-lg hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 cursor-default group"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`w-11 h-11 ${stat.bgLight} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
              >
                <Icon size={22} className={stat.textColor} />
              </div>
              <div
                className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${stat.color} opacity-60`}
              />
            </div>
            <p className="text-3xl font-bold text-slate-800 mb-1">
              {counts[stat.id]}
            </p>
            <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
          </div>
        );
      })}
    </div>
  );
}

export default TaskStats;
