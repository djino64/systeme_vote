import { User } from "lucide-react";

export default function Navbar() {
  return (
    <div className="w-full h-14 bg-white shadow flex items-center justify-between px-6">
      <h1 className="font-semibold text-lg">Dashboard</h1>

      <div className="flex items-center gap-2">
        <User />
        <span>Admin</span>
      </div>
    </div>
  );
}