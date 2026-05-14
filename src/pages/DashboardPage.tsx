import { useEffect, useState } from "react";
import { Users, ClipboardList, CalendarDays } from "lucide-react";
import { getDatabase } from "../services/database";

export default function DashboardPage() {
  const [totalPacientes, setTotalPacientes] = useState(0);
  const [totalSesiones, setTotalSesiones] = useState(0);
  const [ultimaSesion, setUltimaSesion] = useState<string | null>(null);

  const cargarDashboard = async () => {
    const db = await getDatabase();

    const pacientes = await db.select<{ total: number }[]>(
      "SELECT COUNT(*) as total FROM pacientes"
    );

    const sesiones = await db.select<{ total: number }[]>(
      "SELECT COUNT(*) as total FROM sesiones"
    );

    const ultima = await db.select<{ fecha: string }[]>(
      "SELECT fecha FROM sesiones ORDER BY fecha DESC LIMIT 1"
    );

    setTotalPacientes(pacientes[0]?.total ?? 0);
    setTotalSesiones(sesiones[0]?.total ?? 0);
    setUltimaSesion(ultima[0]?.fecha ?? null);
  };

  useEffect(() => {
    cargarDashboard();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800">
            Dashboard SISPEP
          </h1>
          <p className="text-slate-500">
            Resumen general del sistema de seguimiento psicológico
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-slate-500">Pacientes registrados</h2>
              <Users className="text-slate-700" />
            </div>
            <p className="text-4xl font-bold text-slate-800">
              {totalPacientes}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-slate-500">Sesiones registradas</h2>
              <ClipboardList className="text-slate-700" />
            </div>
            <p className="text-4xl font-bold text-slate-800">
              {totalSesiones}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-slate-500">Última sesión</h2>
              <CalendarDays className="text-slate-700" />
            </div>
            <p className="text-2xl font-bold text-slate-800">
              {ultimaSesion || "Sin registros"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}