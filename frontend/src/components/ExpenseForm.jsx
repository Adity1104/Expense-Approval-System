import { useState } from "react";
import api from "../services/api";

const initialForm = {
  title: "",
  amount: "",
  category: "",
  date: "",
  description: "",
  receipt: null,
};

const ExpenseForm = ({ onCreated }) => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "receipt") {
      setForm((prev) => ({ ...prev, receipt: files?.[0] || null }));
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("amount", form.amount);
      formData.append("category", form.category);
      formData.append("date", form.date);
      formData.append("description", form.description);
      if (form.receipt) {
        formData.append("receipt", form.receipt);
      }

      await api.post("/expenses", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setForm(initialForm);
      if (onCreated) onCreated();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit expense");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">Submit Expense</h2>
      <div className="grid md:grid-cols-2 gap-3">
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="border rounded-md px-3 py-2" required />
        <input name="amount" type="number" step="0.01" value={form.amount} onChange={handleChange} placeholder="Amount" className="border rounded-md px-3 py-2" required />
        <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className="border rounded-md px-3 py-2" required />
        <input name="date" type="date" value={form.date} onChange={handleChange} className="border rounded-md px-3 py-2" required />
      </div>
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description (optional)" className="border rounded-md px-3 py-2 mt-3 w-full" rows={3} />
      <input name="receipt" type="file" accept="image/*" onChange={handleChange} className="mt-3 w-full text-sm" />
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
      <button disabled={loading} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-60">
        {loading ? "Submitting..." : "Submit Expense"}
      </button>
    </form>
  );
};

export default ExpenseForm;
