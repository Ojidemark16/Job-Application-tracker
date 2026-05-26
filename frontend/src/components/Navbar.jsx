import { Briefcase } from "lucide-react";

export default function Navbar() {
  return (
    <div className="bg-blue-600 text-white p-4 shadow-md flex items-center gap-2">
      <Briefcase />
      <h1 className="text-lg font-semibold">Job Tracker</h1>
    </div>
  );
}