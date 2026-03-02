import { Container, Nav, Navbar } from "react-bootstrap";
import { NavLink } from "react-router-dom";

export default function NavbarTop() {
  const navLinkStyle = ({ isActive }) => ({
    fontWeight: isActive ? "700" : "400",
  });

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={NavLink} to="/" end>
          ManejoRutas
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" end style={navLinkStyle}>
              Dashboard
            </Nav.Link>
            <Nav.Link as={NavLink} to="/servicios" style={navLinkStyle}>
              Servicios
            </Nav.Link>
            <Nav.Link as={NavLink} to="/portafolio" style={navLinkStyle}>
              Portafolio
            </Nav.Link>
            <Nav.Link as={NavLink} to="/soporte" style={navLinkStyle}>
              Soporte
            </Nav.Link>
            <Nav.Link as={NavLink} to="/proyectos/ABC123" style={navLinkStyle}>
              Proyecto ABC123
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}