import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import ApplicationCard from "../components/ApplicationCard";
import FilterBar from "../components/FilterBar";
import StatsPanel from "../components/StatsPanel";
import AddApplicationModal from "../components/AddApplicationModal";
import EditApplicationModal from "../components/EditApplicationModal";

export default function Dashboard() {
  const [apps, setApps] = useState([]);
  const [stats, setStats] = useState({});
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);


  const fetchData = async () => {
    try {
      const res = await api.get("/applications", {
        params: { search, status, page},
      });

      // console.log("API Response:", res.data); //debug log

      setApps(res.data.data);
      setTotalPages(res.data.totalPages || 1);

      const statsRes = await api.get("/applications/analytics/summary");
      setStats(statsRes.data);
    } catch (err) {
      console.error("Error fetching data:", err);
      setApps([]);
      setTotalPages(1);
      setStats({});
    }
  };

  const handleStatusUpdate = (id, newStatus) => {
    setApps((prevApps) =>
      prevApps.map((app) =>
        app.id === id ? { ...app, status: newStatus } : app
      )
    );
  };

  const handleDelete = (id) => {
    setApps((prevApps) => prevApps.filter((app) => app.id !== id));
  };

  const handleEditOpen = (app) => {
    setSelectedApp(app);
    setEditOpen(true);
  };

  const handleEditSave = (updated) => {
    setApps((prev) =>
      prev.map((a) => (a.id === updated.id ? { ...a, ...updated } : a))
    );
  };

  useEffect(() => {
    fetchData();
  }, [search, status, page]);

    

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="p-6 max-w-4xl mx-auto">
        <StatsPanel stats={stats} />

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Applications</h2>

          <button
            onClick={() => setOpenModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow"
          >
            + Add
          </button>
        </div>

        <FilterBar onSearch={setSearch} onFilter={setStatus} />

        
        {apps.map((app) => (
          <ApplicationCard
            key={app.id}
            app={app}
            onStatusUpdate={handleStatusUpdate}
            onDelete={handleDelete}
            onEdit= {() => handleEditOpen(app)}
          />
        ))}

        
      </div>

       {/* Pagination controls */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span>Page {page} of {totalPages}</span>

        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

        <AddApplicationModal
          isOpen={openModal}
          onClose={() => setOpenModal(false)}
          onSuccess={fetchData}
        />

        <EditApplicationModal
          isOpen={editOpen}
          onClose={() => setEditOpen(false)}
          app={selectedApp}
          onSuccess={handleEditSave}
        />
    </div>
  );
}