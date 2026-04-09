import { useState } from "react";
import api from "../services/api";
import StatusBadge from "./StatusBadge";

const ExpenseTable = ({ expenses, isManager, onUpdated }) => {
  const [commentMap, setCommentMap] = useState({});

  const handleAction = async (id, status) => {
    try {
      await api.put(`/expenses/${id}`, {
        status,
        managerComment: commentMap[id] || "",
      });
      if (onUpdated) onUpdated();
    } catch (error) {
      // noop
    }
  };

  if (!expenses.length) {
    return <div className="bg-white p-4 rounded-xl border border-slate-200">No expenses found.</div>;
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-auto">
      <table className="w-full text-sm">
        <thead className="bg-slate-50">
          <tr className="text-left text-slate-600">
            <th className="p-3">Title</th>
            <th className="p-3">Amount</th>
            <th className="p-3">Category</th>
            <th className="p-3">Date</th>
            <th className="p-3">Employee</th>
            <th className="p-3">Status</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense._id} className="border-t border-slate-100 align-top">
              <td className="p-3">
                <div className="font-medium">{expense.title}</div>
                <div className="text-slate-500">{expense.description || "-"}</div>
              </td>
              <td className="p-3">Rs. {expense.amount}</td>
              <td className="p-3">{expense.category}</td>
              <td className="p-3">{new Date(expense.date).toLocaleDateString()}</td>
              <td className="p-3">{expense.user?.name || "You"}</td>
              <td className="p-3">
                <StatusBadge status={expense.status} />
                {expense.managerComment && (
                  <p className="mt-1 text-xs text-slate-500">{expense.managerComment}</p>
                )}
              </td>
              <td className="p-3 min-w-[220px]">
                {isManager && expense.status === "pending" ? (
                  <div className="flex flex-col gap-2">
                    <input
                      value={commentMap[expense._id] || ""}
                      onChange={(e) =>
                        setCommentMap((prev) => ({ ...prev, [expense._id]: e.target.value }))
                      }
                      placeholder="Manager comment"
                      className="border rounded-md px-2 py-1"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAction(expense._id, "approved")}
                        className="bg-emerald-600 text-white px-2 py-1 rounded-md"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleAction(expense._id, "rejected")}
                        className="bg-rose-600 text-white px-2 py-1 rounded-md"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ) : (
                  <span className="text-slate-400">No action</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseTable;
