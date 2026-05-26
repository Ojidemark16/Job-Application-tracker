import { useState, useEffect } from "react";
import api from "../api/api";

export default function EditApplicationModal({ isOpen, onClose, app, onSuccess }) {
  const [form, setForm] = useState(app || {});

  useEffect(() => {
    setForm(app || {});
  }, [app]);

  if (!isOpen || !app) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await api.put(`/applications/${app.id}`, form);
      onSuccess(form);
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-full max-w-md">
        <h2 className="mb-4 font-semibold">Edit Application</h2>

        <input name="company" value={form.company || ""} onChange={handleChange} className="w-full p-2 border mb-2"/>
        <input name="role" value={form.role || ""} onChange={handleChange} className="w-full p-2 border mb-2"/>
        <input type="date" name="applied_date" value={form.applied_date || ""} onChange={handleChange} className="w-full p-2 border mb-2"/>

        <div className="flex justify-end gap-2">
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleSubmit} className="bg-blue-600 text-white px-3 py-1 rounded">Save</button>
        </div>
      </div>
    </div>
  );
}