import { Search } from "lucide-react";

export default function FilterBar({ onSearch, onFilter }) {
  return (
    <div className="flex gap-4 mb-4">
      
      <div className="flex items-center bg-white px-3 rounded-lg shadow w-full">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search company or role..."
          className="w-full p-2 outline-none"
          onChange={(e) => onSearch(e.target.value)}
        />
      
      </div>

      <select
        className="bg-white p-2 rounded-lg shadow"
        onChange={(e) => onFilter(e.target.value)}
      >
        <option value="">All</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>
    </div>
  );
}