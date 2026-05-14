import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import DashboardPage from "./pages/DashboardPage";
import PacientesPage from "./pages/PacientesPage";
import SesionesPage from "./pages/SesionesPage";
import SesionesPacientePage from "./pages/SesionesPacientePage";
import TestsPage from "./pages/TestsPage";
import ReportesPage from "./pages/ReportesPage";

import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />

          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          <Route
            path="/pacientes"
            element={<PacientesPage />}
          />

          <Route
            path="/pacientes/:id/sesiones"
            element={<SesionesPacientePage />}
          />

          <Route
            path="/sesiones"
            element={<SesionesPage />}
          />

          <Route
            path="/tests"
            element={<TestsPage />}
          />

          <Route
            path="/reportes"
            element={<ReportesPage />}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;