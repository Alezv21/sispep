import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import PacientesPage from "./pages/PacientesPage";
import SesionesPage from "./pages/SesionesPage";
import TestsPage from "./pages/TestsPage";
import ReportesPage from "./pages/ReportesPage";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<PacientesPage />} />
          <Route path="/pacientes" element={<PacientesPage />} />
          <Route path="/sesiones" element={<SesionesPage />} />
          <Route path="/tests" element={<TestsPage />} />
          <Route path="/reportes" element={<ReportesPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;