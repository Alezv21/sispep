import { NavLink } from "react-router-dom";
import {
  Users,
  ClipboardList,
  FileText,
  BarChart3,
} from "lucide-react";
import { LayoutDashboard } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
      isActive
        ? "bg-slate-800 text-white"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="w-72 bg-slate-900 text-white">
        <div className="border-b border-slate-700 p-6">
          <h1 className="text-2xl font-bold">SISPEP</h1>
          <p className="mt-1 text-sm text-slate-400">
            Sistema psicológico
          </p>
        </div>

        <nav className="p-4">
            <NavLink to="/dashboard" className={linkClass}>
                <LayoutDashboard size={20} />
                Dashboard
            </NavLink>

            <NavLink to="/pacientes" className={linkClass}>
                <Users size={20} />
                Pacientes
            </NavLink>

            <NavLink to="/sesiones" className={linkClass}>
                <ClipboardList size={20} />
                Sesiones
            </NavLink>

            <NavLink to="/tests" className={linkClass}>
                <FileText size={20} />
                Tests
            </NavLink>

            <NavLink to="/reportes" className={linkClass}>
                <BarChart3 size={20} />
                Reportes
            </NavLink>
        </nav>
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}