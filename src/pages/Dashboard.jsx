import { Button, Card, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <Row className="g-3">
      <Col md={8}>
        <Card className="shadow-sm">
          <Card.Body>
            <Card.Title>Dashboard</Card.Title>
            <Card.Text>
              Bienvenido. Esta es una SPA con React Router DOM + React-Bootstrap.
            </Card.Text>

            <Button variant="primary" onClick={() => navigate("/servicios")}>
              Ir a Servicios
            </Button>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4}>
        <Card className="shadow-sm">
          <Card.Body>
            <Card.Title>Rutas dinámicas</Card.Title>
            <Card.Text>Ejemplos a /proyectos/:codigo</Card.Text>

            <div className="d-grid gap-2">
              <Button as={Link} to="/proyectos/ABC123" variant="outline-dark">
                Ver ABC123
              </Button>
              <Button as={Link} to="/proyectos/ZX9" variant="outline-dark">
                Ver ZX9
              </Button>
              <Button as={Link} to="/proyectos/2026-01" variant="outline-dark">
                Ver 2026-01
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}