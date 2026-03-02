import { Container } from "react-bootstrap";
import { Routes, Route, Navigate } from "react-router-dom";

import NavbarTop from "./components/Navbar.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import Servicios from "./pages/Servicios.jsx";
import Portafolio from "./pages/Portafolio.jsx";
import Soporte from "./pages/Soporte.jsx";
import ProyectoDetalle from "./pages/ProyectoDetalle.jsx";

export default function App() {
  return (
    <>
      <NavbarTop />

      <Container className="py-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/portafolio" element={<Portafolio />} />
          <Route path="/soporte" element={<Soporte />} />

          <Route path="/proyectos/:codigo" element={<ProyectoDetalle />} />

          {/* Redirección si no existe */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Container>
    </>
  );
}