const styles = {
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-emerald-100 text-emerald-800",
  rejected: "bg-rose-100 text-rose-800",
};

const StatusBadge = ({ status }) => (
  <span
    className={`px-2 py-1 rounded-full text-xs font-medium ${
      styles[status] || "bg-slate-100 text-slate-700"
    }`}
  >
    {status?.toUpperCase()}
  </span>
);

export default StatusBadge;
