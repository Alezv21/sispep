import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, Trash2, Pencil } from "lucide-react";
import type { Paciente } from "../types/paciente";
import { getDatabase } from "../services/database";

export default function PacientesPage() {
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [pacienteEditandoId, setPacienteEditandoId] = useState<number | null>(
    null
  );

  const [busqueda, setBusqueda] = useState("");

  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    telefono: "",
    email: "",
    motivoConsulta: "",
  });

  const cargarPacientes = async () => {
    const db = await getDatabase();

    const resultado = await db.select<Paciente[]>(`
      SELECT
        id,
        nombre,
        apellido,
        telefono,
        email,
        motivo_consulta as motivoConsulta
      FROM pacientes
      ORDER BY id DESC
    `);

    setPacientes(resultado);
  };

  useEffect(() => {
    cargarPacientes();
  }, []);

  const seleccionarPacienteParaEditar = (paciente: Paciente) => {
    setPacienteEditandoId(paciente.id);

    setForm({
      nombre: paciente.nombre,
      apellido: paciente.apellido,
      telefono: paciente.telefono,
      email: paciente.email,
      motivoConsulta: paciente.motivoConsulta,
    });
  };

  const guardarPaciente = async () => {
    if (!form.nombre || !form.apellido) return;

    const db = await getDatabase();

    if (pacienteEditandoId) {
      await db.execute(
        `
        UPDATE pacientes
        SET
          nombre = ?,
          apellido = ?,
          telefono = ?,
          email = ?,
          motivo_consulta = ?
        WHERE id = ?
        `,
        [
          form.nombre,
          form.apellido,
          form.telefono,
          form.email,
          form.motivoConsulta,
          pacienteEditandoId,
        ]
      );
    } else {
      await db.execute(
        `
        INSERT INTO pacientes (
          nombre,
          apellido,
          telefono,
          email,
          motivo_consulta
        )
        VALUES (?, ?, ?, ?, ?)
        `,
        [
          form.nombre,
          form.apellido,
          form.telefono,
          form.email,
          form.motivoConsulta,
        ]
      );
    }

    await cargarPacientes();

    setPacienteEditandoId(null);

    setForm({
      nombre: "",
      apellido: "",
      telefono: "",
      email: "",
      motivoConsulta: "",
    });
  };

  const cancelarEdicion = () => {
    setPacienteEditandoId(null);

    setForm({
      nombre: "",
      apellido: "",
      telefono: "",
      email: "",
      motivoConsulta: "",
    });
  };

  const eliminarPaciente = async (id: number) => {
    const db = await getDatabase();

    await db.execute("DELETE FROM pacientes WHERE id = ?", [id]);

    await cargarPacientes();
  };

  const pacientesFiltrados = pacientes.filter((paciente) => {
    const texto =
      `${paciente.nombre} ${paciente.apellido} ${paciente.email}`.toLowerCase();

    return texto.includes(busqueda.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800">SISPEP</h1>

          <p className="text-slate-500">
            Sistema de seguimiento psicológico
          </p>
        </div>

        <div className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold">
            {pacienteEditandoId ? "Editar paciente" : "Nuevo paciente"}
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              className="rounded-xl border p-3"
              placeholder="Nombre"
              value={form.nombre}
              onChange={(e) =>
                setForm({ ...form, nombre: e.target.value })
              }
            />

            <input
              className="rounded-xl border p-3"
              placeholder="Apellido"
              value={form.apellido}
              onChange={(e) =>
                setForm({ ...form, apellido: e.target.value })
              }
            />

            <input
              className="rounded-xl border p-3"
              placeholder="Teléfono"
              value={form.telefono}
              onChange={(e) =>
                setForm({ ...form, telefono: e.target.value })
              }
            />

            <input
              className="rounded-xl border p-3"
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <textarea
              className="rounded-xl border p-3 md:col-span-2"
              placeholder="Motivo de consulta"
              value={form.motivoConsulta}
              onChange={(e) =>
                setForm({
                  ...form,
                  motivoConsulta: e.target.value,
                })
              }
            />
          </div>

          <div className="mt-5 flex gap-3">
            <button
              onClick={guardarPaciente}
              className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700"
            >
              <Plus size={18} />

              {pacienteEditandoId
                ? "Actualizar paciente"
                : "Guardar paciente"}
            </button>

            {pacienteEditandoId && (
              <button
                onClick={cancelarEdicion}
                className="rounded-xl bg-slate-200 px-5 py-3 text-slate-700 hover:bg-slate-300"
              >
                Cancelar
              </button>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold">
            Pacientes registrados
          </h2>

          <input
            className="mb-4 w-full rounded-xl border p-3"
            placeholder="Buscar paciente por nombre, apellido o email..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <table className="w-full">
            <thead>
              <tr className="border-b text-left text-slate-500">
                <th className="p-3">Paciente</th>
                <th className="p-3">Teléfono</th>
                <th className="p-3">Email</th>
                <th className="p-3">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {pacientesFiltrados.map((paciente) => (
                <tr key={paciente.id} className="border-b">
                  <td className="p-3">
                    {paciente.nombre} {paciente.apellido}
                  </td>

                  <td className="p-3">{paciente.telefono}</td>

                  <td className="p-3">{paciente.email}</td>

                  <td className="p-3">
                    <Link
                      to={`/pacientes/${paciente.id}/sesiones`}
                      className="mr-2 rounded-lg bg-blue-100 px-3 py-2 text-blue-700 hover:bg-blue-200"
                    >
                      Ver sesiones
                    </Link>

                    <button
                      onClick={() =>
                        seleccionarPacienteParaEditar(paciente)
                      }
                      className="mr-2 rounded-lg bg-yellow-100 p-2 text-yellow-700 hover:bg-yellow-200"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => eliminarPaciente(paciente.id)}
                      className="rounded-lg bg-red-100 p-2 text-red-700 hover:bg-red-200"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {pacientesFiltrados.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="p-6 text-center text-slate-400"
                  >
                    No se encontraron pacientes.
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