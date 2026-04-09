import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const RegisterPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", form);
      login(data);
      navigate(data.user.role === "manager" ? "/manager" : "/employee");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center px-4">
      <form onSubmit={handleSubmit} className="bg-white w-full max-w-md p-6 rounded-xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-semibold mb-4">Register</h1>
        <input className="w-full border rounded-md px-3 py-2 mb-3" placeholder="Name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} required />
        <input className="w-full border rounded-md px-3 py-2 mb-3" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} required />
        <input className="w-full border rounded-md px-3 py-2 mb-3" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} required />
        <select className="w-full border rounded-md px-3 py-2 mb-3" value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}>
          <option value="employee">Employee</option>
          <option value="manager">Manager</option>
        </select>
        {error && <p className="text-sm text-red-600 mb-2">{error}</p>}
        <button disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-60">
          {loading ? "Creating account..." : "Register"}
        </button>
        <p className="mt-3 text-sm text-slate-600">
          Already have account? <Link className="text-blue-600" to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
