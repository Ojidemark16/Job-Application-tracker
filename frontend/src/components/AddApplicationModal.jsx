import { useState } from "react";
import api from "../api/api";

export default function AddApplicationModal({ isOpen, onClose, onSuccess }) {
  const [form, setForm] = useState({
    company: "",
    role: "",
    applied_date: "",
    job_link: "",
    notes: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await api.post("/applications", form);
      onSuccess(); // refresh dashboard
      onClose();   // close modal
    } catch (err) {
      console.error(err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">
        <h2 className="text-lg font-semibold mb-4">Add Application</h2>

        <input name="company" placeholder="Company"
          className="w-full p-2 border rounded mb-2"
          onChange={handleChange}
        />

        <input name="role" placeholder="Role"
          className="w-full p-2 border rounded mb-2"
          onChange={handleChange}
        />

        <input type="date" name="applied_date"
          className="w-full p-2 border rounded mb-2"
          onChange={handleChange}
        />

        <input name="job_link" placeholder="Job Link"
          className="w-full p-2 border rounded mb-2"
          onChange={handleChange}
        />

        <textarea name="notes" placeholder="Notes"
          className="w-full p-2 border rounded mb-4"
          onChange={handleChange}
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose}
            className="px-3 py-2 bg-gray-300 rounded">
            Cancel
          </button>

          <button onClick={handleSubmit}
            className="px-3 py-2 bg-blue-600 text-white rounded">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

