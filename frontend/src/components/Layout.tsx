import { Outlet, Link } from 'react-router-dom';
import { BarChart3, FileText, DollarSign, LogOut } from 'lucide-react';

export function Layout() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-sm border-r border-gray-200">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-blue-600">ClaimFlow</h1>
          <p className="text-sm text-gray-600 mt-1">Hospital Reimbursement</p>
        </div>

        <nav className="mt-8 space-y-2 px-4">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition"
          >
            <BarChart3 size={20} />
            <span>Dashboard</span>
          </Link>
          <Link
            to="/claims"
            className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition"
          >
            <FileText size={20} />
            <span>Claims</span>
          </Link>
          <Link
            to="/settlements"
            className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition"
          >
            <DollarSign size={20} />
            <span>Settlements</span>
          </Link>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <button className="flex items-center gap-3 w-full px-4 py-2 text-gray-700 hover:bg-red-50 rounded-lg transition">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
