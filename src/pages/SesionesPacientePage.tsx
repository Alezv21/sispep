import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Plus, Trash2, Pencil } from "lucide-react";
import { getDatabase } from "../services/database";
import type { Sesion } from "../types/sesion";
import type { Paciente } from "../types/paciente";

export default function SesionesPacientePage() {
  const { id } = useParams();
  const pacienteId = Number(id);

  const [sesiones, setSesiones] = useState<Sesion[]>([]);
  const [sesionEditandoId, setSesionEditandoId] = useState<number | null>(null);
  const [paciente, setPaciente] = useState<Paciente | null>(null);

  const [form, setForm] = useState({
    fecha: "",
    estadoEmocional: "",
    observaciones: "",
  });

  const cargarPaciente = async () => {
    const db = await getDatabase();

    const resultado = await db.select<Paciente[]>(
      `
      SELECT
        id,
        nombre,
        apellido,
        telefono,
        email,
        motivo_consulta as motivoConsulta
      FROM pacientes
      WHERE id = ?
      `,
      [pacienteId]
    );

    setPaciente(resultado[0] ?? null);
  };

  const cargarSesiones = async () => {
    const db = await getDatabase();

    const resultado = await db.select<Sesion[]>(
      `
      SELECT
        id,
        paciente_id as pacienteId,
        fecha,
        estado_emocional as estadoEmocional,
        observaciones
      FROM sesiones
      WHERE paciente_id = ?
      ORDER BY fecha DESC
      `,
      [pacienteId]
    );

    setSesiones(resultado);
  };

  useEffect(() => {
    cargarPaciente();
    cargarSesiones();
  }, [pacienteId]);

  const seleccionarSesionParaEditar = (sesion: Sesion) => {
    setSesionEditandoId(sesion.id);

    setForm({
      fecha: sesion.fecha,
      estadoEmocional: sesion.estadoEmocional,
      observaciones: sesion.observaciones,
    });
  };

  const guardarSesion = async () => {
    if (!form.fecha) return;

    const db = await getDatabase();

    if (sesionEditandoId) {
      await db.execute(
        `
        UPDATE sesiones
        SET
          fecha = ?,
          estado_emocional = ?,
          observaciones = ?
        WHERE id = ?
        `,
        [
          form.fecha,
          form.estadoEmocional,
          form.observaciones,
          sesionEditandoId,
        ]
      );
    } else {
      await db.execute(
        `
        INSERT INTO sesiones (
          paciente_id,
          fecha,
          estado_emocional,
          observaciones
        )
        VALUES (?, ?, ?, ?)
        `,
        [
          pacienteId,
          form.fecha,
          form.estadoEmocional,
          form.observaciones,
        ]
      );
    }

    await cargarSesiones();

    setSesionEditandoId(null);

    setForm({
      fecha: "",
      estadoEmocional: "",
      observaciones: "",
    });
  };

  const cancelarEdicionSesion = () => {
    setSesionEditandoId(null);

    setForm({
      fecha: "",
      estadoEmocional: "",
      observaciones: "",
    });
  };

  const eliminarSesion = async (sesionId: number) => {
    const db = await getDatabase();

    await db.execute("DELETE FROM sesiones WHERE id = ?", [sesionId]);

    await cargarSesiones();
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800">
            Sesiones del paciente
          </h1>

          <p className="text-slate-500">
            Registro de seguimiento y evolución terapéutica
          </p>
        </div>

        {paciente && (
          <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800">
              {paciente.nombre} {paciente.apellido}
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <p className="text-sm text-slate-400">Teléfono</p>
                <p className="font-medium text-slate-700">
                  {paciente.telefono || "No registrado"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-400">Email</p>
                <p className="font-medium text-slate-700">
                  {paciente.email || "No registrado"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-400">
                  Motivo de consulta
                </p>
                <p className="font-medium text-slate-700">
                  {paciente.motivoConsulta || "No registrado"}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold">
            {sesionEditandoId ? "Editar sesión" : "Nueva sesión"}
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              type="date"
              className="rounded-xl border p-3"
              value={form.fecha}
              onChange={(e) =>
                setForm({ ...form, fecha: e.target.value })
              }
            />

            <input
              className="rounded-xl border p-3"
              placeholder="Estado emocional"
              value={form.estadoEmocional}
              onChange={(e) =>
                setForm({
                  ...form,
                  estadoEmocional: e.target.value,
                })
              }
            />

            <textarea
              className="rounded-xl border p-3 md:col-span-2"
              placeholder="Observaciones de la sesión"
              value={form.observaciones}
              onChange={(e) =>
                setForm({
                  ...form,
                  observaciones: e.target.value,
                })
              }
            />
          </div>

          <div className="mt-5 flex gap-3">
            <button
              onClick={guardarSesion}
              className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700"
            >
              <Plus size={18} />
              {sesionEditandoId ? "Actualizar sesión" : "Guardar sesión"}
            </button>

            {sesionEditandoId && (
              <button
                onClick={cancelarEdicionSesion}
                className="rounded-xl bg-slate-200 px-5 py-3 text-slate-700 hover:bg-slate-300"
              >
                Cancelar
              </button>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold">
            Historial de sesiones
          </h2>

          <table className="w-full">
            <thead>
              <tr className="border-b text-left text-slate-500">
                <th className="p-3">Fecha</th>
                <th className="p-3">Estado emocional</th>
                <th className="p-3">Observaciones</th>
                <th className="p-3">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {sesiones.map((sesion) => (
                <tr key={sesion.id} className="border-b">
                  <td className="p-3">{sesion.fecha}</td>
                  <td className="p-3">{sesion.estadoEmocional}</td>
                  <td className="p-3">{sesion.observaciones}</td>

                  <td className="p-3">
                    <button
                      onClick={() => seleccionarSesionParaEditar(sesion)}
                      className="mr-2 rounded-lg bg-yellow-100 p-2 text-yellow-700 hover:bg-yellow-200"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => eliminarSesion(sesion.id)}
                      className="rounded-lg bg-red-100 p-2 text-red-700 hover:bg-red-200"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {sesiones.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="p-6 text-center text-slate-400"
                  >
                    No hay sesiones registradas para este paciente.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}