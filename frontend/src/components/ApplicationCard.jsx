import { ExternalLink } from "lucide-react";
import api from "../api/api";

export default function ApplicationCard({ app, onStatusUpdate, onDelete, onEdit }) {

    //Status update handler
  const updateStatus = async (newStatus) => {
    console.log("Updating to:", newStatus);

    try {
      await api.post(`/applications/${app.id}/status`, {
        status: newStatus,
      });

      console.log("Update success");
      onStatusUpdate(app.id, newStatus);
    } catch (err) {
      console.error("Update error:", err);

        //roll back UI change if failed
      onStatusUpdate(app.id, app.status);
    }
  };

    //Delete handler
  const handleDelete = async () => {
    if (!confirm("Delete this application?")) return;

    try {
      await api.delete(`/applications/${app.id}`);
      onDelete(app.id); // update UI
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow mb-3">
      <div className="flex justify-between">
        <div>
          <h3 className="font-bold">{app.company}</h3>
          <p className="text-sm text-gray-500">{app.role}</p>
        </div>

        <select
          value={app.status}
          onChange={(e) => updateStatus(e.target.value)}
          className="text-sm px-2 py-1 rounded bg-gray-200"
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      
      <div className="flex gap-2 mt-3">
        <button
          onClick={onEdit}
          className="text-blue-600 text-sm"
        >
          Edit
        </button>

        <button
          onClick={handleDelete}
          className="text-red-600 text-sm"
        >
          Delete
        </button>
      </div>

      <div className="mt-2 text-sm text-gray-600">
        Applied: {app.applied_date}
      </div>

      {app.job_link && (
        <a
          href={app.job_link}
          target="_blank"
          className="flex items-center gap-1 text-blue-600 mt-2 text-sm"
        >
          View Job <ExternalLink size={14} />
        </a>
      )}
    </div>
  );
}