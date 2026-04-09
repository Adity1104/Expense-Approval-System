import { useEffect, useMemo, useState } from "react";
import ExpenseTable from "../components/ExpenseTable";
import api from "../services/api";

const ManagerDashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [status, setStatus] = useState("all");

  const fetchExpenses = async () => {
    const query = status === "all" ? "" : `?status=${status}`;
    const { data } = await api.get(`/expenses${query}`);
    setExpenses(data);
  };

  useEffect(() => {
    fetchExpenses();
  }, [status]);

  const recent = useMemo(() => expenses.slice(0, 10), [expenses]);

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-semibold text-slate-800">Manager Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-3">
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <p className="text-slate-500 text-sm">Total Submissions</p>
          <p className="text-2xl font-semibold">{expenses.length}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <p className="text-slate-500 text-sm">Approved</p>
          <p className="text-2xl font-semibold">{expenses.filter((e) => e.status === "approved").length}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <p className="text-slate-500 text-sm">Pending Review</p>
          <p className="text-2xl font-semibold">{expenses.filter((e) => e.status === "pending").length}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">Employee Submissions</h2>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="border rounded-md px-3 py-2">
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <ExpenseTable expenses={recent} isManager onUpdated={fetchExpenses} />
    </div>
  );
};

export default ManagerDashboard;
